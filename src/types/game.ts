export interface GameMetrics {
  marketValue: number
  innovationIndex: number
  organizationalVitality: number
  riskTolerance: number
}

export interface DecisionOption {
  id: string
  title: string
  description: string
  consequences: string
  impact: GameMetrics
}

export interface DecisionPoint {
  id: number
  title: string
  timeframe: string
  situation: string
  question: string
  options: DecisionOption[]
}

export interface GameEnding {
  id: string
  title: string
  description: string
  conditions: Record<string, string>
  message: string
}

export interface GameData {
  gameTitle: string
  gameDescription: string
  initialState: GameMetrics
  decisionPoints: DecisionPoint[]
  endings: GameEnding[]
}

export interface GameState {
  currentDecisionPoint: number
  metrics: GameMetrics
  selectedChoices: string[]
  gamePhase: 'playing' | 'ended'
  currentEnding?: GameEnding
  metricsHistory?: GameMetrics[] // 添加指标历史记录
}

export interface DecisionHistory {
  decisionPointId: number
  selectedOptionId: string
  previousMetrics: GameMetrics
  newMetrics: GameMetrics
}