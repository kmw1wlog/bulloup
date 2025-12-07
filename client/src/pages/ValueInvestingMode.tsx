import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Building2, TrendingUp, TrendingDown, Minus, ChevronRight, Check, X, HelpCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatusBar } from "@/components/StatusBar";
import type { UserGameState, Company, ValueInvestingQuestion } from "@shared/schema";

interface ValueInvestingModeProps {
  gameState: UserGameState;
  onUpdateGameState: (updates: Partial<UserGameState>) => void;
  onExit: () => void;
}

type Phase = "company-select" | "analysis" | "quiz" | "result";

export function ValueInvestingMode({ gameState, onUpdateGameState, onExit }: ValueInvestingModeProps) {
  const [phase, setPhase] = useState<Phase>("company-select");
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);

  const { data: companies = [], isLoading: companiesLoading } = useQuery<Company[]>({
    queryKey: ["/api/companies"],
  });

  const { data: allQuestions = [], isLoading: questionsLoading } = useQuery<ValueInvestingQuestion[]>({
    queryKey: ["/api/value-investing-questions"],
  });

  const companyQuestions = allQuestions.filter(q => q.companyId === selectedCompany?.id);

  const formatNumber = (num: number): string => {
    if (num >= 1000000000000) return `${(num / 1000000000000).toFixed(1)}조`;
    if (num >= 100000000) return `${(num / 100000000).toFixed(1)}억`;
    if (num >= 10000) return `${(num / 10000).toFixed(1)}만`;
    return num.toLocaleString();
  };

  const handleCompanySelect = (company: Company) => {
    setSelectedCompany(company);
    setPhase("analysis");
  };

  const handleStartQuiz = () => {
    setCurrentQuestionIndex(0);
    setCorrectAnswers(0);
    setTotalQuestions(companyQuestions.length);
    setPhase("quiz");
  };

  const handleAnswerSelect = (answerId: string) => {
    if (showExplanation) return;
    setSelectedAnswer(answerId);
    setShowExplanation(true);
    
    const currentQuestion = companyQuestions[currentQuestionIndex];
    const isCorrect = currentQuestion.options.find(o => o.id === answerId)?.isCorrect;
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < companyQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      const xpEarned = correctAnswers * 15 + 10;
      onUpdateGameState({
        xp: gameState.xp + xpEarned,
      });
      setPhase("result");
    }
  };

  const handleRestart = () => {
    setPhase("company-select");
    setSelectedCompany(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setCorrectAnswers(0);
  };

  if (companiesLoading || questionsLoading) {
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
              가치투자 훈련
            </h1>
            <p className="text-sm text-muted-foreground">기업 분석과 펀더멘털 평가를 배워보세요</p>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {phase === "company-select" && (
            <motion.div
              key="company-select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h2 className="text-xl font-semibold mb-6">분석할 기업을 선택하세요</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {companies.map((company, index) => (
                  <motion.div
                    key={company.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card
                      className="p-5 cursor-pointer hover-elevate active-elevate-2"
                      onClick={() => handleCompanySelect(company)}
                      data-testid={`card-company-${company.id}`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{company.name}</h3>
                            <p className="text-sm text-muted-foreground">{company.ticker}</p>
                          </div>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            company.difficulty === "easy" ? "text-green-400 border-green-400/30" :
                            company.difficulty === "medium" ? "text-yellow-400 border-yellow-400/30" :
                            "text-red-400 border-red-400/30"
                          }
                        >
                          {company.difficulty === "easy" ? "쉬움" :
                           company.difficulty === "medium" ? "보통" : "어려움"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{company.industry}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">현재가</span>
                        <span className="font-mono font-semibold">{company.stockPrice.toLocaleString()}원</span>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {phase === "analysis" && selectedCompany && (
            <motion.div
              key="analysis"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <Card className="p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{selectedCompany.name}</h2>
                      <p className="text-muted-foreground">{selectedCompany.ticker} | {selectedCompany.industry}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">현재 주가</p>
                    <p className="text-3xl font-mono font-bold">{selectedCompany.stockPrice.toLocaleString()}원</p>
                  </div>
                </div>
                <p className="text-muted-foreground">{selectedCompany.description}</p>
              </Card>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">PER</p>
                  <p className="text-xl font-mono font-bold">{selectedCompany.financials.per}배</p>
                </Card>
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">PBR</p>
                  <p className="text-xl font-mono font-bold">{selectedCompany.financials.pbr}배</p>
                </Card>
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">ROE</p>
                  <p className="text-xl font-mono font-bold">{selectedCompany.financials.roe}%</p>
                </Card>
                <Card className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">배당수익률</p>
                  <p className="text-xl font-mono font-bold">{selectedCompany.financials.dividendYield}%</p>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-5">
                  <h3 className="font-semibold mb-4">재무 정보</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">매출액</span>
                      <span className="font-mono">{formatNumber(selectedCompany.financials.revenue)}원</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">순이익</span>
                      <span className="font-mono">{formatNumber(selectedCompany.financials.netIncome)}원</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">EPS</span>
                      <span className="font-mono">{selectedCompany.financials.eps.toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">부채비율</span>
                      <span className="font-mono">{selectedCompany.financials.debtRatio}%</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-5">
                  <h3 className="font-semibold mb-4">최근 뉴스</h3>
                  <div className="space-y-3">
                    {selectedCompany.news.map((news, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        {news.sentiment === "positive" ? (
                          <TrendingUp className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        ) : news.sentiment === "negative" ? (
                          <TrendingDown className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                        ) : (
                          <Minus className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        )}
                        <span className="text-sm">{news.title}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <Card className="p-5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/30">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-1">추정 내재가치</h3>
                    <p className="text-2xl font-mono font-bold text-purple-400">
                      {selectedCompany.intrinsicValue.toLocaleString()}원
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">현재가 대비</p>
                    <p className={`text-lg font-semibold ${
                      selectedCompany.intrinsicValue > selectedCompany.stockPrice ? "text-green-400" : "text-red-400"
                    }`}>
                      {selectedCompany.intrinsicValue > selectedCompany.stockPrice ? "+" : ""}
                      {(((selectedCompany.intrinsicValue - selectedCompany.stockPrice) / selectedCompany.stockPrice) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </Card>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setPhase("company-select")} data-testid="button-back">
                  다른 기업 선택
                </Button>
                <Button 
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600"
                  onClick={handleStartQuiz}
                  data-testid="button-start-quiz"
                >
                  퀴즈 시작하기
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          )}

          {phase === "quiz" && selectedCompany && companyQuestions.length > 0 && (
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
                    문제 {currentQuestionIndex + 1} / {companyQuestions.length}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    정답: {correctAnswers}개
                  </span>
                </div>
                <Progress value={((currentQuestionIndex + 1) / companyQuestions.length) * 100} />
              </div>

              <Card className="p-6 mb-6">
                <div className="flex items-start gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <HelpCircle className="w-5 h-5 text-purple-400" />
                  </div>
                  <p className="text-lg font-medium">{companyQuestions[currentQuestionIndex].question}</p>
                </div>

                <div className="space-y-3">
                  {companyQuestions[currentQuestionIndex].options.map((option) => {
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
                        {companyQuestions[currentQuestionIndex].options.find(o => o.id === selectedAnswer)?.explanation}
                      </p>
                      {companyQuestions[currentQuestionIndex].financialTerm && (
                        <div className="mt-4 p-3 bg-purple-500/10 rounded-lg border border-purple-500/30">
                          <p className="text-sm font-semibold text-purple-400 mb-1">
                            {companyQuestions[currentQuestionIndex].financialTerm?.term}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {companyQuestions[currentQuestionIndex].financialTerm?.definition}
                          </p>
                        </div>
                      )}
                    </Card>

                    <Button
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600"
                      onClick={handleNextQuestion}
                      data-testid="button-next"
                    >
                      {currentQuestionIndex < companyQuestions.length - 1 ? "다음 문제" : "결과 보기"}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {phase === "result" && (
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
                  <Check className="w-12 h-12 text-white" />
                </motion.div>

                <h2 className="text-2xl font-gaming font-bold mb-2">분석 완료!</h2>
                <p className="text-muted-foreground mb-6">{selectedCompany?.name} 분석을 완료했습니다.</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <Card className="p-4 bg-card/50">
                    <p className="text-sm text-muted-foreground">정답률</p>
                    <p className="text-2xl font-mono font-bold">
                      {Math.round((correctAnswers / totalQuestions) * 100)}%
                    </p>
                  </Card>
                  <Card className="p-4 bg-card/50">
                    <p className="text-sm text-muted-foreground">획득 XP</p>
                    <p className="text-2xl font-mono font-bold text-purple-400">
                      +{correctAnswers * 15 + 10}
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
