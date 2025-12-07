import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Trophy, Zap, TrendingUp, TrendingDown, Minus, BookOpen, Target, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StockChart } from "@/components/StockChart";
import { FinancialTermsDisplay } from "@/components/FinancialTooltip";
import { useQuery } from "@tanstack/react-query";
import type { Scenario, ScenarioScene, GameChoice, UserGameState } from "@shared/schema";

interface HistoryModeProps {
  scenarioId: string;
  gameState: UserGameState;
  onUpdateGameState: (updates: Partial<UserGameState>) => void;
  onExit: () => void;
}

type GamePhase = "intro" | "scene" | "choice" | "result" | "complete";

interface SceneResult {
  choice: GameChoice;
  assetBefore: number;
  assetAfter: number;
}

export function HistoryMode({ scenarioId, gameState, onUpdateGameState, onExit }: HistoryModeProps) {
  const { data: scenario, isLoading, isError } = useQuery<Scenario>({
    queryKey: ["/api/scenarios", scenarioId],
  });

  const [phase, setPhase] = useState<GamePhase>("intro");
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<GameChoice | null>(null);
  const [sceneResults, setSceneResults] = useState<SceneResult[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [localAssets, setLocalAssets] = useState(gameState.totalAssets);
  const [localXp, setLocalXp] = useState(gameState.xp);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
          <p className="text-muted-foreground">시나리오 로딩 중...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-lg text-muted-foreground mb-4">시나리오를 불러오는 중 오류가 발생했습니다.</p>
          <Button onClick={onExit} data-testid="button-error-exit">돌아가기</Button>
        </Card>
      </div>
    );
  }

  if (!scenario) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-lg text-muted-foreground mb-4">시나리오를 찾을 수 없습니다.</p>
          <Button onClick={onExit}>돌아가기</Button>
        </Card>
      </div>
    );
  }

  const currentScene = scenario.scenes[currentSceneIndex];
  const progress = ((currentSceneIndex + 1) / scenario.scenes.length) * 100;

  const handleStartGame = () => {
    setPhase("scene");
  };

  const handleShowChoices = () => {
    setPhase("choice");
  };

  const handleSelectChoice = (choice: GameChoice) => {
    setSelectedChoice(choice);
    
    const newAssets = localAssets + choice.assetChange;
    const newXp = localXp + choice.xpGain;
    
    setSceneResults(prev => [...prev, {
      choice,
      assetBefore: localAssets,
      assetAfter: newAssets,
    }]);
    
    setLocalAssets(newAssets);
    setLocalXp(newXp);
    
    if (choice.outcome === "success") {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
    
    setPhase("result");
  };

  const handleNextScene = () => {
    if (currentSceneIndex < scenario.scenes.length - 1) {
      setCurrentSceneIndex(prev => prev + 1);
      setSelectedChoice(null);
      setPhase("scene");
    } else {
      onUpdateGameState({
        totalAssets: localAssets,
        xp: localXp,
        completedScenarios: [...gameState.completedScenarios, scenarioId],
      });
      setPhase("complete");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onExit}
              data-testid="button-exit-scenario"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              나가기
            </Button>
            
            <div className="flex-1 max-w-md">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>{scenario.title}</span>
                <span>{currentSceneIndex + 1} / {scenario.scenes.length}</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="font-mono font-bold" data-testid="text-current-assets">
                  ${localAssets.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <IntroPhase
              key="intro"
              scenario={scenario}
              onStart={handleStartGame}
            />
          )}

          {phase === "scene" && currentScene && (
            <ScenePhase
              key={`scene-${currentSceneIndex}`}
              scene={currentScene}
              onContinue={handleShowChoices}
            />
          )}

          {phase === "choice" && currentScene && (
            <ChoicePhase
              key={`choice-${currentSceneIndex}`}
              scene={currentScene}
              onSelectChoice={handleSelectChoice}
            />
          )}

          {phase === "result" && selectedChoice && (
            <ResultPhase
              key={`result-${currentSceneIndex}`}
              choice={selectedChoice}
              assetBefore={sceneResults[sceneResults.length - 1]?.assetBefore || localAssets}
              showConfetti={showConfetti}
              isLastScene={currentSceneIndex === scenario.scenes.length - 1}
              onNext={handleNextScene}
            />
          )}

          {phase === "complete" && (
            <CompletePhase
              key="complete"
              scenario={scenario}
              results={sceneResults}
              totalXpGained={localXp - gameState.xp}
              assetChange={localAssets - gameState.totalAssets}
              onExit={onExit}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function IntroPhase({ scenario, onStart }: { scenario: Scenario; onStart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-3xl mx-auto text-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <Badge variant="outline" className="mb-4 text-purple-400 border-purple-400/30">
          역사 모드
        </Badge>
        <h1 className="text-3xl md:text-5xl font-gaming font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
          {scenario.title}
        </h1>
        <p className="text-lg text-muted-foreground mb-2">{scenario.subtitle}</p>
        <p className="text-sm text-muted-foreground">{scenario.era}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-card/50 backdrop-blur border border-border rounded-xl p-6 md:p-8 mb-8 text-left"
      >
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-purple-400" />
          시나리오 소개
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-6">
          {scenario.description}
        </p>

        <h4 className="font-semibold mb-3 flex items-center gap-2">
          <Target className="w-4 h-4 text-pink-400" />
          학습 목표
        </h4>
        <ul className="space-y-2">
          {scenario.learningObjectives.map((objective, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2" />
              {objective}
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Badge variant="outline" className={`
              ${scenario.difficulty === "easy" ? "text-green-400 border-green-400/30" :
                scenario.difficulty === "medium" ? "text-yellow-400 border-yellow-400/30" :
                "text-red-400 border-red-400/30"}
            `}>
              {scenario.difficulty === "easy" ? "쉬움" : 
               scenario.difficulty === "medium" ? "보통" : "어려움"}
            </Badge>
          </span>
          <span>{scenario.duration}</span>
          <span>{scenario.scenes.length}개 장면</span>
        </div>

        <Button 
          size="lg"
          onClick={onStart}
          className="bg-gradient-to-r from-purple-600 to-pink-600 px-8"
          data-testid="button-start-scenario"
        >
          <span>게임 시작</span>
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </motion.div>
    </motion.div>
  );
}

function ScenePhase({ scene, onContinue }: { scene: ScenarioScene; onContinue: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <Badge variant="outline" className="mb-3 text-purple-400 border-purple-400/30">
          {scene.year}년
        </Badge>
        <h2 className="text-2xl md:text-3xl font-gaming font-bold mb-4">
          {scene.title}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card/50 backdrop-blur border border-border rounded-xl p-6"
          >
            <h3 className="font-semibold mb-4 text-lg">상황</h3>
            <p className="text-muted-foreground leading-relaxed" data-testid="text-scene-description">
              {scene.description}
            </p>
          </motion.div>

          {scene.chartData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <StockChart 
                data={scene.chartData} 
                title={`주가 지수 (${scene.chartData[0]?.year} - ${scene.chartData[scene.chartData.length - 1]?.year})`}
              />
            </motion.div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6"
          >
            <h3 className="font-semibold mb-4 text-lg flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-400" />
              역사적 배경
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {scene.historicalContext}
            </p>
          </motion.div>

          {scene.financialTerms && scene.financialTerms.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <FinancialTermsDisplay terms={scene.financialTerms} />
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Button 
              size="lg" 
              onClick={onContinue} 
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600"
              data-testid="button-continue-to-choice"
            >
              <span>결정하기</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function ChoicePhase({ scene, onSelectChoice }: { scene: ScenarioScene; onSelectChoice: (choice: GameChoice) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-3xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-2xl md:text-3xl font-gaming font-bold mb-4">
          당신의 선택은?
        </h2>
        <p className="text-muted-foreground">
          {scene.year}년, 이 상황에서 어떤 결정을 내리시겠습니까?
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4">
        {scene.choices.map((choice, index) => (
          <motion.button
            key={choice.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ scale: 1.02, x: 10 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectChoice(choice)}
            className="w-full text-left bg-card/50 backdrop-blur border border-border rounded-xl p-6 transition-colors hover:border-purple-500/50 hover:bg-card/80 group"
            data-testid={`button-choice-${choice.id}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-lg font-gaming font-bold text-purple-400 group-hover:bg-purple-500/30 transition-colors">
                  {index + 1}
                </div>
                <span className="text-lg font-medium">{choice.text}</span>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-purple-400 transition-colors" />
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

function ResultPhase({ 
  choice, 
  assetBefore, 
  showConfetti, 
  isLastScene,
  onNext 
}: { 
  choice: GameChoice; 
  assetBefore: number;
  showConfetti: boolean;
  isLastScene: boolean;
  onNext: () => void;
}) {
  const assetAfter = assetBefore + choice.assetChange;

  const outcomeConfig = {
    success: {
      icon: TrendingUp,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500",
      label: "좋은 선택!",
    },
    failure: {
      icon: TrendingDown,
      color: "text-red-400",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500",
      label: "아쉬운 선택",
    },
    neutral: {
      icon: Minus,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500",
      label: "무난한 선택",
    },
  };

  const config = outcomeConfig[choice.outcome];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-2xl mx-auto"
    >
      {showConfetti && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center"
        >
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: 0, 
                y: 0, 
                opacity: 1,
                scale: 1
              }}
              animate={{ 
                x: (Math.random() - 0.5) * 400, 
                y: Math.random() * -300 - 100,
                opacity: 0,
                scale: 0
              }}
              transition={{ duration: 1.5, delay: i * 0.05 }}
              className="absolute w-3 h-3 rounded-full"
              style={{
                backgroundColor: ['#a855f7', '#ec4899', '#22c55e', '#eab308'][i % 4],
              }}
            />
          ))}
        </motion.div>
      )}

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
        className="text-center mb-8"
      >
        <div className={`w-20 h-20 mx-auto mb-4 rounded-full ${config.bgColor} flex items-center justify-center`}>
          <Icon className={`w-10 h-10 ${config.color}`} />
        </div>
        <h2 className={`text-2xl md:text-3xl font-gaming font-bold ${config.color}`}>
          {config.label}
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`${config.bgColor} border-l-4 ${config.borderColor} rounded-r-xl p-6 mb-6`}
      >
        <p className="text-foreground leading-relaxed" data-testid="text-result-explanation">
          {choice.explanation}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-2 gap-4 mb-8"
      >
        <Card className="bg-card/50 backdrop-blur p-4 text-center">
          <p className="text-sm text-muted-foreground mb-1">자산 변동</p>
          <motion.p
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className={`text-2xl font-mono font-bold ${choice.assetChange >= 0 ? "text-green-400" : "text-red-400"}`}
            data-testid="text-asset-change"
          >
            {choice.assetChange >= 0 ? "+" : ""}{choice.assetChange.toLocaleString()}
          </motion.p>
          <p className="text-xs text-muted-foreground mt-1">
            ${assetBefore.toLocaleString()} → ${assetAfter.toLocaleString()}
          </p>
        </Card>

        <Card className="bg-card/50 backdrop-blur p-4 text-center">
          <p className="text-sm text-muted-foreground mb-1">획득 경험치</p>
          <motion.p
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="text-2xl font-mono font-bold text-purple-400 flex items-center justify-center gap-1"
            data-testid="text-xp-gain"
          >
            <Zap className="w-5 h-5" />
            +{choice.xpGain} XP
          </motion.p>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center"
      >
        <Button 
          size="lg"
          onClick={onNext}
          className="bg-gradient-to-r from-purple-600 to-pink-600 px-8"
          data-testid="button-next-scene"
        >
          <span>{isLastScene ? "결과 확인" : "다음 장면"}</span>
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </motion.div>
    </motion.div>
  );
}

function CompletePhase({
  scenario,
  results,
  totalXpGained,
  assetChange,
  onExit,
}: {
  scenario: Scenario;
  results: SceneResult[];
  totalXpGained: number;
  assetChange: number;
  onExit: () => void;
}) {
  const successCount = results.filter(r => r.choice.outcome === "success").length;
  const successRate = (successCount / results.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
        className="mb-8"
      >
        <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
          <Trophy className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-gaming font-bold mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
          시나리오 완료!
        </h2>
        <p className="text-muted-foreground">{scenario.title}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-3 gap-4 mb-8"
      >
        <Card className="bg-card/50 backdrop-blur p-4">
          <p className="text-sm text-muted-foreground mb-1">성공률</p>
          <p className="text-2xl font-mono font-bold text-purple-400" data-testid="text-success-rate">
            {successRate.toFixed(0)}%
          </p>
        </Card>
        <Card className="bg-card/50 backdrop-blur p-4">
          <p className="text-sm text-muted-foreground mb-1">총 수익</p>
          <p className={`text-2xl font-mono font-bold ${assetChange >= 0 ? "text-green-400" : "text-red-400"}`} data-testid="text-total-profit">
            {assetChange >= 0 ? "+" : ""}{assetChange.toLocaleString()}
          </p>
        </Card>
        <Card className="bg-card/50 backdrop-blur p-4">
          <p className="text-sm text-muted-foreground mb-1">획득 XP</p>
          <p className="text-2xl font-mono font-bold text-purple-400" data-testid="text-total-xp">
            +{totalXpGained}
          </p>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-card/30 backdrop-blur border border-border rounded-xl p-6 mb-8 text-left"
      >
        <h3 className="font-semibold mb-4 text-center">학습 포인트</h3>
        <ul className="space-y-2">
          {scenario.learningObjectives.map((objective, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
              <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-3 h-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {objective}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <Button 
          variant="outline" 
          size="lg"
          onClick={onExit}
          data-testid="button-return-dashboard"
        >
          대시보드로 돌아가기
        </Button>
      </motion.div>
    </motion.div>
  );
}
