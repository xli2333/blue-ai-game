import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { DecisionPoint } from '../types/game'

interface DecisionCardProps {
  decisionPoint: DecisionPoint
  onDecision: (optionId: string) => void
  currentStep: number
  totalSteps: number
}

const DecisionCard: React.FC<DecisionCardProps> = ({ 
  decisionPoint, 
  onDecision, 
  currentStep, 
  totalSteps 
}) => {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="bg-[#EDE1D1] rounded-3xl shadow-2xl border border-[#AE8A56]/30 overflow-hidden backdrop-blur-md">
        {/* 顶部进度条 */}
        <div className="bg-gradient-to-r from-[#568D88] to-[#4C5C41] p-4">
          <div className="w-full bg-[#EDE1D1]/20 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-[#EDE1D1] rounded-full"
            />
          </div>
          <div className="text-center mt-3">
            <span className="text-[#EDE1D1] text-sm font-semibold">
              第 {currentStep} 章 / 共 {totalSteps} 章
            </span>
          </div>
        </div>

        {/* 卡片内容 */}
        <div className="p-8 space-y-6">
          {/* 时间和标题 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <div className="inline-block bg-[#568D88]/10 rounded-full px-4 py-2 mb-4">
              <span className="text-[#568D88] font-semibold text-sm">
                📅 {decisionPoint.timeframe}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-[#1E2207] mb-2 leading-relaxed">
              {decisionPoint.title}
            </h1>
          </motion.div>

          {/* 背景信息区域 */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`situation-${!isFlipped}`}
              initial={{ opacity: 0, rotateY: isFlipped ? -90 : 90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: isFlipped ? 90 : -90 }}
              transition={{ duration: 0.3 }}
              className="bg-[#4C5C41]/10 rounded-2xl p-6 border border-[#4C5C41]/20 min-h-[280px] flex flex-col justify-center"
            >
              {!isFlipped ? (
                <div className="text-center">
                  <div className="text-4xl mb-4">📖</div>
                  <h3 className="text-xl font-bold text-[#4C5C41] mb-4">当前形势</h3>
                  <p className="text-[#1E2207]/80 leading-relaxed text-lg">
                    {decisionPoint.situation}
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <div className="text-4xl mb-4">❓</div>
                  <h3 className="text-xl font-bold text-[#641400] mb-4">关键问题</h3>
                  <p className="text-[#641400]/80 leading-relaxed text-lg font-semibold">
                    {decisionPoint.question}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* 翻转按钮 */}
          <div className="text-center">
            <motion.button
              onClick={() => setIsFlipped(!isFlipped)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-[#AE8A56] to-[#AE8A56]/80 hover:from-[#AE8A56]/90 hover:to-[#AE8A56]/70 text-[#EDE1D1] font-semibold rounded-xl transition-all duration-300 shadow-lg"
            >
              <span className="flex items-center space-x-2">
                <span>{isFlipped ? '查看背景' : '查看问题'}</span>
                <motion.span
                  animate={{ rotate: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  🔄
                </motion.span>
              </span>
            </motion.button>
          </div>

          {/* 选项区域 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold text-[#1E2207] text-center mb-6">请选择你的决策</h3>
            {decisionPoint.options.map((option, index) => (
              <motion.button
                key={option.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onDecision(option.id)}
                className="w-full p-6 bg-gradient-to-r from-[#568D88]/10 to-[#4C5C41]/10 hover:from-[#568D88]/20 hover:to-[#4C5C41]/20 rounded-2xl border border-[#568D88]/30 hover:border-[#568D88]/50 transition-all duration-300 group text-left"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-[#568D88] to-[#4C5C41] rounded-full flex items-center justify-center font-bold text-[#EDE1D1] text-sm group-hover:scale-110 transition-transform">
                    {String.fromCharCode(65 + index)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[#1E2207] text-lg mb-2 group-hover:text-[#568D88] transition-colors">
                      {option.title}
                    </h4>
                    <p className="text-[#1E2207]/70 leading-relaxed">
                      {option.description}
                    </p>
                  </div>
                  <div className="text-[#568D88] group-hover:translate-x-1 transition-transform">
                    →
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* 装饰性底部 */}
        <div className="h-2 bg-gradient-to-r from-[#568D88] via-[#4C5C41] to-[#AE8A56]"></div>
      </div>
    </motion.div>
  )
}

export default DecisionCard