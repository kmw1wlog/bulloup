import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";
import { Dashboard } from "@/pages/Dashboard";
import { HistoryMode } from "@/pages/HistoryMode";
import NotFound from "@/pages/not-found";
import { defaultUserGameState, type UserGameState } from "@shared/schema";

function Router() {
  const [location, setLocation] = useLocation();
  const [gameState, setGameState] = useState<UserGameState>(defaultUserGameState);
  const [currentScenarioId, setCurrentScenarioId] = useState<string | null>(null);

  const handleUpdateGameState = (updates: Partial<UserGameState>) => {
    setGameState(prev => {
      const newState = { ...prev, ...updates };
      if (newState.xp >= newState.xpToNextLevel) {
        newState.level += 1;
        newState.xp = newState.xp - newState.xpToNextLevel;
        newState.xpToNextLevel = Math.floor(newState.xpToNextLevel * 1.5);
      }
      return newState;
    });
  };

  const handleModeSelect = (modeId: string) => {
    if (modeId === "history") {
      setCurrentScenarioId("great-depression");
      setLocation("/history/great-depression");
    } else if (modeId.startsWith("scenario-")) {
      const scenarioId = modeId.replace("scenario-", "");
      setCurrentScenarioId(scenarioId);
      setLocation(`/history/${scenarioId}`);
    }
  };

  const handleExitScenario = () => {
    setCurrentScenarioId(null);
    setLocation("/");
  };

  return (
    <AnimatePresence mode="wait">
      <Switch location={location}>
        <Route path="/">
          <Dashboard
            gameState={gameState}
            onModeSelect={handleModeSelect}
          />
        </Route>
        <Route path="/history/:scenarioId">
          {(params) => (
            <HistoryMode
              scenarioId={params.scenarioId || currentScenarioId || "great-depression"}
              gameState={gameState}
              onUpdateGameState={handleUpdateGameState}
              onExit={handleExitScenario}
            />
          )}
        </Route>
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground">
          <Router />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
