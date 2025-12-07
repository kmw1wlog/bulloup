import { motion } from "framer-motion";
import { History, Search, CandlestickChart, GraduationCap, Lock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { GameMode } from "@shared/schema";

interface ModeCardProps {
  mode: GameMode;
  index: number;
  onSelect: (modeId: string) => void;
}

const iconMap = {
  history: History,
  search: Search,
  candlestick: CandlestickChart,
  graduation: GraduationCap,
};

export function ModeCard({ mode, index, onSelect }: ModeCardProps) {
  const Icon = iconMap[mode.icon as keyof typeof iconMap] || History;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={mode.isAvailable ? { 
        scale: 1.03, 
        y: -5,
        transition: { duration: 0.2 }
      } : undefined}
      className={`
        relative group
        bg-card/50 backdrop-blur-md 
        border border-border
        rounded-xl p-6 md:p-8
        ${mode.isAvailable 
          ? "cursor-pointer" 
          : "opacity-60 cursor-not-allowed"
        }
      `}
      onClick={() => mode.isAvailable && onSelect(mode.id)}
      data-testid={`card-mode-${mode.id}`}
    >
      {mode.isAvailable && (
        <motion.div
          className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100"
          transition={{ duration: 0.3 }}
        />
      )}

      {mode.comingSoon && (
        <Badge 
          variant="secondary" 
          className="absolute top-4 right-4 bg-muted/80"
        >
          Coming Soon
        </Badge>
      )}

      {!mode.isAvailable && !mode.comingSoon && (
        <div className="absolute top-4 right-4">
          <Lock className="w-5 h-5 text-muted-foreground" />
        </div>
      )}

      <div className="relative z-10">
        <motion.div
          className={`
            w-16 h-16 mb-6 rounded-xl
            flex items-center justify-center
            ${mode.isAvailable 
              ? "bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg shadow-purple-500/30" 
              : "bg-muted"
            }
          `}
          whileHover={mode.isAvailable ? { 
            rotate: [0, -5, 5, 0],
            transition: { duration: 0.4 }
          } : undefined}
        >
          <Icon className={`w-8 h-8 ${mode.isAvailable ? "text-white" : "text-muted-foreground"}`} />
        </motion.div>

        <h3 className="text-xl md:text-2xl font-gaming font-bold mb-1" data-testid={`text-mode-title-${mode.id}`}>
          {mode.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {mode.titleEn}
        </p>

        <p className="text-sm md:text-base text-muted-foreground mb-6 line-clamp-2">
          {mode.description}
        </p>

        {mode.isAvailable ? (
          <Button 
            className="w-full group/btn bg-gradient-to-r from-purple-600 to-pink-600"
            data-testid={`button-start-${mode.id}`}
          >
            <span>시작하기</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        ) : (
          <Button 
            variant="secondary" 
            className="w-full" 
            disabled
          >
            준비 중
          </Button>
        )}
      </div>
    </motion.div>
  );
}
