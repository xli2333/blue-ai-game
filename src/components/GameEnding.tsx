import React from 'react'
import { motion } from 'framer-motion'
import MetricsChart from './MetricsChart'
import type { GameEnding, GameMetrics, GameData } from '../types/game'

interface GameEndingProps {
  ending: GameEnding
  finalMetrics: GameMetrics
  selectedChoices: string[]
  metricsHistory: GameMetrics[]
  gameData: GameData
  onRestart: () => void
}

const GameEnding: React.FC<GameEndingProps> = ({ 
  ending, 
  finalMetrics, 
  selectedChoices, 
  metricsHistory,
  gameData,
  onRestart 
}) => {
  const getEndingIcon = (endingId: string): string => {
    switch (endingId) {
      case 'ai_pioneer': return '🏆'
      case 'steady_transformer': return '🎯'
      case 'innovation_leader': return '🚀'
      case 'cautious_survivor': return '🛡️'
      default: return '📊'
    }
  }

  const getEndingColor = (endingId: string): string => {
    switch (endingId) {
      case 'ai_pioneer': return 'from-[#568D88] to-[#4C5C41]'
      case 'steady_transformer': return 'from-[#AE8A56] to-[#641400]'
      case 'innovation_leader': return 'from-[#4C5C41] to-[#568D88]'
      case 'cautious_survivor': return 'from-[#641400] to-[#AE8A56]'
      default: return 'from-[#568D88] to-[#4C5C41]'
    }
  }

  const calculateFinalScore = (): number => {
    return Math.round((finalMetrics.marketValue + finalMetrics.innovationIndex + 
                     finalMetrics.organizationalVitality + finalMetrics.riskTolerance) / 4)
  }

  const getScoreRating = (score: number): { text: string; color: string } => {
    if (score >= 80) return { text: 'S级企业', color: 'text-[#568D88]' }
    if (score >= 70) return { text: 'A级企业', color: 'text-[#4C5C41]' }
    if (score >= 60) return { text: 'B级企业', color: 'text-[#AE8A56]' }
    if (score >= 50) return { text: 'C级企业', color: 'text-[#641400]' }
    return { text: '需要改进', color: 'text-[#641400]' }
  }

  const finalScore = calculateFinalScore()
  const scoreRating = getScoreRating(finalScore)

  return (
    <div className="min-h-screen bg-[#EDE1D1] p-4 overflow-y-auto">
      <div className="max-w-6xl mx-auto">
        {/* 标题区域 */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={`bg-gradient-to-r ${getEndingColor(ending.id)} p-8 rounded-3xl shadow-2xl mb-8 text-[#EDE1D1] text-center relative overflow-hidden`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
          <div className="relative z-10">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-8xl mb-4"
            >
              {getEndingIcon(ending.id)}
            </motion.div>
            <h1 className="text-4xl font-bold mb-4 tracking-wide">{ending.title}</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto leading-relaxed">{ending.message}</p>
          </div>
        </motion.div>

        {/* 四宫格布局：决策影响轨迹、转型评分、转型总结、你的选择 */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* 左上：决策影响轨迹 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <MetricsChart metricsHistory={metricsHistory} />
          </motion.div>

          {/* 右上：转型评分 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-[#AE8A56]/30 shadow-lg h-full">
              <h2 className="text-2xl font-bold text-[#1E2207] mb-6 flex items-center">
                <span className="mr-3">🎯</span>
                <span className="bg-gradient-to-r from-[#568D88] to-[#4C5C41] bg-clip-text text-transparent">
                  转型评分
                </span>
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: "spring", stiffness: 200 }}
                  className={`text-6xl font-black ${scoreRating.color} neon-text mb-2`}
                >
                  {finalScore}
                </motion.div>
                <div className={`text-xl font-bold ${scoreRating.color} mb-2`}>
                  {scoreRating.text}
                </div>
                <div className="text-[#1E2207]/60 text-sm">
                  基于四维指标综合评估
                </div>
              </div>

              {/* 最终指标显示 - 四宫格布局 */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { key: 'marketValue', label: '市值指数', icon: '📈', color: 'text-[#568D88]' },
                  { key: 'innovationIndex', label: '创新力', icon: '🚀', color: 'text-[#4C5C41]' },
                  { key: 'organizationalVitality', label: '组织活力', icon: '⚡', color: 'text-[#AE8A56]' },
                  { key: 'riskTolerance', label: '冒险度', icon: '🎯', color: 'text-[#641400]' }
                ].map((metric, index) => (
                  <motion.div
                    key={metric.key}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2 + index * 0.1 }}
                    className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-[#AE8A56]/30 shadow-lg"
                  >
                    <motion.div 
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="text-3xl mb-2"
                    >
                      {metric.icon}
                    </motion.div>
                    <div className={`text-sm ${metric.color} font-semibold mb-1`}>
                      {metric.label}
                    </div>
                    <div className="text-[#1E2207] font-bold text-2xl">
                      {finalMetrics[metric.key as keyof GameMetrics]}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 左下：转型总结 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-[#4C5C41]/30 shadow-lg h-full">
              <h2 className="text-2xl font-bold text-[#1E2207] mb-4 flex items-center">
                <span className="mr-3">📋</span>
                <span className="bg-gradient-to-r from-[#4C5C41] to-[#568D88] bg-clip-text text-transparent">
                  转型总结
                </span>
              </h2>
              <p className="text-[#1E2207]/80 leading-relaxed text-lg">
                {ending.description}
              </p>
            </div>
          </motion.div>

          {/* 右下：你的选择 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-[#641400]/30 shadow-lg h-full">
              <h2 className="text-2xl font-bold text-[#1E2207] mb-4 flex items-center">
                <span className="mr-3">🎮</span>
                <span className="bg-gradient-to-r from-[#641400] to-[#AE8A56] bg-clip-text text-transparent">
                  你的选择
                </span>
              </h2>
              <div className="space-y-3">
                {selectedChoices.map((choice, index) => {
                  const decisionPoint = gameData.decisionPoints[index]
                  const selectedOption = decisionPoint?.options.find(opt => opt.id === choice)
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.5 + index * 0.1 }}
                      className="flex items-center space-x-3 p-3 bg-[#568D88]/10 rounded-lg border border-[#568D88]/20"
                    >
                      <div className="w-8 h-8 bg-gradient-to-r from-[#568D88] to-[#4C5C41] rounded-full flex items-center justify-center font-bold text-[#EDE1D1] text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="text-[#1E2207] font-semibold text-sm">
                          {selectedOption?.title || `选择 ${choice}`}
                        </div>
                        <div className="text-[#1E2207]/60 text-xs">
                          {decisionPoint?.title}
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* 重新开始按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="text-center mt-12"
        >
          <motion.button
            onClick={onRestart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-gradient-to-r from-[#568D88] via-[#4C5C41] to-[#641400] hover:from-[#568D88]/90 hover:via-[#4C5C41]/90 hover:to-[#641400]/90 text-[#EDE1D1] font-bold rounded-2xl shadow-2xl text-xl tracking-wider transition-all duration-300"
          >
            <span className="flex items-center justify-center space-x-3">
              <span>🔄</span>
              <span>重新体验转型之旅</span>
            </span>
          </motion.button>
          
          <p className="text-[#1E2207]/60 text-sm mt-4">
            尝试不同的决策路径，探索更多可能的结局
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default GameEnding