import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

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
