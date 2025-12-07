import { type User, type InsertUser, type UserGameState, type UserQuestState, type QuestProgress, type Badge, defaultUserGameState, defaultUserQuestState, users, gameStates, questStates } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getGameState(userId: string): Promise<UserGameState>;
  updateGameState(userId: string, updates: Partial<UserGameState>): Promise<UserGameState>;
  getQuestState(userId: string): Promise<UserQuestState>;
  updateQuestState(userId: string, updates: Partial<UserQuestState>): Promise<UserQuestState>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getGameState(userId: string): Promise<UserGameState> {
    const [row] = await db.select().from(gameStates).where(eq(gameStates.id, userId));
    
    if (!row) {
      const newGameState: UserGameState = { ...defaultUserGameState, id: userId };
      await db.insert(gameStates).values({
        id: userId,
        level: newGameState.level,
        xp: newGameState.xp,
        xpToNextLevel: newGameState.xpToNextLevel,
        totalAssets: newGameState.totalAssets,
        completedScenarios: newGameState.completedScenarios,
        currentScenario: newGameState.currentScenario,
        currentSceneIndex: newGameState.currentSceneIndex,
        badges: newGameState.badges,
      });
      return newGameState;
    }
    
    return {
      id: row.id,
      level: row.level,
      xp: row.xp,
      xpToNextLevel: row.xpToNextLevel,
      totalAssets: row.totalAssets,
      completedScenarios: row.completedScenarios as string[],
      currentScenario: row.currentScenario,
      currentSceneIndex: row.currentSceneIndex,
      badges: row.badges as string[],
    };
  }

  async updateGameState(userId: string, updates: Partial<UserGameState>): Promise<UserGameState> {
    const currentState = await this.getGameState(userId);
    const updatedState = { ...currentState, ...updates };
    
    if (updatedState.xp >= updatedState.xpToNextLevel) {
      updatedState.level += 1;
      updatedState.xp = updatedState.xp - updatedState.xpToNextLevel;
      updatedState.xpToNextLevel = Math.floor(updatedState.xpToNextLevel * 1.5);
    }
    
    await db.update(gameStates)
      .set({
        level: updatedState.level,
        xp: updatedState.xp,
        xpToNextLevel: updatedState.xpToNextLevel,
        totalAssets: updatedState.totalAssets,
        completedScenarios: updatedState.completedScenarios,
        currentScenario: updatedState.currentScenario,
        currentSceneIndex: updatedState.currentSceneIndex,
        badges: updatedState.badges,
      })
      .where(eq(gameStates.id, userId));
    
    return updatedState;
  }

  private getYesterday(): string {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
  }

  async getQuestState(userId: string): Promise<UserQuestState> {
    const [row] = await db.select().from(questStates).where(eq(questStates.id, userId));
    
    if (!row) {
      const today = new Date().toISOString().split('T')[0];
      const newQuestState: UserQuestState = { 
        ...defaultUserQuestState, 
        id: userId,
        lastLoginDate: today,
        loginStreak: 1,
        questsResetAt: today,
      };
      await db.insert(questStates).values({
        id: userId,
        gold: newQuestState.gold,
        dailyQuestsProgress: newQuestState.dailyQuestsProgress,
        earnedBadges: newQuestState.earnedBadges,
        lastLoginDate: newQuestState.lastLoginDate,
        loginStreak: newQuestState.loginStreak,
        questsResetAt: newQuestState.questsResetAt,
      });
      return newQuestState;
    }
    
    const questState: UserQuestState = {
      id: row.id,
      gold: row.gold,
      dailyQuestsProgress: row.dailyQuestsProgress as QuestProgress[],
      earnedBadges: row.earnedBadges as Badge[],
      lastLoginDate: row.lastLoginDate,
      loginStreak: row.loginStreak,
      questsResetAt: row.questsResetAt,
    };
    
    const today = new Date().toISOString().split('T')[0];
    if (questState.questsResetAt !== today) {
      const newLoginStreak = questState.lastLoginDate === this.getYesterday() 
        ? questState.loginStreak + 1 
        : 1;
      const updatedState: UserQuestState = {
        ...questState,
        dailyQuestsProgress: [],
        lastLoginDate: today,
        loginStreak: newLoginStreak,
        questsResetAt: today,
      };
      
      await db.update(questStates)
        .set({
          dailyQuestsProgress: updatedState.dailyQuestsProgress,
          lastLoginDate: updatedState.lastLoginDate,
          loginStreak: updatedState.loginStreak,
          questsResetAt: updatedState.questsResetAt,
        })
        .where(eq(questStates.id, userId));
      
      return updatedState;
    }
    
    return questState;
  }

  async updateQuestState(userId: string, updates: Partial<UserQuestState>): Promise<UserQuestState> {
    const currentState = await this.getQuestState(userId);
    const updatedState = { ...currentState, ...updates };
    
    await db.update(questStates)
      .set({
        gold: updatedState.gold,
        dailyQuestsProgress: updatedState.dailyQuestsProgress,
        earnedBadges: updatedState.earnedBadges,
        lastLoginDate: updatedState.lastLoginDate,
        loginStreak: updatedState.loginStreak,
        questsResetAt: updatedState.questsResetAt,
      })
      .where(eq(questStates.id, userId));
    
    return updatedState;
  }
}

export const storage = new DatabaseStorage();
