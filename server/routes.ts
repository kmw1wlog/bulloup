import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { scenarios, gameModes, companies, valueInvestingQuestions, tradingChallenges, financialLessons } from "@shared/scenarios";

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

  return httpServer;
}
