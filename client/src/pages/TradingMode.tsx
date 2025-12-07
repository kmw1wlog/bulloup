import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, TrendingUp, TrendingDown, Clock, Target, ChevronRight, Check, AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatusBar } from "@/components/StatusBar";
import type { UserGameState, TradingChallenge, TradingCandle } from "@shared/schema";

interface TradingModeProps {
  gameState: UserGameState;
  onUpdateGameState: (updates: Partial<UserGameState>) => void;
  onExit: () => void;
}

type Phase = "challenge-select" | "trading" | "result";

interface Position {
  type: "long" | "short" | null;
  entryPrice: number;
  quantity: number;
}

export function TradingMode({ gameState, onUpdateGameState, onExit }: TradingModeProps) {
  const [phase, setPhase] = useState<Phase>("challenge-select");
  const [selectedChallenge, setSelectedChallenge] = useState<TradingChallenge | null>(null);
  const [currentCandleIndex, setCurrentCandleIndex] = useState(0);
  const [capital, setCapital] = useState(0);
  const [position, setPosition] = useState<Position>({ type: null, entryPrice: 0, quantity: 0 });
  const [trades, setTrades] = useState<{ action: string; price: number; profit: number }[]>([]);
  const [showSignal, setShowSignal] = useState(false);

  const { data: challenges = [], isLoading } = useQuery<TradingChallenge[]>({
    queryKey: ["/api/trading-challenges"],
  });

  const visibleCandles = useMemo(() => {
    if (!selectedChallenge) return [];
    return selectedChallenge.candles.slice(0, currentCandleIndex + 1);
  }, [selectedChallenge, currentCandleIndex]);

  const currentCandle = selectedChallenge?.candles[currentCandleIndex];
  const currentSignal = selectedChallenge?.signals.find(s => s.time === currentCandle?.time);

  const unrealizedPnL = useMemo(() => {
    if (!position.type || !currentCandle) return 0;
    const priceDiff = currentCandle.close - position.entryPrice;
    return position.type === "long" ? priceDiff * position.quantity : -priceDiff * position.quantity;
  }, [position, currentCandle]);

  const totalValue = capital + unrealizedPnL;

  const handleChallengeSelect = (challenge: TradingChallenge) => {
    setSelectedChallenge(challenge);
    setCapital(challenge.initialCapital);
    setCurrentCandleIndex(0);
    setPosition({ type: null, entryPrice: 0, quantity: 0 });
    setTrades([]);
    setShowSignal(false);
    setPhase("trading");
  };

  const handleBuy = () => {
    if (!currentCandle || position.type === "long") return;
    
    if (position.type === "short") {
      const profit = (position.entryPrice - currentCandle.close) * position.quantity;
      setCapital(prev => prev + profit);
      setTrades(prev => [...prev, { action: "숏 청산", price: currentCandle.close, profit }]);
    }
    
    const quantity = Math.floor(capital / currentCandle.close);
    if (quantity > 0) {
      setPosition({ type: "long", entryPrice: currentCandle.close, quantity });
      setTrades(prev => [...prev, { action: "매수", price: currentCandle.close, profit: 0 }]);
    }
  };

  const handleSell = () => {
    if (!currentCandle) return;
    
    if (position.type === "long") {
      const profit = (currentCandle.close - position.entryPrice) * position.quantity;
      setCapital(prev => prev + profit + position.entryPrice * position.quantity);
      setTrades(prev => [...prev, { action: "매도", price: currentCandle.close, profit }]);
      setPosition({ type: null, entryPrice: 0, quantity: 0 });
    }
  };

  const handleNextCandle = () => {
    if (!selectedChallenge) return;
    
    setShowSignal(false);
    
    if (currentCandleIndex < selectedChallenge.candles.length - 1) {
      setCurrentCandleIndex(prev => prev + 1);
    } else {
      if (position.type === "long" && currentCandle) {
        const profit = (currentCandle.close - position.entryPrice) * position.quantity;
        setCapital(prev => prev + profit + position.entryPrice * position.quantity);
      }
      
      const profit = totalValue - selectedChallenge.initialCapital;
      const xpEarned = profit > selectedChallenge.targetProfit ? 100 : profit > 0 ? 50 : 20;
      onUpdateGameState({
        xp: gameState.xp + xpEarned,
        totalAssets: gameState.totalAssets + Math.floor(profit / 100),
      });
      
      setPhase("result");
    }
  };

  const handleShowSignal = () => {
    setShowSignal(true);
  };

  const handleRestart = () => {
    setPhase("challenge-select");
    setSelectedChallenge(null);
    setCurrentCandleIndex(0);
    setCapital(0);
    setPosition({ type: null, entryPrice: 0, quantity: 0 });
    setTrades([]);
  };

  const renderCandleChart = () => {
    if (!visibleCandles.length) return null;

    const maxHigh = Math.max(...visibleCandles.map(c => c.high));
    const minLow = Math.min(...visibleCandles.map(c => c.low));
    const range = maxHigh - minLow;
    const chartHeight = 200;
    const chartWidth = 100;

    return (
      <div className="relative h-52 bg-card/30 rounded-lg p-4 overflow-hidden">
        <svg className="w-full h-full" viewBox={`0 0 ${visibleCandles.length * 30 + 20} ${chartHeight + 20}`} preserveAspectRatio="xMidYMid meet">
          {visibleCandles.map((candle, idx) => {
            const x = idx * 30 + 15;
            const isGreen = candle.close >= candle.open;
            const bodyTop = ((maxHigh - Math.max(candle.open, candle.close)) / range) * chartHeight + 10;
            const bodyBottom = ((maxHigh - Math.min(candle.open, candle.close)) / range) * chartHeight + 10;
            const bodyHeight = Math.max(bodyBottom - bodyTop, 2);
            const highY = ((maxHigh - candle.high) / range) * chartHeight + 10;
            const lowY = ((maxHigh - candle.low) / range) * chartHeight + 10;

            return (
              <g key={idx}>
                <line
                  x1={x}
                  y1={highY}
                  x2={x}
                  y2={lowY}
                  stroke={isGreen ? "#22c55e" : "#ef4444"}
                  strokeWidth="1"
                />
                <rect
                  x={x - 8}
                  y={bodyTop}
                  width="16"
                  height={bodyHeight}
                  fill={isGreen ? "#22c55e" : "#ef4444"}
                  rx="1"
                />
              </g>
            );
          })}
        </svg>
        
        <div className="absolute bottom-2 left-4 right-4 flex justify-between text-xs text-muted-foreground">
          {visibleCandles.slice(-5).map((c, i) => (
            <span key={i}>{c.time}</span>
          ))}
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
          <p className="text-muted-foreground">데이터 로딩 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <StatusBar gameState={gameState} />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={onExit}
            data-testid="button-exit"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl md:text-3xl font-gaming font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              단타투자 훈련
            </h1>
            <p className="text-sm text-muted-foreground">차트를 분석하고 매매 타이밍을 연습하세요</p>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {phase === "challenge-select" && (
            <motion.div
              key="challenge-select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h2 className="text-xl font-semibold mb-6">도전 과제를 선택하세요</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {challenges.map((challenge, index) => (
                  <motion.div
                    key={challenge.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card
                      className="p-5 cursor-pointer hover-elevate active-elevate-2"
                      onClick={() => handleChallengeSelect(challenge)}
                      data-testid={`card-challenge-${challenge.id}`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <h3 className="font-semibold text-lg">{challenge.title}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge
                              variant="outline"
                              className={
                                challenge.difficulty === "easy" ? "text-green-400 border-green-400/30" :
                                challenge.difficulty === "medium" ? "text-yellow-400 border-yellow-400/30" :
                                "text-red-400 border-red-400/30"
                              }
                            >
                              {challenge.difficulty === "easy" ? "쉬움" :
                               challenge.difficulty === "medium" ? "보통" : "어려움"}
                            </Badge>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {challenge.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{challenge.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Target className="w-4 h-4" />
                          <span>목표 수익</span>
                        </div>
                        <span className="font-mono font-semibold text-green-400">
                          +{challenge.targetProfit.toLocaleString()}원
                        </span>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {phase === "trading" && selectedChallenge && currentCandle && (
            <motion.div
              key="trading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">보유 자금</p>
                  <p className="text-xl font-mono font-bold">{capital.toLocaleString()}원</p>
                </Card>
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">총 평가액</p>
                  <p className={`text-xl font-mono font-bold ${
                    totalValue >= selectedChallenge.initialCapital ? "text-green-400" : "text-red-400"
                  }`}>
                    {totalValue.toLocaleString()}원
                  </p>
                </Card>
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">수익/손실</p>
                  <p className={`text-xl font-mono font-bold ${
                    totalValue - selectedChallenge.initialCapital >= 0 ? "text-green-400" : "text-red-400"
                  }`}>
                    {totalValue - selectedChallenge.initialCapital >= 0 ? "+" : ""}
                    {(totalValue - selectedChallenge.initialCapital).toLocaleString()}원
                  </p>
                </Card>
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">포지션</p>
                  <p className="text-xl font-mono font-bold">
                    {position.type === "long" ? (
                      <span className="text-green-400">매수 보유</span>
                    ) : position.type === "short" ? (
                      <span className="text-red-400">공매도</span>
                    ) : (
                      <span className="text-muted-foreground">없음</span>
                    )}
                  </p>
                </Card>
              </div>

              <Card className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">{selectedChallenge.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {currentCandle.time} | 현재가: {currentCandle.close.toLocaleString()}원
                    </p>
                  </div>
                  <Badge variant="outline">
                    {currentCandleIndex + 1} / {selectedChallenge.candles.length}
                  </Badge>
                </div>

                {renderCandleChart()}

                <div className="mt-4 grid grid-cols-4 gap-3 text-center text-sm">
                  <div>
                    <p className="text-muted-foreground">시가</p>
                    <p className="font-mono">{currentCandle.open.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">고가</p>
                    <p className="font-mono text-green-400">{currentCandle.high.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">저가</p>
                    <p className="font-mono text-red-400">{currentCandle.low.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">종가</p>
                    <p className={`font-mono ${currentCandle.close >= currentCandle.open ? "text-green-400" : "text-red-400"}`}>
                      {currentCandle.close.toLocaleString()}
                    </p>
                  </div>
                </div>
              </Card>

              <AnimatePresence>
                {showSignal && currentSignal && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <Card className={`p-4 border ${
                      currentSignal.type === "buy" ? "border-green-500/50 bg-green-500/10" : "border-red-500/50 bg-red-500/10"
                    }`}>
                      <div className="flex items-start gap-3">
                        {currentSignal.type === "buy" ? (
                          <TrendingUp className="w-5 h-5 text-green-400 mt-0.5" />
                        ) : (
                          <TrendingDown className="w-5 h-5 text-red-400 mt-0.5" />
                        )}
                        <div>
                          <p className={`font-semibold ${currentSignal.type === "buy" ? "text-green-400" : "text-red-400"}`}>
                            {currentSignal.type === "buy" ? "매수 신호" : "매도 신호"} @ {currentSignal.price.toLocaleString()}원
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">{currentSignal.explanation}</p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  className="flex-1 min-w-[120px] border-green-500/50 text-green-400 hover:bg-green-500/10"
                  onClick={handleBuy}
                  disabled={position.type === "long" || capital < currentCandle.close}
                  data-testid="button-buy"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  매수
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 min-w-[120px] border-red-500/50 text-red-400 hover:bg-red-500/10"
                  onClick={handleSell}
                  disabled={position.type !== "long"}
                  data-testid="button-sell"
                >
                  <TrendingDown className="w-4 h-4 mr-2" />
                  매도
                </Button>
                {currentSignal && !showSignal && (
                  <Button
                    variant="outline"
                    className="flex-1 min-w-[120px]"
                    onClick={handleShowSignal}
                    data-testid="button-show-signal"
                  >
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    힌트 보기
                  </Button>
                )}
                <Button
                  className="flex-1 min-w-[120px] bg-gradient-to-r from-purple-600 to-pink-600"
                  onClick={handleNextCandle}
                  data-testid="button-next"
                >
                  다음
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {trades.length > 0 && (
                <Card className="p-4">
                  <h4 className="font-semibold mb-3">거래 내역</h4>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {trades.map((trade, idx) => (
                      <div key={idx} className="flex items-center justify-between text-sm">
                        <span>{trade.action} @ {trade.price.toLocaleString()}원</span>
                        {trade.profit !== 0 && (
                          <span className={trade.profit >= 0 ? "text-green-400" : "text-red-400"}>
                            {trade.profit >= 0 ? "+" : ""}{trade.profit.toLocaleString()}원
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </motion.div>
          )}

          {phase === "result" && selectedChallenge && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-lg mx-auto text-center"
            >
              <Card className="p-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
                    capital - selectedChallenge.initialCapital >= selectedChallenge.targetProfit
                      ? "bg-gradient-to-br from-green-500 to-emerald-500"
                      : capital >= selectedChallenge.initialCapital
                      ? "bg-gradient-to-br from-yellow-500 to-orange-500"
                      : "bg-gradient-to-br from-red-500 to-pink-500"
                  }`}
                >
                  {capital - selectedChallenge.initialCapital >= selectedChallenge.targetProfit ? (
                    <Check className="w-12 h-12 text-white" />
                  ) : (
                    <TrendingUp className="w-12 h-12 text-white" />
                  )}
                </motion.div>

                <h2 className="text-2xl font-gaming font-bold mb-2">
                  {capital - selectedChallenge.initialCapital >= selectedChallenge.targetProfit
                    ? "목표 달성!"
                    : capital >= selectedChallenge.initialCapital
                    ? "수익 달성!"
                    : "아쉬워요..."}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {selectedChallenge.title} 챌린지를 완료했습니다.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <Card className="p-4 bg-card/50">
                    <p className="text-sm text-muted-foreground">최종 수익</p>
                    <p className={`text-2xl font-mono font-bold ${
                      capital - selectedChallenge.initialCapital >= 0 ? "text-green-400" : "text-red-400"
                    }`}>
                      {capital - selectedChallenge.initialCapital >= 0 ? "+" : ""}
                      {(capital - selectedChallenge.initialCapital).toLocaleString()}원
                    </p>
                  </Card>
                  <Card className="p-4 bg-card/50">
                    <p className="text-sm text-muted-foreground">수익률</p>
                    <p className={`text-2xl font-mono font-bold ${
                      capital >= selectedChallenge.initialCapital ? "text-green-400" : "text-red-400"
                    }`}>
                      {capital >= selectedChallenge.initialCapital ? "+" : ""}
                      {(((capital - selectedChallenge.initialCapital) / selectedChallenge.initialCapital) * 100).toFixed(2)}%
                    </p>
                  </Card>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" onClick={handleRestart} className="flex-1" data-testid="button-restart">
                    다시 도전
                  </Button>
                  <Button 
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600"
                    onClick={onExit}
                    data-testid="button-finish"
                  >
                    메인으로
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
