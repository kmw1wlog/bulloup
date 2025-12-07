import { motion } from "framer-motion";
import { TrendingUp, Zap, Trophy } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import type { UserGameState } from "@shared/schema";
import { TextSizeToggle } from "./TextSizeToggle";

interface StatusBarProps {
  gameState: UserGameState;
}

export function StatusBar({ gameState }: StatusBarProps) {
  const xpPercentage = (gameState.xp / gameState.xpToNextLevel) * 100;

  const formatAssets = (amount: number) => {
    return new Intl.NumberFormat("ko-KR", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getLevelTitle = (level: number): string => {
    const titles = [
      "금융 신생아",
      "초보 투자자",
      "견습 트레이더",
      "주니어 애널리스트",
      "시니어 투자자",
      "마스터 트레이더",
      "월가의 늑대",
      "워렌 버핏",
    ];
    return titles[Math.min(level - 1, titles.length - 1)];
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border"
      data-testid="status-bar"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="relative">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                <span className="text-lg md:text-xl font-gaming font-bold text-white" data-testid="text-level">
                  {gameState.level}
                </span>
              </div>
              <motion.div
                className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Trophy className="w-3 h-3 text-yellow-900" />
              </motion.div>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm text-muted-foreground">Level {gameState.level}</p>
              <p className="text-sm md:text-base font-semibold" data-testid="text-level-title">
                {getLevelTitle(gameState.level)}
              </p>
            </div>
          </motion.div>

          <div className="flex-1 max-w-xs md:max-w-md">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-muted-foreground">
                EXP {gameState.xp} / {gameState.xpToNextLevel}
              </span>
            </div>
            <div className="relative h-2 md:h-3 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${xpPercentage}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ backgroundSize: "200% 100%" }}
                data-testid="progress-xp"
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </div>

          <motion.div 
            className="flex items-center gap-2 md:gap-3 bg-card/50 backdrop-blur px-3 md:px-4 py-2 rounded-xl border border-border"
            whileHover={{ scale: 1.02 }}
          >
            <TrendingUp className="w-5 h-5 text-green-400" />
            <div className="text-right">
              <p className="text-xs text-muted-foreground hidden md:block">총 자산</p>
              <motion.p
                key={gameState.totalAssets}
                initial={{ scale: 1.2, color: "rgb(74 222 128)" }}
                animate={{ scale: 1, color: "inherit" }}
                className="text-base md:text-lg font-mono font-bold"
                data-testid="text-total-assets"
              >
                {formatAssets(gameState.totalAssets)}
              </motion.p>
            </div>
          </motion.div>

          <TextSizeToggle />
        </div>
      </div>
    </motion.header>
  );
}
