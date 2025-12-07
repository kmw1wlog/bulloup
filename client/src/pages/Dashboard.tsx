import { motion } from "framer-motion";
import { Sparkles, Target, Clock, TrendingUp, Loader2, Gift, Flame } from "lucide-react";
import { StatusBar } from "@/components/StatusBar";
import { ModeCard } from "@/components/ModeCard";
import { useQuery } from "@tanstack/react-query";
import type { UserGameState, UserQuestState, Scenario, GameMode } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const DEFAULT_USER_ID = "default-user";

interface DashboardProps {
  gameState: UserGameState;
  onModeSelect: (modeId: string) => void;
}

export function Dashboard({ gameState, onModeSelect }: DashboardProps) {
  const { data: scenarios = [], isLoading: scenariosLoading } = useQuery<Scenario[]>({
    queryKey: ["/api/scenarios"],
  });

  const { data: gameModes = [], isLoading: modesLoading } = useQuery<GameMode[]>({
    queryKey: ["/api/game-modes"],
  });

  const { data: questState } = useQuery<UserQuestState>({
    queryKey: ["/api/quest-state", DEFAULT_USER_ID],
  });

  const availableScenarios = scenarios.filter(s => !s.isLocked);
  const completedCount = gameState.completedScenarios.length;

  if (scenariosLoading || modesLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
          <p className="text-muted-foreground">로딩 중...</p>
        </div>
      </div>
    );
  }

  if (scenarios.length === 0 || gameModes.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-center p-8">
          <p className="text-lg text-muted-foreground">데이터를 불러올 수 없습니다.</p>
          <p className="text-sm text-muted-foreground">페이지를 새로고침해 주세요.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <StatusBar gameState={gameState} />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 md:mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
            <div>
              <motion.div 
                className="flex items-center gap-2 mb-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span className="text-sm text-purple-400 font-medium">Welcome to BulloUP</span>
              </motion.div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-gaming font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                게임 모드 선택
              </h1>
              <p className="text-muted-foreground mt-2 text-sm md:text-base max-w-xl">
                과거의 경제 사건 속으로 뛰어들어 투자 의사결정을 직접 체험해보세요.
                실패해도 괜찮아요, 여기서 배우면 됩니다!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-card/50 backdrop-blur border-border p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <Target className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">완료한 시나리오</p>
                    <p className="text-lg font-mono font-bold" data-testid="text-completed-scenarios">
                      {completedCount} / {scenarios.length}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="bg-card/50 backdrop-blur border-border p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">총 수익률</p>
                    <p className="text-lg font-mono font-bold text-green-400" data-testid="text-total-returns">
                      +{((gameState.totalAssets - 10000) / 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="bg-card/50 backdrop-blur border-border p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-pink-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">획득한 배지</p>
                    <p className="text-lg font-mono font-bold" data-testid="text-badges-count">
                      {gameState.badges.length}개
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="bg-card/50 backdrop-blur border-border p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">다음 시나리오</p>
                    <p className="text-sm font-medium truncate max-w-[100px]" data-testid="text-next-scenario">
                      {availableScenarios[0]?.title || "완료!"}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </motion.div>

        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-6"
          >
            <div className="flex items-center gap-3">
              <h2 className="text-xl md:text-2xl font-bold">게임 모드</h2>
              <Badge variant="secondary" className="bg-purple-500/20 text-purple-300">
                4가지 모드
              </Badge>
            </div>
            <Button
              onClick={() => onModeSelect("daily-quests")}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
              data-testid="button-daily-quests"
            >
              <Gift className="w-4 h-4 mr-2" />
              일일 퀘스트
              {questState && questState.loginStreak > 0 && (
                <Badge variant="secondary" className="ml-2 bg-white/20 text-white">
                  <Flame className="w-3 h-3 mr-1" />
                  {questState.loginStreak}일
                </Badge>
              )}
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {gameModes.map((mode, index) => (
              <ModeCard
                key={mode.id}
                mode={mode}
                index={index}
                onSelect={onModeSelect}
              />
            ))}
          </div>
        </section>

        <section>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-3 mb-6"
          >
            <h2 className="text-xl md:text-2xl font-bold">역사 시나리오</h2>
            <Badge variant="secondary" className="bg-pink-500/20 text-pink-300">
              12개 에피소드
            </Badge>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scenarios.map((scenario, index) => (
              <motion.div
                key={scenario.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={!scenario.isLocked ? { scale: 1.02, y: -3 } : undefined}
                className={`
                  bg-card/30 backdrop-blur border border-border rounded-xl p-5
                  ${scenario.isLocked ? "opacity-50" : "cursor-pointer"}
                `}
                onClick={() => !scenario.isLocked && onModeSelect(`scenario-${scenario.id}`)}
                data-testid={`card-scenario-${scenario.id}`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <Badge 
                      variant="outline" 
                      className={`mb-2 ${
                        scenario.difficulty === "easy" ? "text-green-400 border-green-400/30" :
                        scenario.difficulty === "medium" ? "text-yellow-400 border-yellow-400/30" :
                        "text-red-400 border-red-400/30"
                      }`}
                    >
                      {scenario.difficulty === "easy" ? "쉬움" : 
                       scenario.difficulty === "medium" ? "보통" : "어려움"}
                    </Badge>
                    <h3 className="font-semibold text-foreground" data-testid={`text-scenario-title-${scenario.id}`}>
                      {scenario.title}
                    </h3>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {scenario.era}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {scenario.subtitle}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {scenario.duration}
                  </span>
                  {scenario.isLocked && (
                    <span className="flex items-center gap-1 text-purple-400">
                      Lv.{scenario.requiredLevel} 필요
                    </span>
                  )}
                  {gameState.completedScenarios.includes(scenario.id) && (
                    <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                      완료
                    </Badge>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
