import type { Scenario, GameMode, ChartDataPoint, Company, ValueInvestingQuestion, TradingChallenge, FinancialLesson } from "./schema";

export const gameModes: GameMode[] = [
  {
    id: "history",
    title: "역사 모드",
    titleEn: "History Campaign",
    description: "과거의 실제 경제 사건 속으로 들어가 의사결정을 내리고 결과를 확인하는 스토리 모드",
    icon: "history",
    isAvailable: true,
  },
  {
    id: "value-investing",
    title: "가치투자",
    titleEn: "Value Investing",
    description: "기업의 재무제표와 펀더멘털을 분석하여 장기 투자하는 훈련",
    icon: "search",
    isAvailable: true,
  },
  {
    id: "trading",
    title: "단타투자",
    titleEn: "Trading",
    description: "차트 읽기와 기술적 분석을 통한 단기 수익 실현 게임",
    icon: "candlestick",
    isAvailable: true,
  },
  {
    id: "financial-training",
    title: "재테크 훈련",
    titleEn: "Financial Training",
    description: "주식 외 금융 상품(채권, 외환, 금리)에 대한 이해도 증진",
    icon: "graduation",
    isAvailable: true,
  },
];

export const companies: Company[] = [
  {
    id: "samsung-electronics",
    name: "삼성전자",
    ticker: "005930",
    industry: "반도체/전자",
    description: "세계 최대 메모리 반도체 제조사이자 스마트폰, 가전제품 등을 생산하는 대한민국 대표 기업",
    financials: {
      revenue: 302231000000000,
      netIncome: 39307000000000,
      eps: 5765,
      per: 12.5,
      pbr: 1.3,
      roe: 10.4,
      debtRatio: 26.8,
      dividendYield: 2.1,
    },
    stockPrice: 72000,
    intrinsicValue: 85000,
    news: [
      { title: "AI 반도체 수요 급증으로 HBM 생산 확대", sentiment: "positive" },
      { title: "중국 반도체 규제 강화에 따른 불확실성", sentiment: "negative" },
      { title: "파운드리 사업부 실적 개선 전망", sentiment: "positive" },
    ],
    difficulty: "easy",
  },
  {
    id: "naver",
    name: "네이버",
    ticker: "035420",
    industry: "인터넷/플랫폼",
    description: "대한민국 최대 검색 포털 및 다양한 인터넷 서비스를 제공하는 IT 기업",
    financials: {
      revenue: 9616600000000,
      netIncome: 1346700000000,
      eps: 8234,
      per: 28.5,
      pbr: 1.8,
      roe: 6.3,
      debtRatio: 45.2,
      dividendYield: 0.5,
    },
    stockPrice: 235000,
    intrinsicValue: 280000,
    news: [
      { title: "AI 검색 서비스 도입으로 사용자 경험 개선", sentiment: "positive" },
      { title: "커머스 부문 수익성 악화 우려", sentiment: "negative" },
      { title: "웹툰 글로벌 시장 점유율 1위 달성", sentiment: "positive" },
    ],
    difficulty: "medium",
  },
  {
    id: "hyundai-motor",
    name: "현대자동차",
    ticker: "005380",
    industry: "자동차",
    description: "대한민국 최대 자동차 제조사로 글로벌 시장에서 활발히 활동",
    financials: {
      revenue: 162664000000000,
      netIncome: 12285000000000,
      eps: 41023,
      per: 5.2,
      pbr: 0.6,
      roe: 11.5,
      debtRatio: 182.3,
      dividendYield: 4.2,
    },
    stockPrice: 213000,
    intrinsicValue: 320000,
    news: [
      { title: "전기차 판매 호조로 글로벌 점유율 상승", sentiment: "positive" },
      { title: "원자재 가격 상승으로 마진 압박", sentiment: "negative" },
      { title: "자율주행 기술 투자 확대 발표", sentiment: "neutral" },
    ],
    difficulty: "medium",
  },
  {
    id: "kakao",
    name: "카카오",
    ticker: "035720",
    industry: "인터넷/플랫폼",
    description: "카카오톡을 기반으로 다양한 모바일 서비스를 제공하는 IT 기업",
    financials: {
      revenue: 7927900000000,
      netIncome: 385200000000,
      eps: 866,
      per: 52.8,
      pbr: 1.4,
      roe: 2.7,
      debtRatio: 62.5,
      dividendYield: 0.0,
    },
    stockPrice: 45700,
    intrinsicValue: 38000,
    news: [
      { title: "SM엔터 인수로 엔터테인먼트 사업 강화", sentiment: "neutral" },
      { title: "플랫폼 규제 강화로 수익 모델 위기", sentiment: "negative" },
      { title: "AI 챗봇 서비스 출시 예정", sentiment: "positive" },
    ],
    difficulty: "hard",
  },
  {
    id: "lg-chem",
    name: "LG화학",
    ticker: "051910",
    industry: "화학/배터리",
    description: "화학 및 첨단소재를 생산하는 글로벌 화학기업으로 배터리 사업도 영위",
    financials: {
      revenue: 55432000000000,
      netIncome: 1845000000000,
      eps: 26123,
      per: 15.8,
      pbr: 1.1,
      roe: 7.0,
      debtRatio: 88.5,
      dividendYield: 1.8,
    },
    stockPrice: 413000,
    intrinsicValue: 480000,
    news: [
      { title: "북미 배터리 공장 증설로 성장 기대", sentiment: "positive" },
      { title: "석유화학 부문 적자 지속", sentiment: "negative" },
      { title: "친환경 소재 사업 확대 계획 발표", sentiment: "positive" },
    ],
    difficulty: "hard",
  },
];

export const valueInvestingQuestions: ValueInvestingQuestion[] = [
  {
    id: "q1-per",
    companyId: "samsung-electronics",
    question: "삼성전자의 PER이 12.5배입니다. 이 지표가 의미하는 것은 무엇일까요?",
    options: [
      { id: "a", text: "현재 주가로 투자하면 12.5년 후 원금 회수 가능", isCorrect: true, explanation: "PER(주가수익비율)은 주가를 주당순이익(EPS)으로 나눈 값으로, 투자금을 회수하는 데 걸리는 예상 기간을 의미합니다." },
      { id: "b", text: "회사 자산의 12.5%가 현금", isCorrect: false, explanation: "이는 현금비율에 대한 설명입니다. PER은 수익성 지표입니다." },
      { id: "c", text: "매출이 작년 대비 12.5% 증가", isCorrect: false, explanation: "이는 매출 성장률에 대한 설명입니다. PER은 주가와 이익의 비율입니다." },
    ],
    financialTerm: { term: "PER (주가수익비율)", definition: "주가를 주당순이익(EPS)으로 나눈 값. 낮을수록 저평가되었다고 볼 수 있으나, 업종별 평균과 비교해야 합니다." },
  },
  {
    id: "q2-pbr",
    companyId: "hyundai-motor",
    question: "현대자동차의 PBR이 0.6배입니다. 이것은 어떤 상황을 나타낼까요?",
    options: [
      { id: "a", text: "주가가 회사 순자산 가치보다 낮게 거래되고 있다", isCorrect: true, explanation: "PBR이 1 미만이면 주가가 장부상 순자산 가치보다 낮다는 의미로, 저평가 가능성을 시사합니다." },
      { id: "b", text: "회사의 부채가 자산보다 많다", isCorrect: false, explanation: "이는 부채비율에 대한 설명입니다. PBR은 주가와 순자산의 비율입니다." },
      { id: "c", text: "주가가 급등할 것이다", isCorrect: false, explanation: "PBR만으로 주가 상승을 예측할 수는 없습니다. 다른 지표와 함께 분석해야 합니다." },
    ],
    financialTerm: { term: "PBR (주가순자산비율)", definition: "주가를 주당순자산(BPS)으로 나눈 값. 1 미만이면 청산가치보다 낮게 거래되는 것으로 저평가 가능성이 있습니다." },
  },
  {
    id: "q3-roe",
    companyId: "samsung-electronics",
    question: "삼성전자의 ROE가 10.4%입니다. 이 지표를 어떻게 해석해야 할까요?",
    options: [
      { id: "a", text: "자기자본 100원당 10.4원의 순이익을 창출한다", isCorrect: true, explanation: "ROE는 자기자본이익률로, 주주가 투자한 자본 대비 얼마나 효율적으로 이익을 내는지를 보여줍니다." },
      { id: "b", text: "주가가 10.4% 상승할 것이다", isCorrect: false, explanation: "ROE는 수익성 지표이지 주가 예측 지표가 아닙니다." },
      { id: "c", text: "배당금을 10.4% 지급한다", isCorrect: false, explanation: "이는 배당수익률에 대한 설명입니다. ROE는 자본 효율성 지표입니다." },
    ],
    financialTerm: { term: "ROE (자기자본이익률)", definition: "순이익을 자기자본으로 나눈 값. 주주 자본을 얼마나 효율적으로 활용하는지를 나타내며, 보통 10% 이상이면 양호합니다." },
  },
  {
    id: "q4-debt",
    companyId: "hyundai-motor",
    question: "현대자동차의 부채비율이 182.3%입니다. 이를 어떻게 평가해야 할까요?",
    options: [
      { id: "a", text: "업종 특성상 높은 부채비율이 일반적이므로 동종업계와 비교 필요", isCorrect: true, explanation: "자동차 업종은 대규모 설비투자가 필요해 부채비율이 높은 편입니다. 동종업계 평균과 비교해야 적절한 평가가 가능합니다." },
      { id: "b", text: "부채가 너무 많아 당장 파산 위험이 있다", isCorrect: false, explanation: "부채비율만으로 파산 위험을 판단할 수 없습니다. 현금흐름과 이자보상배율 등도 함께 봐야 합니다." },
      { id: "c", text: "무조건 투자를 피해야 한다", isCorrect: false, explanation: "부채비율이 높다고 무조건 나쁜 것은 아닙니다. 레버리지를 활용해 높은 수익을 낼 수도 있습니다." },
    ],
    financialTerm: { term: "부채비율", definition: "부채를 자기자본으로 나눈 값(%). 100% 미만이면 자기자본이 부채보다 많은 것이며, 업종별로 적정 수준이 다릅니다." },
  },
  {
    id: "q5-dividend",
    companyId: "hyundai-motor",
    question: "현대자동차의 배당수익률이 4.2%입니다. 배당투자 관점에서 어떻게 볼 수 있을까요?",
    options: [
      { id: "a", text: "은행 예금금리보다 높아 배당 매력이 있다", isCorrect: true, explanation: "4.2%의 배당수익률은 현재 예금금리 대비 높은 수준으로, 안정적인 현금흐름을 원하는 투자자에게 매력적입니다." },
      { id: "b", text: "배당금이 너무 적어 투자 가치가 없다", isCorrect: false, explanation: "4.2%는 국내 상장사 평균보다 높은 배당수익률입니다." },
      { id: "c", text: "배당금이 매년 증가한다는 것을 의미한다", isCorrect: false, explanation: "배당수익률은 현재 시점의 지표이며, 미래 배당 증가를 보장하지 않습니다." },
    ],
    financialTerm: { term: "배당수익률", definition: "연간 배당금을 현재 주가로 나눈 값(%). 높을수록 투자 대비 현금 수익이 높지만, 지속가능성도 확인해야 합니다." },
  },
  {
    id: "q6-valuation",
    companyId: "samsung-electronics",
    question: "삼성전자 주가가 72,000원인데 내재가치가 85,000원으로 추정됩니다. 어떤 투자 판단이 적절할까요?",
    options: [
      { id: "a", text: "약 18% 저평가되어 있으므로 매수 고려", isCorrect: true, explanation: "내재가치 대비 현재 주가가 낮으면 저평가 상태로, 가치투자 관점에서 매수 기회가 될 수 있습니다." },
      { id: "b", text: "내재가치가 높으니 주가가 곧 폭등할 것이다", isCorrect: false, explanation: "내재가치와 시장가격의 괴리가 해소되는 데는 시간이 걸리며, 단기 급등을 보장하지 않습니다." },
      { id: "c", text: "무조건 모든 자금을 투자해야 한다", isCorrect: false, explanation: "분산투자 원칙에 따라 한 종목에 집중 투자하는 것은 위험합니다." },
    ],
    financialTerm: { term: "내재가치", definition: "기업의 실제 가치를 다양한 방법(DCF, 상대가치평가 등)으로 추정한 값. 시장가격과 비교해 저평가/고평가를 판단합니다." },
  },
  {
    id: "q7-eps",
    companyId: "naver",
    question: "네이버의 EPS가 8,234원입니다. 이 지표를 활용하는 방법으로 옳은 것은?",
    options: [
      { id: "a", text: "주가를 EPS로 나눠 PER을 계산하여 적정 주가 판단에 활용", isCorrect: true, explanation: "EPS는 PER 계산의 기본이 되며, 동종업계 평균 PER을 곱해 적정 주가를 추정할 수 있습니다." },
      { id: "b", text: "EPS가 높으면 무조건 좋은 투자 대상이다", isCorrect: false, explanation: "EPS 절대값보다 성장률과 지속가능성이 더 중요합니다. 주가와의 비율(PER)도 봐야 합니다." },
      { id: "c", text: "EPS만큼 배당금을 받을 수 있다", isCorrect: false, explanation: "EPS 전액이 배당되는 것은 아닙니다. 배당성향에 따라 일부만 배당됩니다." },
    ],
    financialTerm: { term: "EPS (주당순이익)", definition: "순이익을 발행주식수로 나눈 값. 주당 벌어들이는 이익을 나타내며, 기업 수익성의 핵심 지표입니다." },
  },
  {
    id: "q8-news-analysis",
    companyId: "kakao",
    question: "카카오의 PER이 52.8배로 매우 높습니다. 투자 판단 시 고려해야 할 점은?",
    options: [
      { id: "a", text: "성장주는 PER이 높을 수 있으므로 매출/이익 성장률과 함께 판단", isCorrect: true, explanation: "IT/플랫폼 기업은 성장 기대감으로 PER이 높게 형성됩니다. PEG(PER/성장률) 등 추가 지표로 적정성을 판단해야 합니다." },
      { id: "b", text: "PER이 높으니 반드시 고평가된 것이다", isCorrect: false, explanation: "성장주는 미래 이익 성장을 반영해 PER이 높게 형성될 수 있습니다. 성장률도 함께 봐야 합니다." },
      { id: "c", text: "저PER 주식만이 좋은 투자 대상이다", isCorrect: false, explanation: "저PER 주식이 항상 좋은 것은 아닙니다. 성장 가능성이 낮거나 사양산업일 수 있습니다." },
    ],
    financialTerm: { term: "PEG (Price/Earnings to Growth)", definition: "PER을 이익성장률로 나눈 값. 1 이하면 성장 대비 저평가, 1 이상이면 고평가로 판단합니다." },
  },
];

export const tradingChallenges: TradingChallenge[] = [
  {
    id: "trend-following",
    title: "추세 추종 전략",
    description: "이동평균선을 활용한 기본적인 추세 추종 매매를 연습합니다. 골든크로스와 데드크로스를 파악해보세요.",
    difficulty: "easy",
    duration: "10분",
    initialCapital: 10000000,
    targetProfit: 500000,
    candles: [
      { time: "09:00", open: 50000, high: 50500, low: 49800, close: 50200, volume: 1000 },
      { time: "09:30", open: 50200, high: 50800, low: 50100, close: 50700, volume: 1200 },
      { time: "10:00", open: 50700, high: 51200, low: 50600, close: 51100, volume: 1500 },
      { time: "10:30", open: 51100, high: 51800, low: 51000, close: 51600, volume: 1800 },
      { time: "11:00", open: 51600, high: 52300, low: 51500, close: 52200, volume: 2000 },
      { time: "11:30", open: 52200, high: 52500, low: 51800, close: 52000, volume: 1600 },
      { time: "13:00", open: 52000, high: 52400, low: 51700, close: 52300, volume: 1400 },
      { time: "13:30", open: 52300, high: 53000, low: 52200, close: 52800, volume: 2200 },
      { time: "14:00", open: 52800, high: 53200, low: 52500, close: 52600, volume: 1800 },
      { time: "14:30", open: 52600, high: 52900, low: 52000, close: 52100, volume: 1500 },
      { time: "15:00", open: 52100, high: 52400, low: 51800, close: 52000, volume: 1200 },
    ],
    signals: [
      { time: "10:00", type: "buy", price: 51100, explanation: "5일 이동평균선이 20일선을 상향 돌파 (골든크로스)" },
      { time: "13:30", type: "sell", price: 52800, explanation: "상승 추세가 둔화되고 거래량이 급증 후 감소" },
    ],
  },
  {
    id: "support-resistance",
    title: "지지/저항선 매매",
    description: "주요 가격대의 지지선과 저항선을 파악하고, 이를 활용한 매매 타이밍을 연습합니다.",
    difficulty: "medium",
    duration: "15분",
    initialCapital: 10000000,
    targetProfit: 700000,
    candles: [
      { time: "09:00", open: 100000, high: 101500, low: 99500, close: 100800, volume: 5000 },
      { time: "09:30", open: 100800, high: 102000, low: 100500, close: 101800, volume: 6000 },
      { time: "10:00", open: 101800, high: 103000, low: 101500, close: 102500, volume: 7500 },
      { time: "10:30", open: 102500, high: 103500, low: 102200, close: 103000, volume: 8000 },
      { time: "11:00", open: 103000, high: 103200, low: 101000, close: 101500, volume: 9000 },
      { time: "11:30", open: 101500, high: 102000, low: 100000, close: 100500, volume: 7000 },
      { time: "13:00", open: 100500, high: 101000, low: 99500, close: 100000, volume: 6500 },
      { time: "13:30", open: 100000, high: 100500, low: 99000, close: 99500, volume: 8500 },
      { time: "14:00", open: 99500, high: 101500, low: 99200, close: 101000, volume: 9500 },
      { time: "14:30", open: 101000, high: 102500, low: 100800, close: 102200, volume: 7000 },
      { time: "15:00", open: 102200, high: 103000, low: 101800, close: 102800, volume: 6000 },
    ],
    signals: [
      { time: "13:30", type: "buy", price: 99500, explanation: "100,000원 지지선 근처에서 반등 신호 포착" },
      { time: "15:00", type: "sell", price: 102800, explanation: "103,000원 저항선 접근으로 차익실현" },
    ],
  },
  {
    id: "rsi-oversold",
    title: "RSI 과매도 반등",
    description: "RSI 지표를 활용해 과매도 구간에서의 반등 매매를 연습합니다.",
    difficulty: "medium",
    duration: "15분",
    initialCapital: 10000000,
    targetProfit: 800000,
    candles: [
      { time: "09:00", open: 80000, high: 80500, low: 78000, close: 78500, volume: 10000 },
      { time: "09:30", open: 78500, high: 79000, low: 77000, close: 77500, volume: 12000 },
      { time: "10:00", open: 77500, high: 78000, low: 75500, close: 76000, volume: 15000 },
      { time: "10:30", open: 76000, high: 76500, low: 74000, close: 74500, volume: 18000 },
      { time: "11:00", open: 74500, high: 75000, low: 73000, close: 73500, volume: 20000 },
      { time: "11:30", open: 73500, high: 76000, low: 73000, close: 75500, volume: 22000 },
      { time: "13:00", open: 75500, high: 78000, low: 75000, close: 77500, volume: 18000 },
      { time: "13:30", open: 77500, high: 80000, low: 77000, close: 79500, volume: 16000 },
      { time: "14:00", open: 79500, high: 81000, low: 79000, close: 80500, volume: 14000 },
      { time: "14:30", open: 80500, high: 82000, low: 80000, close: 81500, volume: 12000 },
      { time: "15:00", open: 81500, high: 82500, low: 81000, close: 82000, volume: 10000 },
    ],
    signals: [
      { time: "11:00", type: "buy", price: 73500, explanation: "RSI 30 이하 과매도 구간 진입, 거래량 급증으로 바닥 신호" },
      { time: "14:30", type: "sell", price: 81500, explanation: "RSI 70 근접 과매수 구간, 반등 폭 약 11% 달성" },
    ],
  },
  {
    id: "breakout-trading",
    title: "돌파 매매",
    description: "박스권을 돌파하는 순간을 포착하여 추세 초입에 진입하는 전략을 연습합니다.",
    difficulty: "hard",
    duration: "20분",
    initialCapital: 10000000,
    targetProfit: 1000000,
    candles: [
      { time: "09:00", open: 45000, high: 46000, low: 44500, close: 45500, volume: 3000 },
      { time: "09:30", open: 45500, high: 46500, low: 45000, close: 46000, volume: 3500 },
      { time: "10:00", open: 46000, high: 46800, low: 45500, close: 45800, volume: 3200 },
      { time: "10:30", open: 45800, high: 46500, low: 45200, close: 46200, volume: 3800 },
      { time: "11:00", open: 46200, high: 47000, low: 46000, close: 46800, volume: 4500 },
      { time: "11:30", open: 46800, high: 48500, low: 46500, close: 48000, volume: 8000 },
      { time: "13:00", open: 48000, high: 49500, low: 47800, close: 49200, volume: 10000 },
      { time: "13:30", open: 49200, high: 50500, low: 49000, close: 50000, volume: 12000 },
      { time: "14:00", open: 50000, high: 51000, low: 49500, close: 50500, volume: 9000 },
      { time: "14:30", open: 50500, high: 51500, low: 50000, close: 51000, volume: 7000 },
      { time: "15:00", open: 51000, high: 51800, low: 50500, close: 51500, volume: 6000 },
    ],
    signals: [
      { time: "11:30", type: "buy", price: 48000, explanation: "47,000원 저항선 돌파 + 거래량 2배 이상 급증 (돌파 확인)" },
      { time: "14:30", type: "sell", price: 51000, explanation: "상승 모멘텀 둔화, 목표가 도달로 부분 익절" },
    ],
  },
];

export const financialLessons: FinancialLesson[] = [
  {
    id: "bonds-basics",
    title: "채권의 기초",
    category: "bonds",
    description: "채권이 무엇인지, 어떻게 수익을 얻는지 기본 개념을 학습합니다.",
    content: `채권은 정부나 기업이 자금을 조달하기 위해 발행하는 일종의 "빚문서"입니다. 
    
투자자가 채권을 사면 발행자에게 돈을 빌려주는 것이고, 발행자는 정해진 기간 동안 이자를 지급하고 만기에 원금을 돌려줍니다.

채권 투자의 주요 수익원:
1. 이자 수익(쿠폰): 정기적으로 받는 이자
2. 자본 차익: 채권 가격이 오르면 매도 시 이익

채권 가격과 금리의 관계:
- 금리가 오르면 채권 가격은 하락
- 금리가 내리면 채권 가격은 상승

이는 새로 발행되는 채권이 더 높은(낮은) 이자를 제공하면, 기존 채권의 매력이 떨어지기(높아지기) 때문입니다.`,
    keyTerms: [
      { term: "쿠폰금리", definition: "채권의 액면가 대비 연간 지급되는 이자율. 예: 1억원 채권, 쿠폰금리 3%면 연 300만원 이자" },
      { term: "만기수익률(YTM)", definition: "채권을 현재 가격에 사서 만기까지 보유할 때 얻는 연평균 수익률" },
      { term: "신용등급", definition: "발행자의 원리금 상환 능력을 평가한 등급. AAA(최고)~D(부도) 등급이 있음" },
    ],
    quiz: [
      {
        id: "q1",
        question: "중앙은행이 기준금리를 인상하면 기존 채권 가격은 어떻게 될까요?",
        options: [
          { id: "a", text: "하락한다", isCorrect: true },
          { id: "b", text: "상승한다", isCorrect: false },
          { id: "c", text: "변동 없다", isCorrect: false },
        ],
        explanation: "금리가 오르면 새 채권의 이자율이 높아져 기존 채권의 매력이 떨어지므로 가격이 하락합니다.",
      },
      {
        id: "q2",
        question: "채권의 신용등급이 높을수록 어떤 특징이 있을까요?",
        options: [
          { id: "a", text: "이자율이 낮고 안전하다", isCorrect: true },
          { id: "b", text: "이자율이 높고 위험하다", isCorrect: false },
          { id: "c", text: "신용등급과 이자율은 관련 없다", isCorrect: false },
        ],
        explanation: "신용등급이 높으면 부도 위험이 낮아 안전하지만, 그만큼 이자율도 낮게 책정됩니다.",
      },
    ],
    difficulty: "easy",
    xpReward: 50,
  },
  {
    id: "forex-basics",
    title: "환율의 이해",
    category: "forex",
    description: "환율이 결정되는 원리와 환율 변동이 투자에 미치는 영향을 학습합니다.",
    content: `환율은 두 나라 통화 간의 교환 비율입니다. 예를 들어 원/달러 환율 1,300원은 1달러를 사려면 1,300원이 필요하다는 의미입니다.

환율에 영향을 미치는 요인:
1. 금리 차이: 금리가 높은 나라의 통화가 강세
2. 물가 상승률: 인플레이션이 높으면 통화 가치 하락
3. 경상수지: 수출이 많으면 외화 유입으로 자국 통화 강세
4. 정치/경제 안정성: 불안정하면 통화 약세

환율 변동이 투자에 미치는 영향:
- 원화 약세(환율 상승) 시: 해외자산 가치 상승, 수출기업 유리
- 원화 강세(환율 하락) 시: 해외자산 가치 하락, 수입기업 유리

해외 투자 시 환율 변동에 따른 손익도 고려해야 합니다.`,
    keyTerms: [
      { term: "원화 강세/약세", definition: "강세는 원화 가치 상승(환율 하락), 약세는 원화 가치 하락(환율 상승)" },
      { term: "환헤지", definition: "환율 변동 위험을 줄이기 위한 전략. 선물환 등을 이용해 환율을 고정" },
      { term: "경상수지", definition: "수출입 등 대외거래의 결과. 흑자면 외화 유입, 적자면 외화 유출" },
    ],
    quiz: [
      {
        id: "q1",
        question: "원/달러 환율이 1,300원에서 1,400원으로 상승했습니다. 이는 어떤 상황일까요?",
        options: [
          { id: "a", text: "원화 가치가 하락(약세)했다", isCorrect: true },
          { id: "b", text: "원화 가치가 상승(강세)했다", isCorrect: false },
          { id: "c", text: "달러 가치가 하락했다", isCorrect: false },
        ],
        explanation: "환율 상승은 같은 1달러를 사는 데 더 많은 원화가 필요하다는 의미로, 원화 가치 하락(약세)입니다.",
      },
      {
        id: "q2",
        question: "미국 주식에 투자 중인데 원/달러 환율이 크게 상승했습니다. 원화 기준 수익에 어떤 영향이 있을까요?",
        options: [
          { id: "a", text: "환차익으로 수익 증가", isCorrect: true },
          { id: "b", text: "환손실로 수익 감소", isCorrect: false },
          { id: "c", text: "영향 없음", isCorrect: false },
        ],
        explanation: "환율 상승 시 보유한 달러 자산의 원화 환산 가치가 높아져 환차익이 발생합니다.",
      },
    ],
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "interest-rate",
    title: "금리와 투자",
    category: "interest",
    description: "기준금리가 경제와 자산 가격에 미치는 영향을 이해합니다.",
    content: `금리는 돈의 가격입니다. 중앙은행이 결정하는 기준금리는 경제 전반에 큰 영향을 미칩니다.

금리 인상의 효과:
- 예금/적금 수익 증가
- 대출 이자 부담 증가
- 기업 투자 감소 → 경기 둔화
- 주식시장 약세 경향
- 채권 가격 하락
- 부동산 가격 하락 압력

금리 인하의 효과:
- 예금/적금 수익 감소
- 대출 이자 부담 감소
- 기업 투자 증가 → 경기 활성화
- 주식시장 강세 경향
- 채권 가격 상승
- 부동산 가격 상승 가능

금리 변화를 예측하고 자산 배분을 조정하는 것이 중요합니다.`,
    keyTerms: [
      { term: "기준금리", definition: "중앙은행이 금융기관에 대출할 때 적용하는 금리. 시중 금리의 기준이 됨" },
      { term: "인플레이션", definition: "물가가 지속적으로 상승하는 현상. 금리 인상의 주요 원인" },
      { term: "역금리", definition: "금리가 너무 낮아 실질금리가 마이너스가 되는 상황" },
    ],
    quiz: [
      {
        id: "q1",
        question: "중앙은행이 기준금리를 인상하면 일반적으로 주식시장에 어떤 영향이 있을까요?",
        options: [
          { id: "a", text: "단기적으로 약세 가능성 높음", isCorrect: true },
          { id: "b", text: "항상 강세", isCorrect: false },
          { id: "c", text: "영향 없음", isCorrect: false },
        ],
        explanation: "금리 인상은 기업의 자금조달 비용 증가와 채권 등 대안 투자 매력 증가로 주식시장에 부담이 됩니다.",
      },
      {
        id: "q2",
        question: "인플레이션이 심해지면 중앙은행은 어떤 조치를 취할까요?",
        options: [
          { id: "a", text: "기준금리 인상", isCorrect: true },
          { id: "b", text: "기준금리 인하", isCorrect: false },
          { id: "c", text: "아무 조치도 하지 않음", isCorrect: false },
        ],
        explanation: "인플레이션 억제를 위해 금리를 인상하여 시중 유동성을 줄이고 경기를 냉각시킵니다.",
      },
    ],
    difficulty: "medium",
    xpReward: 60,
  },
  {
    id: "etf-basics",
    title: "ETF 투자 기초",
    category: "etf",
    description: "ETF의 개념과 장점, 투자 방법을 학습합니다.",
    content: `ETF(Exchange Traded Fund, 상장지수펀드)는 주식처럼 거래소에서 매매할 수 있는 펀드입니다.

ETF의 장점:
1. 분산투자: 한 번의 매수로 여러 종목에 투자
2. 저렴한 비용: 일반 펀드보다 운용보수가 낮음
3. 투명성: 구성종목이 매일 공개됨
4. 유동성: 주식처럼 실시간 매매 가능

주요 ETF 유형:
- 지수 추종 ETF: KOSPI200, S&P500 등 지수 추종
- 섹터 ETF: 반도체, 2차전지, 바이오 등 특정 업종
- 채권 ETF: 국채, 회사채 등에 투자
- 원자재 ETF: 금, 은, 원유 등에 투자
- 레버리지/인버스 ETF: 지수 2배 또는 반대 방향 수익

초보자는 시장 전체에 투자하는 지수 ETF부터 시작하는 것이 좋습니다.`,
    keyTerms: [
      { term: "추적오차", definition: "ETF 수익률과 기초지수 수익률의 차이. 낮을수록 지수를 잘 추종함" },
      { term: "순자산가치(NAV)", definition: "ETF 보유 자산의 실제 가치. 시장 가격과 차이가 날 수 있음" },
      { term: "레버리지 ETF", definition: "기초지수 수익률의 2배 또는 3배 수익을 추구. 손실도 배가됨" },
    ],
    quiz: [
      {
        id: "q1",
        question: "ETF의 가장 큰 장점으로 올바른 것은?",
        options: [
          { id: "a", text: "소액으로도 분산투자가 가능하다", isCorrect: true },
          { id: "b", text: "무조건 높은 수익을 보장한다", isCorrect: false },
          { id: "c", text: "손실이 발생하지 않는다", isCorrect: false },
        ],
        explanation: "ETF는 여러 종목을 담고 있어 한 종목에 투자하는 것보다 분산효과를 누릴 수 있습니다.",
      },
      {
        id: "q2",
        question: "레버리지 ETF에 대한 설명으로 옳은 것은?",
        options: [
          { id: "a", text: "수익과 손실이 모두 증폭된다", isCorrect: true },
          { id: "b", text: "수익만 증폭된다", isCorrect: false },
          { id: "c", text: "장기 투자에 적합하다", isCorrect: false },
        ],
        explanation: "레버리지 ETF는 수익률 배율만큼 손실도 배가되며, 일별 정산 구조로 장기 보유 시 복리효과로 예상과 다른 결과가 나올 수 있습니다.",
      },
    ],
    difficulty: "easy",
    xpReward: 50,
  },
  {
    id: "derivatives-basics",
    title: "파생상품의 이해",
    category: "derivatives",
    description: "선물과 옵션의 기본 개념과 활용 방법을 학습합니다.",
    content: `파생상품은 주식, 채권, 통화 등 기초자산의 가격 변동에 따라 가치가 결정되는 금융상품입니다.

선물(Futures):
- 미래 특정 시점에 정해진 가격으로 자산을 사거나 팔기로 하는 계약
- 가격 하락 위험 헤지 또는 가격 상승 기대 투자에 활용
- 증거금만으로 거래하므로 레버리지 효과 있음

옵션(Options):
- 살 권리(콜옵션) 또는 팔 권리(풋옵션)를 사고파는 것
- 콜옵션 매수: 가격 상승 시 이익, 하락해도 프리미엄만 손실
- 풋옵션 매수: 가격 하락 시 이익, 상승해도 프리미엄만 손실

주의사항:
- 레버리지로 인해 큰 손실 가능
- 만기일이 있어 시간가치 소멸
- 초보자에게는 권장하지 않음`,
    keyTerms: [
      { term: "증거금", definition: "선물 거래 시 담보로 납부하는 금액. 계약 금액의 일부만 내고 거래 가능" },
      { term: "콜옵션", definition: "특정 가격에 살 수 있는 권리. 가격 상승을 예상할 때 매수" },
      { term: "풋옵션", definition: "특정 가격에 팔 수 있는 권리. 가격 하락을 예상할 때 매수" },
    ],
    quiz: [
      {
        id: "q1",
        question: "주가 하락이 예상될 때 이익을 얻을 수 있는 파생상품 전략은?",
        options: [
          { id: "a", text: "풋옵션 매수 또는 선물 매도", isCorrect: true },
          { id: "b", text: "콜옵션 매수", isCorrect: false },
          { id: "c", text: "선물 매수", isCorrect: false },
        ],
        explanation: "풋옵션 매수나 선물 매도는 가격 하락 시 이익을 얻는 전략입니다.",
      },
      {
        id: "q2",
        question: "파생상품 투자의 주요 위험요소가 아닌 것은?",
        options: [
          { id: "a", text: "배당금을 받지 못한다", isCorrect: true },
          { id: "b", text: "레버리지로 인한 큰 손실 가능성", isCorrect: false },
          { id: "c", text: "만기일에 따른 시간가치 소멸", isCorrect: false },
        ],
        explanation: "배당금 수령 여부는 파생상품의 주요 위험요소가 아닙니다. 레버리지와 시간가치 소멸이 주요 위험입니다.",
      },
    ],
    difficulty: "hard",
    xpReward: 80,
  },
];

export const greatDepressionChartData: ChartDataPoint[] = [
  { year: 1920, month: "1월", value: 100 },
  { year: 1921, month: "1월", value: 95 },
  { year: 1922, month: "1월", value: 110 },
  { year: 1923, month: "1월", value: 120 },
  { year: 1924, month: "1월", value: 135 },
  { year: 1925, month: "1월", value: 155 },
  { year: 1926, month: "1월", value: 175 },
  { year: 1927, month: "1월", value: 200 },
  { year: 1928, month: "1월", value: 250, event: "버블 형성" },
  { year: 1929, month: "3월", value: 310 },
  { year: 1929, month: "9월", value: 380, event: "사상 최고점" },
  { year: 1929, month: "10월", value: 230, event: "검은 목요일" },
  { year: 1929, month: "11월", value: 180 },
  { year: 1930, month: "1월", value: 200 },
  { year: 1930, month: "6월", value: 150 },
  { year: 1931, month: "1월", value: 120 },
  { year: 1932, month: "1월", value: 80 },
  { year: 1932, month: "7월", value: 50, event: "대공황 저점" },
];

export const scenarios: Scenario[] = [
  {
    id: "great-depression",
    title: "광란의 20년대와 대공황",
    subtitle: "버블 식별 및 대공황 발생 원인 학습",
    era: "1920-1932",
    difficulty: "medium",
    duration: "15분",
    description: "1920년대 미국의 경제 호황기와 1929년 대공황을 경험하며 버블의 형성과 붕괴를 직접 체험합니다.",
    learningObjectives: [
      "경제 버블의 형성 원인 이해",
      "과도한 낙관주의의 위험성 인식",
      "위기 상황에서의 현금 보유 전략",
      "역사적 경제 사건의 패턴 학습",
    ],
    isLocked: false,
    requiredLevel: 1,
    scenes: [
      {
        id: "scene-1",
        title: "광란의 20년대",
        year: 1927,
        description: "1차 세계대전이 끝나고 미국은 전례 없는 경제 호황을 맞이하고 있습니다. 자동차, 라디오, 가전제품 산업이 급성장하고, 주식시장은 연일 상승세를 기록하고 있습니다.",
        historicalContext: "1920년대 미국은 '광란의 20년대(Roaring Twenties)'로 불리는 경제 호황기를 맞이했습니다. 소비 문화가 꽃피고, 많은 사람들이 주식 투자에 뛰어들었습니다.",
        chartData: greatDepressionChartData.slice(0, 8),
        financialTerms: [
          { term: "버블", definition: "자산 가격이 실제 가치보다 과도하게 상승한 상태. 결국 붕괴하게 됩니다." },
          { term: "레버리지", definition: "빚을 내어 투자하는 것. 수익도 커지지만 손실도 커집니다." },
        ],
        choices: [
          {
            id: "buy-aggressive",
            text: "적극적으로 매수한다",
            outcome: "neutral",
            assetChange: 2000,
            xpGain: 10,
            explanation: "주가가 계속 상승하여 수익을 얻었습니다. 하지만 이 상승이 언제까지 계속될까요?",
          },
          {
            id: "buy-moderate",
            text: "신중하게 일부만 매수한다",
            outcome: "success",
            assetChange: 1000,
            xpGain: 20,
            explanation: "현명한 선택입니다. 분산 투자로 리스크를 관리하면서도 상승장의 혜택을 누렸습니다.",
          },
          {
            id: "wait",
            text: "관망한다",
            outcome: "neutral",
            assetChange: 0,
            xpGain: 15,
            explanation: "신중한 접근입니다. 하지만 기회비용이 발생했습니다. 시장이 더 오르면 후회할 수도 있습니다.",
          },
        ],
      },
      {
        id: "scene-2",
        title: "버블의 절정",
        year: 1929,
        description: "1929년 9월, 다우존스 지수가 사상 최고점을 기록했습니다. 신문들은 '새로운 시대'를 외치고, 택시 기사부터 구두닦이까지 모두가 주식 이야기를 합니다. 레버리지를 이용한 마진 거래가 성행하고 있습니다.",
        historicalContext: "1929년 9월 3일, 다우존스 산업평균지수는 381.17포인트로 사상 최고치를 기록했습니다. 많은 투자자들이 빚을 내어 주식을 샀습니다.",
        chartData: greatDepressionChartData.slice(0, 11),
        financialTerms: [
          { term: "마진 거래", definition: "증권사에서 돈을 빌려 주식을 사는 것. 1920년대에는 10%만 내고 90%를 빌릴 수 있었습니다." },
          { term: "과열", definition: "시장이 지나치게 활발하여 가격이 비정상적으로 높아진 상태." },
        ],
        choices: [
          {
            id: "sell-all",
            text: "모든 주식을 매도하고 현금화한다",
            outcome: "success",
            assetChange: 3000,
            xpGain: 50,
            explanation: "탁월한 판단입니다! 버블의 징후를 읽고 정점에서 빠져나왔습니다. 곧 시장이 붕괴할 것입니다.",
          },
          {
            id: "hold",
            text: "보유를 유지한다",
            outcome: "failure",
            assetChange: -3000,
            xpGain: 15,
            explanation: "시장이 더 오를 것이라 기대했지만, 곧 대폭락이 시작됩니다.",
          },
          {
            id: "buy-more",
            text: "레버리지로 추가 매수한다",
            outcome: "failure",
            assetChange: -5000,
            xpGain: 10,
            explanation: "위험한 선택이었습니다. 빚으로 산 주식이 폭락하면서 막대한 손실을 입었습니다.",
          },
        ],
      },
      {
        id: "scene-3",
        title: "검은 목요일",
        year: 1929,
        description: "1929년 10월 24일, '검은 목요일'. 주식시장이 갑자기 폭락하기 시작합니다. 패닉에 빠진 투자자들이 매도 주문을 쏟아냅니다. 불과 며칠 만에 주가는 반 토막이 났습니다.",
        historicalContext: "1929년 10월 24일부터 29일까지 주식시장이 연속 폭락했습니다. 이 사건은 대공황의 시작을 알렸고, 미국뿐 아니라 전 세계 경제에 영향을 미쳤습니다.",
        chartData: greatDepressionChartData.slice(0, 14),
        financialTerms: [
          { term: "패닉 셀링", definition: "공포에 의해 투자자들이 한꺼번에 매도하는 현상." },
          { term: "마진 콜", definition: "주가 하락으로 담보 가치가 떨어지면 추가 자금을 넣거나 강제 청산되는 것." },
        ],
        choices: [
          {
            id: "hold-cash",
            text: "현금을 보유하며 상황을 지켜본다",
            outcome: "success",
            assetChange: 0,
            xpGain: 30,
            explanation: "현명한 선택입니다. 공황 상황에서 현금은 왕입니다. 저점 매수 기회를 노릴 수 있습니다.",
          },
          {
            id: "buy-dip",
            text: "폭락한 주식을 저점 매수한다",
            outcome: "neutral",
            assetChange: -1500,
            xpGain: 20,
            explanation: "'저점 매수'를 시도했지만, 시장은 계속 하락합니다. 아직 바닥이 아니었습니다.",
          },
          {
            id: "panic-sell",
            text: "패닉에 동참하여 전부 매도한다",
            outcome: "neutral",
            assetChange: -2000,
            xpGain: 10,
            explanation: "이미 많이 떨어진 후 매도하여 손실을 확정했습니다. 감정적 매매는 위험합니다.",
          },
        ],
      },
      {
        id: "scene-4",
        title: "대공황의 한복판",
        year: 1932,
        description: "1932년, 대공황이 최악의 상황입니다. 실업률은 25%에 달하고, 은행들이 연쇄 도산합니다. 하지만 모든 위기에는 끝이 있고, 저점을 지난 시장은 반등을 시작합니다.",
        historicalContext: "1932년 7월 8일, 다우존스 지수는 41.22포인트로 저점을 기록했습니다. 이는 고점 대비 89% 하락한 수치입니다. 이후 서서히 회복을 시작했습니다.",
        chartData: greatDepressionChartData,
        financialTerms: [
          { term: "저점 매수", definition: "가격이 가장 낮을 때 사는 전략. 타이밍을 맞추기 매우 어렵습니다." },
          { term: "경기 순환", definition: "경제가 호황과 불황을 반복하는 패턴." },
        ],
        choices: [
          {
            id: "invest-gradual",
            text: "분할 매수로 조금씩 투자를 시작한다",
            outcome: "success",
            assetChange: 2000,
            xpGain: 50,
            explanation: "훌륭합니다! 위기 속에서 기회를 찾았습니다. 분할 매수로 리스크를 분산하면서 저점 근처에서 매수했습니다.",
          },
          {
            id: "wait-more",
            text: "더 기다린다",
            outcome: "neutral",
            assetChange: 500,
            xpGain: 25,
            explanation: "안전한 선택이지만, 가장 좋은 매수 기회를 놓쳤을 수 있습니다.",
          },
          {
            id: "give-up",
            text: "주식 투자를 완전히 포기한다",
            outcome: "failure",
            assetChange: 0,
            xpGain: 5,
            explanation: "공포에 굴복하여 기회를 놓쳤습니다. 역사적으로 시장은 항상 회복했습니다.",
          },
        ],
      },
    ],
  },
  {
    id: "new-deal",
    title: "대공황 대응과 뉴딜 정책",
    subtitle: "루즈벨트 정책의 효과와 개인의 생존 전략",
    era: "1933-1939",
    difficulty: "medium",
    duration: "15분",
    description: "대공황 극복을 위한 뉴딜 정책과 그 시대를 살아가는 개인의 전략을 학습합니다.",
    learningObjectives: ["정부 정책이 경제에 미치는 영향 이해"],
    isLocked: true,
    requiredLevel: 2,
    scenes: [],
  },
  {
    id: "ww2",
    title: "2차 대전 발발과 시장의 공포",
    subtitle: "지정학적 리스크 발생 시 시장 반응 예측",
    era: "1939-1945",
    difficulty: "hard",
    duration: "20분",
    description: "2차 세계대전이 금융시장에 미친 영향을 분석합니다.",
    learningObjectives: ["전쟁과 경제의 관계 이해"],
    isLocked: true,
    requiredLevel: 3,
    scenes: [],
  },
  {
    id: "bretton-woods",
    title: "전후 브레튼우즈 체제",
    subtitle: "금본위제와 미국 중심 경제 구조의 이해",
    era: "1944-1971",
    difficulty: "hard",
    duration: "20분",
    description: "브레튼우즈 체제와 국제 금융 시스템을 학습합니다.",
    learningObjectives: ["국제 통화 시스템의 이해"],
    isLocked: true,
    requiredLevel: 4,
    scenes: [],
  },
];
