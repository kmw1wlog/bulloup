import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { scenarios, gameModes, companies, valueInvestingQuestions, tradingChallenges, financialLessons, dailyQuests, allBadges } from "@shared/scenarios";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/scenarios", (_req, res) => {
    res.json(scenarios);
  });

  app.get("/api/scenarios/:id", (req, res) => {
    const scenario = scenarios.find(s => s.id === req.params.id);
    if (!scenario) {
      return res.status(404).json({ error: "Scenario not found" });
    }
    res.json(scenario);
  });

  app.get("/api/game-modes", (_req, res) => {
    res.json(gameModes);
  });

  app.get("/api/companies", (_req, res) => {
    res.json(companies);
  });

  app.get("/api/value-investing-questions", (_req, res) => {
    res.json(valueInvestingQuestions);
  });

  app.get("/api/trading-challenges", (_req, res) => {
    res.json(tradingChallenges);
  });

  app.get("/api/financial-lessons", (_req, res) => {
    res.json(financialLessons);
  });

  app.get("/api/game-state/:userId", async (req, res) => {
    try {
      const gameState = await storage.getGameState(req.params.userId);
      res.json(gameState);
    } catch (error) {
      res.status(500).json({ error: "Failed to get game state" });
    }
  });

  app.patch("/api/game-state/:userId", async (req, res) => {
    try {
      const updatedState = await storage.updateGameState(req.params.userId, req.body);
      res.json(updatedState);
    } catch (error) {
      res.status(500).json({ error: "Failed to update game state" });
    }
  });

  app.get("/api/daily-quests", (_req, res) => {
    res.json(dailyQuests);
  });

  app.get("/api/badges", (_req, res) => {
    res.json(allBadges);
  });

  app.get("/api/quest-state/:userId", async (req, res) => {
    try {
      const questState = await storage.getQuestState(req.params.userId);
      res.json(questState);
    } catch (error) {
      res.status(500).json({ error: "Failed to get quest state" });
    }
  });

  app.patch("/api/quest-state/:userId", async (req, res) => {
    try {
      const updatedState = await storage.updateQuestState(req.params.userId, req.body);
      res.json(updatedState);
    } catch (error) {
      res.status(500).json({ error: "Failed to update quest state" });
    }
  });

  app.post("/api/quest-state/:userId/claim/:questId", async (req, res) => {
    try {
      const { userId, questId } = req.params;
      const questState = await storage.getQuestState(userId);
      const gameState = await storage.getGameState(userId);
      
      const quest = dailyQuests.find(q => q.id === questId);
      if (!quest) {
        return res.status(404).json({ error: "Quest not found" });
      }
      
      const progress = questState.dailyQuestsProgress.find(p => p.questId === questId);
      if (!progress || !progress.completed || progress.claimedAt) {
        return res.status(400).json({ error: "Quest cannot be claimed" });
      }
      
      const updatedProgress = questState.dailyQuestsProgress.map(p => 
        p.questId === questId 
          ? { ...p, claimedAt: new Date().toISOString() }
          : p
      );
      
      let updatedBadges = [...questState.earnedBadges];
      if (quest.badgeReward) {
        const badgeData = allBadges.find(b => b.id === quest.badgeReward);
        if (badgeData && !updatedBadges.find(b => b.id === badgeData.id)) {
          updatedBadges.push({ ...badgeData, unlockedAt: new Date().toISOString() });
        }
      }
      
      const updatedQuestState = await storage.updateQuestState(userId, {
        dailyQuestsProgress: updatedProgress,
        gold: questState.gold + quest.goldReward,
        earnedBadges: updatedBadges,
      });
      
      const updatedGameState = await storage.updateGameState(userId, {
        xp: gameState.xp + quest.xpReward,
      });
      
      res.json({ questState: updatedQuestState, gameState: updatedGameState });
    } catch (error) {
      res.status(500).json({ error: "Failed to claim quest reward" });
    }
  });

  app.post("/api/quest-state/:userId/progress", async (req, res) => {
    try {
      const { userId } = req.params;
      const { questType, amount } = req.body;
      
      const questState = await storage.getQuestState(userId);
      const relevantQuests = dailyQuests.filter(q => q.type === questType);
      
      let updatedProgress = [...questState.dailyQuestsProgress];
      
      for (const quest of relevantQuests) {
        const existing = updatedProgress.find(p => p.questId === quest.id);
        if (existing) {
          if (!existing.completed) {
            const newCurrent = Math.min(existing.current + (amount || 1), quest.target);
            const completed = newCurrent >= quest.target;
            updatedProgress = updatedProgress.map(p => 
              p.questId === quest.id 
                ? { ...p, current: newCurrent, completed }
                : p
            );
          }
        } else {
          const newCurrent = Math.min(amount || 1, quest.target);
          updatedProgress.push({
            questId: quest.id,
            current: newCurrent,
            completed: newCurrent >= quest.target,
          });
        }
      }
      
      if (questType === "login") {
        const streakQuest = dailyQuests.find(q => q.type === "streak" && questState.loginStreak >= q.target);
        if (streakQuest) {
          const streakProgress = updatedProgress.find(p => p.questId === streakQuest.id);
          if (!streakProgress) {
            updatedProgress.push({
              questId: streakQuest.id,
              current: streakQuest.target,
              completed: true,
            });
          }
        }
      }
      
      const updatedState = await storage.updateQuestState(userId, {
        dailyQuestsProgress: updatedProgress,
      });
      
      res.json(updatedState);
    } catch (error) {
      res.status(500).json({ error: "Failed to update quest progress" });
    }
  });

  return httpServer;
}
