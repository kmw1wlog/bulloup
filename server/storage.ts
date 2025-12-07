import { type User, type InsertUser, type UserGameState, defaultUserGameState } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getGameState(userId: string): Promise<UserGameState>;
  updateGameState(userId: string, updates: Partial<UserGameState>): Promise<UserGameState>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private gameStates: Map<string, UserGameState>;

  constructor() {
    this.users = new Map();
    this.gameStates = new Map();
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
}

export const storage = new MemStorage();
