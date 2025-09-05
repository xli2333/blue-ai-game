import React from 'react'
import { motion } from 'framer-motion'
import type { GameMetrics } from '../types/game'

interface MetricsChartProps {
  metricsHistory: GameMetrics[]
}

const MetricsChart: React.FC<MetricsChartProps> = ({ metricsHistory }) => {
  const metricLabels = {
    marketValue: '市值指数',
    innovationIndex: '创新力',
    organizationalVitality: '组织活力',
    riskTolerance: '冒险度'
  }

  const metricColors = {
    marketValue: '#568D88', // teal
    innovationIndex: '#4C5C41', // olive  
    organizationalVitality: '#AE8A56', // gold
    riskTolerance: '#641400' // mahogany
  }

  if (metricsHistory.length === 0) return null

  const chartWidth = 480
  const chartHeight = 240
  const padding = 50

  const getPath = (key: keyof GameMetrics) => {
    const points = metricsHistory.map((metrics, index) => {
      const x = (index / (metricsHistory.length - 1)) * (chartWidth - 2 * padding) + padding
      const y = chartHeight - padding - (metrics[key] / 100) * (chartHeight - 2 * padding)
      return `${x},${y}`
    })
    return `M${points.join('L')}`
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-[#AE8A56]/30 shadow-lg">
      <h3 className="text-2xl font-bold text-[#1E2207] mb-6 flex items-center">
        <span className="mr-3">📈</span>
        <span className="bg-gradient-to-r from-[#568D88] to-[#4C5C41] bg-clip-text text-transparent">
          决策影响轨迹
        </span>
      </h3>
      
      <div className="relative px-4">
        <svg width={chartWidth} height={chartHeight} className="w-full max-w-full" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
          {/* 网格线 */}
          <defs>
            <pattern id="grid" width="50" height="30" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 30" fill="none" stroke="rgba(30, 34, 7, 0.1)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width={chartWidth} height={chartHeight} fill="url(#grid)" />
          
          {/* Y轴刻度 */}
          {[0, 25, 50, 75, 100].map(value => {
            const y = chartHeight - padding - (value / 100) * (chartHeight - 2 * padding)
            return (
              <g key={value}>
                <line
                  x1={padding}
                  y1={y}
                  x2={chartWidth - padding}
                  y2={y}
                  stroke="rgba(30, 34, 7, 0.2)"
                  strokeWidth="1"
                />
                <text
                  x={padding - 10}
                  y={y + 4}
                  fill="rgba(30, 34, 7, 0.6)"
                  fontSize="12"
                  textAnchor="end"
                >
                  {value}
                </text>
              </g>
            )
          })}
          
          {/* X轴刻度 */}
          {metricsHistory.map((_, index) => {
            const x = (index / (metricsHistory.length - 1)) * (chartWidth - 2 * padding) + padding
            return (
              <g key={index}>
                <line
                  x1={x}
                  y1={padding}
                  x2={x}
                  y2={chartHeight - padding}
                  stroke="rgba(30, 34, 7, 0.1)"
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y={chartHeight - padding + 20}
                  fill="rgba(30, 34, 7, 0.6)"
                  fontSize="12"
                  textAnchor="middle"
                >
                  {index === 0 ? '初始' : `第${index}轮`}
                </text>
              </g>
            )
          })}
          
          {/* 指标线条 */}
          {Object.keys(metricLabels).map((key, index) => {
            const metricKey = key as keyof GameMetrics
            return (
              <g key={key}>
                <motion.path
                  d={getPath(metricKey)}
                  fill="none"
                  stroke={metricColors[metricKey]}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: index * 0.2 }}
                />
                
                {/* 数据点 */}
                {metricsHistory.map((metrics, pointIndex) => {
                  const x = (pointIndex / (metricsHistory.length - 1)) * (chartWidth - 2 * padding) + padding
                  const y = chartHeight - padding - (metrics[metricKey] / 100) * (chartHeight - 2 * padding)
                  return (
                    <motion.circle
                      key={`${key}-${pointIndex}`}
                      cx={x}
                      cy={y}
                      r="6"
                      fill={metricColors[metricKey]}
                      stroke="white"
                      strokeWidth="2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.2 + pointIndex * 0.1 }}
                    />
                  )
                })}
              </g>
            )
          })}
        </svg>
        
        {/* 图例 */}
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          {Object.entries(metricLabels).map(([key, label]) => {
            const metricKey = key as keyof GameMetrics
            const finalValue = metricsHistory[metricsHistory.length - 1][metricKey]
            const initialValue = metricsHistory[0][metricKey]
            const change = finalValue - initialValue
            
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + Object.keys(metricLabels).indexOf(key) * 0.1 }}
                className="flex items-center space-x-3 bg-[#4C5C41]/10 rounded-lg px-4 py-2 border border-[#4C5C41]/20"
              >
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: metricColors[metricKey] }}
                />
                <div>
                  <div className="text-[#1E2207] font-semibold text-sm">{label}</div>
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="text-[#1E2207]/70">{finalValue}</span>
                    <span className={`font-bold ${change >= 0 ? 'text-[#568D88]' : 'text-[#641400]'}`}>
                      ({change >= 0 ? '+' : ''}{change})
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default MetricsChart