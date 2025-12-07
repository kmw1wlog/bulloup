import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type TextSize = "small" | "medium" | "large";

interface TextSizeContextType {
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
}

const TextSizeContext = createContext<TextSizeContextType | undefined>(undefined);

const TEXT_SIZE_KEY = "bulloup-text-size";

export function TextSizeProvider({ children }: { children: ReactNode }) {
  const [textSize, setTextSize] = useState<TextSize>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(TEXT_SIZE_KEY);
      if (saved === "small" || saved === "medium" || saved === "large") {
        return saved;
      }
    }
    return "medium";
  });

  useEffect(() => {
    localStorage.setItem(TEXT_SIZE_KEY, textSize);
    
    const root = document.documentElement;
    root.classList.remove("text-size-small", "text-size-medium", "text-size-large");
    root.classList.add(`text-size-${textSize}`);
  }, [textSize]);

  return (
    <TextSizeContext.Provider value={{ textSize, setTextSize }}>
      {children}
    </TextSizeContext.Provider>
  );
}

export function useTextSize() {
  const context = useContext(TextSizeContext);
  if (!context) {
    throw new Error("useTextSize must be used within a TextSizeProvider");
  }
  return context;
}
