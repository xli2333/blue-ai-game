import React from 'react'
import { motion } from 'framer-motion'
import type { GameMetrics } from '../types/game'

interface MetricBarProps {
  label: string
  value: number
  color: string
  icon: string
}

const MetricBar: React.FC<MetricBarProps> = ({ label, value, color, icon }) => {
  const getStatusColor = (value: number): string => {
    if (value >= 80) return 'text-[#568D88]'
    if (value >= 60) return 'text-[#4C5C41]' 
    if (value >= 40) return 'text-[#AE8A56]'
    return 'text-[#641400]'
  }

  const getStatusText = (value: number): string => {
    if (value >= 80) return 'S级'
    if (value >= 60) return 'A级'
    if (value >= 40) return 'B级'
    return 'C级'
  }

  const getGlowColor = (value: number): string => {
    if (value >= 80) return 'shadow-[#568D88]/20'
    if (value >= 60) return 'shadow-[#4C5C41]/20'
    if (value >= 40) return 'shadow-[#AE8A56]/20'
    return 'shadow-[#641400]/20'
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className={`bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-[#AE8A56]/30 shadow-lg ${getGlowColor(value)}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <motion.span 
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-2xl"
          >
            {icon}
          </motion.span>
          <span className="font-bold text-[#1E2207] text-base tracking-wide">{label}</span>
        </div>
        <div className="text-right">
          <motion.div 
            key={value}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-[#1E2207] font-bold text-2xl"
          >
            {value}
          </motion.div>
          <div className={`text-sm font-semibold ${getStatusColor(value)} tracking-wide`}>
            {getStatusText(value)}
          </div>
        </div>
      </div>
      
      <div className="relative">
        <div className="w-full bg-[#4C5C41]/20 rounded-full h-3 overflow-hidden border border-[#4C5C41]/20">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={`h-full ${color} relative overflow-hidden`}
          >
            {/* 柔和光效 */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          </motion.div>
        </div>
        
        {/* 刻度线 */}
        <div className="absolute top-0 w-full h-3 flex justify-between items-center">
          {[25, 50, 75].map(mark => (
            <div
              key={mark}
              className="w-px h-4 bg-[#1E2207]/20"
              style={{ left: `${mark}%` }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

interface MetricsDashboardProps {
  metrics: GameMetrics
}

const MetricsDashboard: React.FC<MetricsDashboardProps> = ({ metrics }) => {
  const metricConfigs = [
    {
      key: 'marketValue',
      label: '市值指数',
      icon: '📈',
      color: 'bg-[#568D88]'
    },
    {
      key: 'innovationIndex', 
      label: '创新力',
      icon: '🚀',
      color: 'bg-[#4C5C41]'
    },
    {
      key: 'organizationalVitality',
      label: '组织活力', 
      icon: '⚡',
      color: 'bg-[#AE8A56]'
    },
    {
      key: 'riskTolerance',
      label: '冒险度',
      icon: '🎯',
      color: 'bg-[#641400]'
    }
  ]

  const overallScore = Math.round(
    (metrics.marketValue + metrics.innovationIndex + metrics.organizationalVitality + metrics.riskTolerance) / 4
  )

  const getOverallStatus = (score: number): { text: string; color: string; bgColor: string; rank: string } => {
    if (score >= 80) return { text: '卓越企业', color: 'text-[#568D88]', bgColor: 'from-[#568D88]/20 to-[#4C5C41]/20', rank: 'S' }
    if (score >= 70) return { text: '优秀企业', color: 'text-[#4C5C41]', bgColor: 'from-[#4C5C41]/20 to-[#AE8A56]/20', rank: 'A' }
    if (score >= 60) return { text: '良好企业', color: 'text-[#AE8A56]', bgColor: 'from-[#AE8A56]/20 to-[#641400]/20', rank: 'B' }
    if (score >= 50) return { text: '成长期', color: 'text-[#641400]', bgColor: 'from-[#641400]/20 to-[#568D88]/20', rank: 'C' }
    return { text: '需要改进', color: 'text-[#641400]', bgColor: 'from-[#641400]/20 to-[#641400]/10', rank: 'D' }
  }

  const overallStatus = getOverallStatus(overallScore)

  return (
    <div className="space-y-4">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-lg font-bold text-[#1E2207] mb-4 flex items-center tracking-wide"
      >
        <motion.span 
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="mr-2 text-xl"
        >
          📊
        </motion.span>
        <span className="bg-gradient-to-r from-[#568D88] to-[#4C5C41] bg-clip-text text-transparent">
          核心指标
        </span>
      </motion.h2>
      
      {/* 四宫格布局 */}
      <div className="grid grid-cols-2 gap-3">
        {metricConfigs.map((config, index) => (
          <motion.div
            key={config.key}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-[#AE8A56]/30 shadow-lg"
          >
            <div className="text-center">
              <motion.div 
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-3xl mb-2"
              >
                {config.icon}
              </motion.div>
              <div className="text-[#1E2207] font-semibold text-sm mb-2 tracking-wide">
                {config.label}
              </div>
              <motion.div 
                key={metrics[config.key as keyof GameMetrics]}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="text-[#1E2207] font-bold text-2xl mb-2"
              >
                {metrics[config.key as keyof GameMetrics]}
              </motion.div>
              
              {/* 进度条 */}
              <div className="w-full bg-[#4C5C41]/20 rounded-full h-2 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${metrics[config.key as keyof GameMetrics]}%` }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.1 }}
                  className={`h-full ${config.color} relative overflow-hidden`}
                >
                  {/* 柔和光效 */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* 综合评分 */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
        className={`mt-4 p-4 bg-gradient-to-r ${overallStatus.bgColor} rounded-2xl border border-[#AE8A56]/30 backdrop-blur-sm shadow-lg relative overflow-hidden`}
      >
        {/* 背景动效 */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
        
        <div className="relative z-10 text-center">
          <div className="text-xs text-[#1E2207]/60 mb-1 font-medium tracking-wide">TOTAL RANKING</div>
          <motion.div 
            animate={{ 
              textShadow: [
                "0 0 10px currentColor",
                "0 0 20px currentColor", 
                "0 0 10px currentColor"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`text-3xl font-bold mb-1 ${overallStatus.color} tracking-wide`}
          >
            {overallScore}
          </motion.div>
          <div className="flex items-center justify-center space-x-2 mb-1">
            <div className={`text-sm font-semibold ${overallStatus.color} tracking-wide`}>
              {overallStatus.text}
            </div>
            <div className={`px-2 py-1 rounded-full border ${overallStatus.color.replace('text-', 'border-')} ${overallStatus.color} font-bold text-xs tracking-wide`}>
              {overallStatus.rank}
            </div>
          </div>
          <div className="text-xs text-[#1E2207]/50 font-medium tracking-wide">
            四维评估系统
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default MetricsDashboard