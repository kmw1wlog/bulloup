import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient, apiRequest } from "./lib/queryClient";
import { QueryClientProvider, useQuery, useMutation } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";
import { Dashboard } from "@/pages/Dashboard";
import { HistoryMode } from "@/pages/HistoryMode";
import { ValueInvestingMode } from "@/pages/ValueInvestingMode";
import { TradingMode } from "@/pages/TradingMode";
import { FinancialTrainingMode } from "@/pages/FinancialTrainingMode";
import { DailyQuests } from "@/pages/DailyQuests";
import NotFound from "@/pages/not-found";
import { defaultUserGameState, type UserGameState } from "@shared/schema";
import { Loader2 } from "lucide-react";
import { TextSizeProvider } from "@/components/TextSizeProvider";

const DEFAULT_USER_ID = "default-user";

function Router() {
  const [location, setLocation] = useLocation();
  const [currentScenarioId, setCurrentScenarioId] = useState<string | null>(null);

  const { data: gameState, isLoading, isError } = useQuery<UserGameState>({
    queryKey: ["/api/game-state", DEFAULT_USER_ID],
  });

  const updateGameStateMutation = useMutation({
    mutationFn: async (updates: Partial<UserGameState>) => {
      const res = await apiRequest("PATCH", `/api/game-state/${DEFAULT_USER_ID}`, updates);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/game-state", DEFAULT_USER_ID] });
    },
  });

  const handleUpdateGameState = (updates: Partial<UserGameState>) => {
    const currentState = gameState || defaultUserGameState;
    const newState = { ...currentState, ...updates };
    if (newState.xp >= newState.xpToNextLevel) {
      newState.level += 1;
      newState.xp = newState.xp - newState.xpToNextLevel;
      newState.xpToNextLevel = Math.floor(newState.xpToNextLevel * 1.5);
    }
    updateGameStateMutation.mutate({
      ...updates,
      level: newState.level,
      xp: newState.xp,
      xpToNextLevel: newState.xpToNextLevel,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
          <p className="text-muted-foreground">게임 로딩 중...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-center p-8">
          <p className="text-lg text-muted-foreground">게임 데이터를 불러올 수 없습니다.</p>
          <p className="text-sm text-muted-foreground">페이지를 새로고침해 주세요.</p>
        </div>
      </div>
    );
  }

  const currentGameState = gameState || defaultUserGameState;

  const handleModeSelect = (modeId: string) => {
    if (modeId === "history") {
      setCurrentScenarioId("great-depression");
      setLocation("/history/great-depression");
    } else if (modeId.startsWith("scenario-")) {
      const scenarioId = modeId.replace("scenario-", "");
      setCurrentScenarioId(scenarioId);
      setLocation(`/history/${scenarioId}`);
    } else if (modeId === "value-investing") {
      setLocation("/value-investing");
    } else if (modeId === "trading") {
      setLocation("/trading");
    } else if (modeId === "financial-training") {
      setLocation("/financial-training");
    } else if (modeId === "daily-quests") {
      setLocation("/daily-quests");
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
            gameState={currentGameState}
            onModeSelect={handleModeSelect}
          />
        </Route>
        <Route path="/history/:scenarioId">
          {(params) => (
            <HistoryMode
              scenarioId={params.scenarioId || currentScenarioId || "great-depression"}
              gameState={currentGameState}
              onUpdateGameState={handleUpdateGameState}
              onExit={handleExitScenario}
            />
          )}
        </Route>
        <Route path="/value-investing">
          <ValueInvestingMode
            gameState={currentGameState}
            onUpdateGameState={handleUpdateGameState}
            onExit={handleExitScenario}
          />
        </Route>
        <Route path="/trading">
          <TradingMode
            gameState={currentGameState}
            onUpdateGameState={handleUpdateGameState}
            onExit={handleExitScenario}
          />
        </Route>
        <Route path="/financial-training">
          <FinancialTrainingMode
            gameState={currentGameState}
            onUpdateGameState={handleUpdateGameState}
            onExit={handleExitScenario}
          />
        </Route>
        <Route path="/daily-quests">
          <DailyQuests
            gameState={currentGameState}
            onUpdateGameState={handleUpdateGameState}
            onExit={handleExitScenario}
          />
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
        <TextSizeProvider>
          <div className="min-h-screen bg-background text-foreground">
            <Router />
          </div>
          <Toaster />
        </TextSizeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
