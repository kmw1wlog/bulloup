import { type User, type InsertUser, type UserGameState, type UserQuestState, defaultUserGameState, defaultUserQuestState } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getGameState(userId: string): Promise<UserGameState>;
  updateGameState(userId: string, updates: Partial<UserGameState>): Promise<UserGameState>;
  getQuestState(userId: string): Promise<UserQuestState>;
  updateQuestState(userId: string, updates: Partial<UserQuestState>): Promise<UserQuestState>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private gameStates: Map<string, UserGameState>;
  private questStates: Map<string, UserQuestState>;

  constructor() {
    this.users = new Map();
    this.gameStates = new Map();
    this.questStates = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    
    this.gameStates.set(id, { ...defaultUserGameState, id });
    
    return user;
  }

  async getGameState(userId: string): Promise<UserGameState> {
    const gameState = this.gameStates.get(userId);
    if (!gameState) {
      const newGameState = { ...defaultUserGameState, id: userId };
      this.gameStates.set(userId, newGameState);
      return newGameState;
    }
    return gameState;
  }

  async updateGameState(userId: string, updates: Partial<UserGameState>): Promise<UserGameState> {
    const currentState = await this.getGameState(userId);
    const updatedState = { ...currentState, ...updates };
    
    if (updatedState.xp >= updatedState.xpToNextLevel) {
      updatedState.level += 1;
      updatedState.xp = updatedState.xp - updatedState.xpToNextLevel;
      updatedState.xpToNextLevel = Math.floor(updatedState.xpToNextLevel * 1.5);
    }
    
    this.gameStates.set(userId, updatedState);
    return updatedState;
  }

  async getQuestState(userId: string): Promise<UserQuestState> {
    const questState = this.questStates.get(userId);
    if (!questState) {
      const today = new Date().toISOString().split('T')[0];
      const newQuestState = { 
        ...defaultUserQuestState, 
        id: userId,
        lastLoginDate: today,
        questsResetAt: today,
      };
      this.questStates.set(userId, newQuestState);
      return newQuestState;
    }
    
    const today = new Date().toISOString().split('T')[0];
    if (questState.questsResetAt !== today) {
      const newLoginStreak = questState.lastLoginDate === this.getYesterday() 
        ? questState.loginStreak + 1 
        : 1;
      const updatedState = {
        ...questState,
        dailyQuestsProgress: [],
        lastLoginDate: today,
        loginStreak: newLoginStreak,
        questsResetAt: today,
      };
      this.questStates.set(userId, updatedState);
      return updatedState;
    }
    
    return questState;
  }

  private getYesterday(): string {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
  }

  async updateQuestState(userId: string, updates: Partial<UserQuestState>): Promise<UserQuestState> {
    const currentState = await this.getQuestState(userId);
    const updatedState = { ...currentState, ...updates };
    this.questStates.set(userId, updatedState);
    return updatedState;
  }
}

export const storage = new MemStorage();
