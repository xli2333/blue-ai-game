import { useState, useCallback } from 'react'
import type { GameState, GameMetrics, GameEnding, DecisionOption } from '../types/game'
import { gameData } from '../data/gameData'

// 扩展游戏状态接口
interface ExtendedGameState extends GameState {
  metricsHistory: GameMetrics[] // 收集所有决策后的指标历史
  showingResult: boolean // 是否正在显示决策结果
  lastDecisionImpact?: GameMetrics // 上次决策的影响
  lastSelectedOption?: DecisionOption // 上次选择的选项
}

// 工具函数：确保指标值在 0-100 范围内
const clampMetric = (value: number): number => Math.max(0, Math.min(100, value))

// 工具函数：应用决策影响到指标
const applyDecisionImpact = (current: GameMetrics, impact: GameMetrics): GameMetrics => ({
  marketValue: clampMetric(current.marketValue + impact.marketValue),
  innovationIndex: clampMetric(current.innovationIndex + impact.innovationIndex),
  organizationalVitality: clampMetric(current.organizationalVitality + impact.organizationalVitality),
  riskTolerance: clampMetric(current.riskTolerance + impact.riskTolerance)
})

// 工具函数：检查结局条件
const checkEndingConditions = (metrics: GameMetrics): GameEnding | null => {
  for (const ending of gameData.endings) {
    let conditionsMet = true
    
    for (const [metricKey, condition] of Object.entries(ending.conditions)) {
      const metricValue = metrics[metricKey as keyof GameMetrics]
      
      if (condition.startsWith('>=')) {
        const threshold = parseInt(condition.slice(2))
        if (metricValue < threshold) conditionsMet = false
      } else if (condition.startsWith('<')) {
        const threshold = parseInt(condition.slice(1))
        if (metricValue >= threshold) conditionsMet = false
      }
    }
    
    if (conditionsMet) return ending
  }
  
  return null
}

export const useGameState = () => {
  const [gameState, setGameState] = useState<ExtendedGameState>({
    currentDecisionPoint: 0,
    metrics: { ...gameData.initialState },
    selectedChoices: [],
    gamePhase: 'playing',
    metricsHistory: [{ ...gameData.initialState }], // 初始状态
    showingResult: false
  })

  // 做出决策
  const makeDecision = useCallback((optionId: string) => {
    setGameState(prevState => {
      const currentDecision = gameData.decisionPoints[prevState.currentDecisionPoint]
      const selectedOption = currentDecision.options.find(option => option.id === optionId)
      
      if (!selectedOption) return prevState

      // 应用决策影响
      const newMetrics = applyDecisionImpact(prevState.metrics, selectedOption.impact)
      const newSelectedChoices = [...prevState.selectedChoices, optionId]
      const newMetricsHistory = [...prevState.metricsHistory, newMetrics]

      // 先显示决策结果
      return {
        ...prevState,
        metrics: newMetrics,
        selectedChoices: newSelectedChoices,
        metricsHistory: newMetricsHistory,
        showingResult: true,
        lastDecisionImpact: selectedOption.impact,
        lastSelectedOption: selectedOption
      }
    })
  }, [])

  // 继续到下一个决策点
  const continueToNext = useCallback(() => {
    setGameState(prevState => {
      // 检查是否到达最后一个决策点
      const isLastDecision = prevState.currentDecisionPoint >= gameData.decisionPoints.length - 1
      
      if (isLastDecision) {
        // 游戏结束，检查结局
        const ending = checkEndingConditions(prevState.metrics)
        return {
          ...prevState,
          gamePhase: 'ended',
          currentEnding: ending || gameData.endings[3], // 默认为谨慎生存者结局
          showingResult: false
        }
      } else {
        // 继续到下一个决策点
        return {
          ...prevState,
          currentDecisionPoint: prevState.currentDecisionPoint + 1,
          showingResult: false,
          lastDecisionImpact: undefined,
          lastSelectedOption: undefined
        }
      }
    })
  }, [])

  // 重新开始游戏
  const resetGame = useCallback(() => {
    setGameState({
      currentDecisionPoint: 0,
      metrics: { ...gameData.initialState },
      selectedChoices: [],
      gamePhase: 'playing',
      metricsHistory: [{ ...gameData.initialState }],
      showingResult: false
    })
  }, [])

  // 获取当前决策点数据
  const getCurrentDecisionPoint = useCallback(() => {
    if (gameState.gamePhase === 'ended' || gameState.showingResult) return null
    return gameData.decisionPoints[gameState.currentDecisionPoint]
  }, [gameState.currentDecisionPoint, gameState.gamePhase, gameState.showingResult])

  // 获取游戏进度百分比
  const getProgress = useCallback(() => {
    return (gameState.currentDecisionPoint / gameData.decisionPoints.length) * 100
  }, [gameState.currentDecisionPoint])

  return {
    gameState,
    makeDecision,
    continueToNext,
    resetGame,
    getCurrentDecisionPoint,
    getProgress,
    gameData
  }
}