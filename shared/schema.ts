import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const gameStates = pgTable("game_states", {
  id: varchar("id").primaryKey(),
  level: integer("level").notNull().default(1),
  xp: integer("xp").notNull().default(0),
  xpToNextLevel: integer("xp_to_next_level").notNull().default(100),
  totalAssets: integer("total_assets").notNull().default(10000),
  completedScenarios: jsonb("completed_scenarios").notNull().default([]),
  currentScenario: text("current_scenario"),
  currentSceneIndex: integer("current_scene_index").notNull().default(0),
  badges: jsonb("badges").notNull().default([]),
});

export const questStates = pgTable("quest_states", {
  id: varchar("id").primaryKey(),
  gold: integer("gold").notNull().default(0),
  dailyQuestsProgress: jsonb("daily_quests_progress").notNull().default([]),
  earnedBadges: jsonb("earned_badges").notNull().default([]),
  lastLoginDate: text("last_login_date").notNull().default(""),
  loginStreak: integer("login_streak").notNull().default(0),
  questsResetAt: text("quests_reset_at").notNull().default(""),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertGameStateSchema = createInsertSchema(gameStates);
export const insertQuestStateSchema = createInsertSchema(questStates);

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type GameStateRow = typeof gameStates.$inferSelect;
export type QuestStateRow = typeof questStates.$inferSelect;

export interface GameChoice {
  id: string;
  text: string;
  outcome: "success" | "failure" | "neutral";
  assetChange: number;
  xpGain: number;
  explanation: string;
}

export interface ScenarioScene {
  id: string;
  title: string;
  description: string;
  year: number;
  historicalContext: string;
  choices: GameChoice[];
  chartData?: ChartDataPoint[];
  financialTerms?: FinancialTerm[];
}

export interface ChartDataPoint {
  year: number;
  month: string;
  value: number;
  event?: string;
}

export interface FinancialTerm {
  term: string;
  definition: string;
}

export interface Scenario {
  id: string;
  title: string;
  subtitle: string;
  era: string;
  difficulty: "easy" | "medium" | "hard";
  duration: string;
  description: string;
  learningObjectives: string[];
  scenes: ScenarioScene[];
  isLocked: boolean;
  requiredLevel: number;
}

export interface GameMode {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  icon: string;
  isAvailable: boolean;
  comingSoon?: boolean;
}

export interface UserGameState {
  id: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  totalAssets: number;
  completedScenarios: string[];
  currentScenario: string | null;
  currentSceneIndex: number;
  badges: string[];
}

export const defaultUserGameState: UserGameState = {
  id: "default-user",
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  totalAssets: 10000,
  completedScenarios: [],
  currentScenario: null,
  currentSceneIndex: 0,
  badges: [],
};

export interface Company {
  id: string;
  name: string;
  ticker: string;
  industry: string;
  description: string;
  financials: {
    revenue: number;
    netIncome: number;
    eps: number;
    per: number;
    pbr: number;
    roe: number;
    debtRatio: number;
    dividendYield: number;
  };
  stockPrice: number;
  intrinsicValue: number;
  news: { title: string; sentiment: "positive" | "negative" | "neutral" }[];
  difficulty: "easy" | "medium" | "hard";
}

export interface ValueInvestingQuestion {
  id: string;
  companyId: string;
  question: string;
  options: { id: string; text: string; isCorrect: boolean; explanation: string }[];
  financialTerm?: FinancialTerm;
}

export interface TradingCandle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TradingChallenge {
  id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  duration: string;
  initialCapital: number;
  targetProfit: number;
  candles: TradingCandle[];
  indicators?: {
    ma5?: number[];
    ma20?: number[];
    rsi?: number[];
    macd?: { macd: number; signal: number; histogram: number }[];
  };
  signals: { time: string; type: "buy" | "sell"; price: number; explanation: string }[];
}

export interface FinancialLesson {
  id: string;
  title: string;
  category: "bonds" | "forex" | "interest" | "etf" | "derivatives";
  description: string;
  content: string;
  keyTerms: FinancialTerm[];
  quiz: {
    id: string;
    question: string;
    options: { id: string; text: string; isCorrect: boolean }[];
    explanation: string;
  }[];
  difficulty: "easy" | "medium" | "hard";
  xpReward: number;
}

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  type: "history" | "value" | "trading" | "training" | "login" | "streak";
  target: number;
  xpReward: number;
  goldReward: number;
  badgeReward?: string;
  icon: string;
}

export interface QuestProgress {
  questId: string;
  current: number;
  completed: boolean;
  claimedAt?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  unlockedAt?: string;
}

export interface UserQuestState {
  id: string;
  gold: number;
  dailyQuestsProgress: QuestProgress[];
  earnedBadges: Badge[];
  lastLoginDate: string;
  loginStreak: number;
  questsResetAt: string;
}

export const defaultUserQuestState: UserQuestState = {
  id: "default-user",
  gold: 0,
  dailyQuestsProgress: [],
  earnedBadges: [],
  lastLoginDate: "",
  loginStreak: 0,
  questsResetAt: "",
};
