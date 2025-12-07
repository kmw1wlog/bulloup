import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, DollarSign, LineChart, Percent, BarChart3, ChevronRight, Check, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatusBar } from "@/components/StatusBar";
import type { UserGameState, FinancialLesson } from "@shared/schema";

interface FinancialTrainingModeProps {
  gameState: UserGameState;
  onUpdateGameState: (updates: Partial<UserGameState>) => void;
  onExit: () => void;
}

type Phase = "category-select" | "lesson-select" | "learning" | "quiz" | "result";

const categoryIcons = {
  bonds: DollarSign,
  forex: LineChart,
  interest: Percent,
  etf: BarChart3,
  derivatives: LineChart,
};

const categoryNames = {
  bonds: "채권",
  forex: "외환",
  interest: "금리",
  etf: "ETF",
  derivatives: "파생상품",
};

export function FinancialTrainingMode({ gameState, onUpdateGameState, onExit }: FinancialTrainingModeProps) {
  const [phase, setPhase] = useState<Phase>("category-select");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<FinancialLesson | null>(null);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  const { data: lessons = [], isLoading } = useQuery<FinancialLesson[]>({
    queryKey: ["/api/financial-lessons"],
  });

  const categories = [...new Set(lessons.map(l => l.category))];
  const categoryLessons = lessons.filter(l => l.category === selectedCategory);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setPhase("lesson-select");
  };

  const handleLessonSelect = (lesson: FinancialLesson) => {
    setSelectedLesson(lesson);
    setPhase("learning");
  };

  const handleStartQuiz = () => {
    setCurrentQuizIndex(0);
    setCorrectAnswers(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setPhase("quiz");
  };

  const handleAnswerSelect = (answerId: string) => {
    if (showExplanation) return;
    setSelectedAnswer(answerId);
    setShowExplanation(true);
    
    const currentQuiz = selectedLesson?.quiz[currentQuizIndex];
    const isCorrect = currentQuiz?.options.find(o => o.id === answerId)?.isCorrect;
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }
  };

  const handleNextQuiz = () => {
    if (!selectedLesson) return;
    
    if (currentQuizIndex < selectedLesson.quiz.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      const baseXp = selectedLesson.xpReward;
      const bonusXp = correctAnswers * 10;
      onUpdateGameState({
        xp: gameState.xp + baseXp + bonusXp,
      });
      setPhase("result");
    }
  };

  const handleRestart = () => {
    setPhase("category-select");
    setSelectedCategory(null);
    setSelectedLesson(null);
    setCurrentQuizIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setCorrectAnswers(0);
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
            onClick={phase === "category-select" ? onExit : () => {
              if (phase === "lesson-select") setPhase("category-select");
              else if (phase === "learning") setPhase("lesson-select");
              else if (phase === "quiz" || phase === "result") setPhase("learning");
            }}
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl md:text-3xl font-gaming font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              재테크 훈련
            </h1>
            <p className="text-sm text-muted-foreground">다양한 금융 상품에 대해 학습하세요</p>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {phase === "category-select" && (
            <motion.div
              key="category-select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h2 className="text-xl font-semibold mb-6">학습 카테고리를 선택하세요</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {categories.map((category, index) => {
                  const Icon = categoryIcons[category as keyof typeof categoryIcons] || BookOpen;
                  const lessonCount = lessons.filter(l => l.category === category).length;
                  
                  return (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card
                        className="p-6 cursor-pointer hover-elevate active-elevate-2 text-center"
                        onClick={() => handleCategorySelect(category)}
                        data-testid={`card-category-${category}`}
                      >
                        <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="font-semibold text-lg mb-1">
                          {categoryNames[category as keyof typeof categoryNames]}
                        </h3>
                        <p className="text-sm text-muted-foreground">{lessonCount}개 강의</p>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {phase === "lesson-select" && (
            <motion.div
              key="lesson-select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h2 className="text-xl font-semibold mb-6">
                {categoryNames[selectedCategory as keyof typeof categoryNames]} 강의 목록
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {categoryLessons.map((lesson, index) => (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card
                      className="p-5 cursor-pointer hover-elevate active-elevate-2"
                      onClick={() => handleLessonSelect(lesson)}
                      data-testid={`card-lesson-${lesson.id}`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-purple-400" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{lesson.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge
                                variant="outline"
                                className={
                                  lesson.difficulty === "easy" ? "text-green-400 border-green-400/30" :
                                  lesson.difficulty === "medium" ? "text-yellow-400 border-yellow-400/30" :
                                  "text-red-400 border-red-400/30"
                                }
                              >
                                {lesson.difficulty === "easy" ? "쉬움" :
                                 lesson.difficulty === "medium" ? "보통" : "어려움"}
                              </Badge>
                              <Badge variant="secondary" className="bg-purple-500/20 text-purple-300">
                                +{lesson.xpReward} XP
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{lesson.description}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {phase === "learning" && selectedLesson && (
            <motion.div
              key="learning"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto space-y-6"
            >
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{selectedLesson.title}</h2>
                    <p className="text-sm text-muted-foreground">{selectedLesson.description}</p>
                  </div>
                </div>

                <div className="prose prose-invert max-w-none">
                  {selectedLesson.content.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="text-muted-foreground mb-4 whitespace-pre-line">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Card>

              <Card className="p-5">
                <h3 className="font-semibold mb-4">핵심 용어</h3>
                <div className="space-y-3">
                  {selectedLesson.keyTerms.map((term, idx) => (
                    <div key={idx} className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/30">
                      <p className="font-semibold text-purple-400 mb-1">{term.term}</p>
                      <p className="text-sm text-muted-foreground">{term.definition}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Button
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600"
                onClick={handleStartQuiz}
                data-testid="button-start-quiz"
              >
                퀴즈 시작하기
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          )}

          {phase === "quiz" && selectedLesson && selectedLesson.quiz.length > 0 && selectedLesson.quiz[currentQuizIndex] && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    문제 {currentQuizIndex + 1} / {selectedLesson.quiz.length}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    정답: {correctAnswers}개
                  </span>
                </div>
                <Progress value={((currentQuizIndex + 1) / selectedLesson.quiz.length) * 100} />
              </div>

              <Card className="p-6 mb-6">
                <p className="text-lg font-medium mb-6">{selectedLesson.quiz[currentQuizIndex].question}</p>

                <div className="space-y-3">
                  {selectedLesson.quiz[currentQuizIndex].options.map((option) => {
                    const isSelected = selectedAnswer === option.id;
                    const isCorrect = option.isCorrect;
                    let buttonClass = "w-full p-4 text-left justify-start h-auto";
                    
                    if (showExplanation) {
                      if (isCorrect) {
                        buttonClass += " bg-green-500/20 border-green-500/50 text-green-400";
                      } else if (isSelected && !isCorrect) {
                        buttonClass += " bg-red-500/20 border-red-500/50 text-red-400";
                      }
                    }

                    return (
                      <Button
                        key={option.id}
                        variant="outline"
                        className={buttonClass}
                        onClick={() => handleAnswerSelect(option.id)}
                        disabled={showExplanation}
                        data-testid={`button-answer-${option.id}`}
                      >
                        <div className="flex items-center gap-3">
                          {showExplanation && isCorrect && (
                            <Check className="w-5 h-5 text-green-400" />
                          )}
                          {showExplanation && isSelected && !isCorrect && (
                            <X className="w-5 h-5 text-red-400" />
                          )}
                          <span>{option.text}</span>
                        </div>
                      </Button>
                    );
                  })}
                </div>
              </Card>

              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <Card className="p-5 mb-6 bg-card/50">
                      <h4 className="font-semibold mb-2">해설</h4>
                      <p className="text-muted-foreground">
                        {selectedLesson.quiz[currentQuizIndex].explanation}
                      </p>
                    </Card>

                    <Button
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600"
                      onClick={handleNextQuiz}
                      data-testid="button-next"
                    >
                      {currentQuizIndex < selectedLesson.quiz.length - 1 ? "다음 문제" : "결과 보기"}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {phase === "result" && selectedLesson && (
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
                  className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center"
                >
                  <BookOpen className="w-12 h-12 text-white" />
                </motion.div>

                <h2 className="text-2xl font-gaming font-bold mb-2">학습 완료!</h2>
                <p className="text-muted-foreground mb-6">{selectedLesson.title} 강의를 완료했습니다.</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <Card className="p-4 bg-card/50">
                    <p className="text-sm text-muted-foreground">정답률</p>
                    <p className="text-2xl font-mono font-bold">
                      {Math.round((correctAnswers / selectedLesson.quiz.length) * 100)}%
                    </p>
                  </Card>
                  <Card className="p-4 bg-card/50">
                    <p className="text-sm text-muted-foreground">획득 XP</p>
                    <p className="text-2xl font-mono font-bold text-purple-400">
                      +{selectedLesson.xpReward + correctAnswers * 10}
                    </p>
                  </Card>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" onClick={handleRestart} className="flex-1" data-testid="button-restart">
                    다른 강의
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
