import React from 'react'
import { motion } from 'framer-motion'
import type { DecisionOption, GameMetrics } from '../types/game'

interface DecisionResultProps {
  selectedOption: DecisionOption
  impact: GameMetrics
  newMetrics: GameMetrics
  onContinue: () => void
  currentStep: number
  totalSteps: number
}

const DecisionResult: React.FC<DecisionResultProps> = ({
  selectedOption,
  impact,
  newMetrics,
  onContinue,
  currentStep,
  totalSteps
}) => {

  // 根据选择生成相应的背景信息和情节发展
  const getStoryDevelopment = (): { situation: string; consequences: string; teachingPoint: string } => {
    // 这里应该根据选择的内容来生成不同的剧情发展
    return {
      situation: `经过深入分析和团队讨论，蓝色光标决定${selectedOption.title}。这个决定在公司内部引起了不同的反响...`,
      consequences: selectedOption.consequences,
      teachingPoint: `从管理学角度来看，这个决策体现了企业在面临变革时的${impact.innovationIndex > 0 ? '积极创新' : '稳健保守'}态度。根据组织变革理论，${impact.organizationalVitality > 0 ? '提升组织活力有助于适应环境变化' : '维持现状可能面临长期竞争劣势'}。`
    }
  }
  
  const storyContent = getStoryDevelopment()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="bg-[#EDE1D1] rounded-3xl shadow-2xl border border-[#AE8A56]/30 overflow-hidden">
        {/* 头部 */}
        <div className="bg-gradient-to-r from-[#568D88] to-[#4C5C41] p-8 text-[#EDE1D1]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#EDE1D1]/20 rounded-full flex items-center justify-center">
                <span className="text-xl">📖</span>
              </div>
              <h2 className="text-2xl font-bold">情节发展</h2>
            </div>
            <div className="text-[#EDE1D1]/80 text-sm">
              第 {currentStep} 章 / 共 {totalSteps} 章
            </div>
          </div>

          
          <h3 className="text-xl font-semibold mb-2">选择：{selectedOption.title}</h3>
        </div>

        {/* 故事发展 */}
        <div className="p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#568D88]/10 rounded-2xl p-6 border border-[#568D88]/20 mb-6"
          >
            <h4 className="text-lg font-bold text-[#1E2207] mb-4 flex items-center">
              <span className="mr-3">📰</span>
              最新发展
            </h4>
            <p className="text-[#1E2207]/80 leading-relaxed text-lg">
              {storyContent.situation}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#641400]/10 rounded-2xl p-6 border border-[#641400]/20 mb-6"
          >
            <h4 className="text-lg font-bold text-[#641400] mb-4 flex items-center">
              <span className="mr-3">💼</span>
              商业影响
            </h4>
            <p className="text-[#641400]/80 leading-relaxed">
              {storyContent.consequences}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-[#4C5C41]/10 rounded-2xl p-6 border border-[#4C5C41]/20 mb-8"
          >
            <h4 className="text-lg font-bold text-[#4C5C41] mb-4 flex items-center">
              <span className="mr-3">🎓</span>
              管理学思考
            </h4>
            <p className="text-[#4C5C41]/80 leading-relaxed">
              {storyContent.teachingPoint}
            </p>
          </motion.div>

          {/* 继续按钮 */}
          <div className="text-center">
            <motion.button
              onClick={onContinue}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-[#568D88] to-[#4C5C41] hover:from-[#568D88]/90 hover:to-[#4C5C41]/90 text-[#EDE1D1] font-bold rounded-2xl shadow-lg transition-all duration-300"
            >
              <span className="flex items-center justify-center space-x-2">
                <span>继续下一章节</span>
                <span>→</span>
              </span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default DecisionResult