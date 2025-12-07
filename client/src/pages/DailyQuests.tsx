import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation } from "@tanstack/react-query";
import { 
  Calendar, Book, Search, TrendingUp, GraduationCap, Flame, 
  Gift, Check, Lock, Coins, ArrowLeft, Award, Trophy, Sparkles,
  Rocket, Compass, Star, Zap, Medal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatusBar } from "@/components/StatusBar";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { UserGameState, UserQuestState, DailyQuest, Badge as BadgeType } from "@shared/schema";

const DEFAULT_USER_ID = "default-user";

interface DailyQuestsProps {
  gameState: UserGameState;
  onUpdateGameState: (updates: Partial<UserGameState>) => void;
  onExit: () => void;
}

const iconMap: Record<string, typeof Calendar> = {
  calendar: Calendar,
  book: Book,
  search: Search,
  "trending-up": TrendingUp,
  "graduation-cap": GraduationCap,
  flame: Flame,
  rocket: Rocket,
  compass: Compass,
  star: Star,
  zap: Zap,
  award: Award,
  trophy: Trophy,
  coins: Coins,
  medal: Medal,
  "chart-bar": TrendingUp,
};

const rarityColors: Record<string, string> = {
  common: "text-gray-400 border-gray-400/30 bg-gray-500/10",
  rare: "text-blue-400 border-blue-400/30 bg-blue-500/10",
  epic: "text-purple-400 border-purple-400/30 bg-purple-500/10",
  legendary: "text-yellow-400 border-yellow-400/30 bg-yellow-500/10",
};

const rarityGlow: Record<string, string> = {
  common: "",
  rare: "shadow-blue-500/20",
  epic: "shadow-purple-500/20",
  legendary: "shadow-yellow-500/30 shadow-lg",
};

export function DailyQuests({ gameState, onUpdateGameState, onExit }: DailyQuestsProps) {
  const { toast } = useToast();
  const hasTrackedLogin = useRef(false);

  const { data: dailyQuests = [] } = useQuery<DailyQuest[]>({
    queryKey: ["/api/daily-quests"],
  });

  const { data: allBadges = [] } = useQuery<BadgeType[]>({
    queryKey: ["/api/badges"],
  });

  const { data: questState } = useQuery<UserQuestState>({
    queryKey: ["/api/quest-state", DEFAULT_USER_ID],
  });

  const updateLoginProgressMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", `/api/quest-state/${DEFAULT_USER_ID}/progress`, {
        questType: "login",
        amount: 1,
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/quest-state", DEFAULT_USER_ID] });
    },
  });

  const claimRewardMutation = useMutation({
    mutationFn: async (questId: string) => {
      const res = await apiRequest("POST", `/api/quest-state/${DEFAULT_USER_ID}/claim/${questId}`, {});
      const data = await res.json();
      return { questId, ...data };
    },
    onSuccess: ({ questId, gameState: updatedGameState }) => {
      queryClient.invalidateQueries({ queryKey: ["/api/quest-state", DEFAULT_USER_ID] });
      queryClient.invalidateQueries({ queryKey: ["/api/game-state", DEFAULT_USER_ID] });
      
      const quest = dailyQuests.find(q => q.id === questId);
      const xpReward = quest?.xpReward || 0;
      const goldReward = quest?.goldReward || 0;
      
      if (updatedGameState) {
        onUpdateGameState({
          xp: updatedGameState.xp,
        });
      }
      
      toast({
        title: "보상 획득!",
        description: `XP +${xpReward}, 골드 +${goldReward}`,
      });
    },
    onError: () => {
      toast({
        title: "오류",
        description: "보상을 받는 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    },
  });

  const handleClaimReward = (questId: string) => {
    claimRewardMutation.mutate(questId);
  };

  const getQuestProgress = (questId: string) => {
    return questState?.dailyQuestsProgress.find(p => p.questId === questId);
  };

  const getQuestIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName] || Gift;
    return IconComponent;
  };

  useEffect(() => {
    if (!hasTrackedLogin.current) {
      hasTrackedLogin.current = true;
      updateLoginProgressMutation.mutate();
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <StatusBar gameState={gameState} />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={onExit}
            className="mb-4"
            data-testid="button-back-to-dashboard"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            대시보드로 돌아가기
          </Button>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
            <div>
              <motion.div 
                className="flex items-center gap-2 mb-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Gift className="w-5 h-5 text-yellow-400" />
                <span className="text-sm text-yellow-400 font-medium">Daily Quests</span>
              </motion.div>
              <h1 className="text-3xl md:text-4xl font-gaming font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                일일 퀘스트
              </h1>
              <p className="text-muted-foreground mt-2 text-sm md:text-base max-w-xl">
                매일 퀘스트를 완료하고 XP와 골드를 획득하세요!
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Card className="bg-card/50 backdrop-blur border-border px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                    <Coins className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">보유 골드</p>
                    <p className="text-lg font-mono font-bold text-yellow-400" data-testid="text-gold-amount">
                      {questState?.gold.toLocaleString() || 0}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-card/50 backdrop-blur border-border px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                    <Flame className="w-5 h-5 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">연속 출석</p>
                    <p className="text-lg font-mono font-bold text-orange-400" data-testid="text-login-streak">
                      {questState?.loginStreak || 0}일
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </motion.div>

        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3 mb-6"
          >
            <h2 className="text-xl md:text-2xl font-bold">오늘의 퀘스트</h2>
            <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300">
              {dailyQuests.length}개
            </Badge>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {dailyQuests.map((quest, index) => {
                const progress = getQuestProgress(quest.id);
                const QuestIcon = getQuestIcon(quest.icon);
                const progressPercent = progress 
                  ? Math.min((progress.current / quest.target) * 100, 100)
                  : 0;
                const isCompleted = progress?.completed || false;
                const isClaimed = !!progress?.claimedAt;

                return (
                  <motion.div
                    key={quest.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="relative"
                  >
                    <Card 
                      className={`
                        bg-card/30 backdrop-blur border-border p-5 h-full
                        ${isClaimed ? "opacity-60" : ""}
                        ${isCompleted && !isClaimed ? "border-yellow-500/50 ring-1 ring-yellow-500/20" : ""}
                      `}
                      data-testid={`card-quest-${quest.id}`}
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`
                          w-12 h-12 rounded-xl flex items-center justify-center
                          ${isCompleted ? "bg-green-500/20" : "bg-muted/50"}
                        `}>
                          {isClaimed ? (
                            <Check className="w-6 h-6 text-green-400" />
                          ) : (
                            <QuestIcon className={`w-6 h-6 ${isCompleted ? "text-green-400" : "text-muted-foreground"}`} />
                          )}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground" data-testid={`text-quest-title-${quest.id}`}>
                            {quest.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {quest.description}
                          </p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex items-center justify-between text-xs mb-2">
                          <span className="text-muted-foreground">진행도</span>
                          <span className="font-mono">
                            {progress?.current || 0} / {quest.target}
                          </span>
                        </div>
                        <Progress 
                          value={progressPercent} 
                          className="h-2"
                          data-testid={`progress-quest-${quest.id}`}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex items-center gap-1 text-purple-400">
                            <Sparkles className="w-3 h-3" />
                            +{quest.xpReward} XP
                          </span>
                          <span className="flex items-center gap-1 text-yellow-400">
                            <Coins className="w-3 h-3" />
                            +{quest.goldReward}
                          </span>
                        </div>

                        {isCompleted && !isClaimed && (
                          <Button
                            size="sm"
                            onClick={() => handleClaimReward(quest.id)}
                            disabled={claimRewardMutation.isPending}
                            className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                            data-testid={`button-claim-${quest.id}`}
                          >
                            <Gift className="w-4 h-4 mr-1" />
                            받기
                          </Button>
                        )}

                        {isClaimed && (
                          <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                            완료
                          </Badge>
                        )}

                        {!isCompleted && (
                          <Badge variant="outline" className="text-muted-foreground">
                            진행 중
                          </Badge>
                        )}
                      </div>

                      {quest.badgeReward && (
                        <div className="mt-4 pt-4 border-t border-border">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Award className="w-4 h-4 text-purple-400" />
                            <span>배지 보상: {allBadges.find(b => b.id === quest.badgeReward)?.name}</span>
                          </div>
                        </div>
                      )}
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </section>

        <section>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-3 mb-6"
          >
            <h2 className="text-xl md:text-2xl font-bold">배지 컬렉션</h2>
            <Badge variant="secondary" className="bg-purple-500/20 text-purple-300">
              {questState?.earnedBadges.length || 0} / {allBadges.length}
            </Badge>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {allBadges.map((badge, index) => {
              const earned = questState?.earnedBadges.find(b => b.id === badge.id);
              const BadgeIcon = getQuestIcon(badge.icon);

              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.05 }}
                >
                  <Card 
                    className={`
                      bg-card/30 backdrop-blur border p-4 text-center
                      ${earned ? rarityColors[badge.rarity] : "border-border opacity-40"}
                      ${earned ? rarityGlow[badge.rarity] : ""}
                    `}
                    data-testid={`card-badge-${badge.id}`}
                  >
                    <div className={`
                      w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center
                      ${earned 
                        ? badge.rarity === "legendary" 
                          ? "bg-gradient-to-br from-yellow-400/30 to-orange-500/30" 
                          : badge.rarity === "epic"
                            ? "bg-gradient-to-br from-purple-400/30 to-pink-500/30"
                            : badge.rarity === "rare"
                              ? "bg-gradient-to-br from-blue-400/30 to-cyan-500/30"
                              : "bg-muted/50"
                        : "bg-muted/30"
                      }
                    `}>
                      {earned ? (
                        <BadgeIcon className={`w-7 h-7 ${
                          badge.rarity === "legendary" ? "text-yellow-400" :
                          badge.rarity === "epic" ? "text-purple-400" :
                          badge.rarity === "rare" ? "text-blue-400" :
                          "text-gray-400"
                        }`} />
                      ) : (
                        <Lock className="w-6 h-6 text-muted-foreground/50" />
                      )}
                    </div>
                    <h3 className={`
                      font-semibold text-sm mb-1
                      ${earned ? "text-foreground" : "text-muted-foreground/50"}
                    `}>
                      {badge.name}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {badge.description}
                    </p>
                    <Badge 
                      variant="outline" 
                      className={`
                        mt-2 text-xs
                        ${earned ? rarityColors[badge.rarity] : "opacity-50"}
                      `}
                    >
                      {badge.rarity === "common" ? "일반" :
                       badge.rarity === "rare" ? "희귀" :
                       badge.rarity === "epic" ? "영웅" : "전설"}
                    </Badge>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
