import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle } from "lucide-react";

interface FinancialTooltipProps {
  term: string;
  definition: string;
  children?: React.ReactNode;
}

export function FinancialTooltip({ term, definition, children }: FinancialTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <span className="relative inline-block">
      <span
        className="border-b border-dotted border-purple-400 cursor-help inline-flex items-center gap-1"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onTouchStart={() => setIsOpen(!isOpen)}
        data-testid={`tooltip-trigger-${term.toLowerCase().replace(/\s+/g, '-')}`}
      >
        {children || term}
        <HelpCircle className="w-3 h-3 text-purple-400" />
      </span>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 md:w-72"
            data-testid={`tooltip-content-${term.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="bg-card border border-purple-400/50 rounded-lg p-4 shadow-2xl shadow-purple-500/10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <HelpCircle className="w-3.5 h-3.5 text-purple-400" />
                </div>
                <h5 className="font-semibold text-foreground">{term}</h5>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {definition}
              </p>
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-4 h-4 bg-card border-r border-b border-purple-400/50 rotate-45" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}

interface FinancialTermsDisplayProps {
  terms: Array<{ term: string; definition: string }>;
}

export function FinancialTermsDisplay({ terms }: FinancialTermsDisplayProps) {
  if (!terms || terms.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card/30 backdrop-blur border border-purple-500/20 rounded-xl p-4"
      data-testid="financial-terms-panel"
    >
      <h4 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
        <HelpCircle className="w-4 h-4 text-purple-400" />
        알아두면 좋은 용어
      </h4>
      <div className="space-y-3">
        {terms.map((item, index) => (
          <motion.div
            key={item.term}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex gap-3"
          >
            <div className="w-1 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
            <div>
              <p className="font-medium text-foreground text-sm">{item.term}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.definition}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
