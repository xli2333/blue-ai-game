import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface GameStartScreenProps {
  onStartGame: () => void
  gameTitle: string
  gameDescription: string
}

const GameStartScreen: React.FC<GameStartScreenProps> = ({ 
  onStartGame, 
  gameDescription 
}) => {
  const [showStartButton, setShowStartButton] = useState(false)
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, delay: number}>>([])

  useEffect(() => {
    // 生成粒子数据
    const newParticles = Array.from({length: 20}, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3
    }))
    setParticles(newParticles)

    const timer = setTimeout(() => {
      setShowStartButton(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-[#EDE1D1] flex items-center justify-center relative overflow-hidden">
      {/* 林间书房风格粒子效果 */}
      <div className="absolute inset-0">
        <AnimatePresence>
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute w-2 h-2 bg-[#568D88]/40 rounded-full"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.2, 1],
                x: [0, Math.sin(particle.id) * 30, 0],
                y: [0, Math.cos(particle.id) * 30, 0]
              }}
              transition={{
                duration: 6 + Math.random() * 2,
                repeat: Infinity,
                delay: particle.delay,
                ease: "easeInOut"
              }}
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* 主内容 */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, type: "spring", stiffness: 100 }}
          className="mb-12"
        >
          <motion.div 
            animate={{ 
              textShadow: [
                "0 0 15px rgba(86, 141, 136, 0.4)",
                "0 0 25px rgba(76, 92, 65, 0.5)",
                "0 0 15px rgba(86, 141, 136, 0.4)"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-7xl md:text-9xl font-bold mb-8 tracking-wider"
          >
            <span className="bg-gradient-to-r from-[#568D88] via-[#4C5C41] to-[#AE8A56] bg-clip-text text-transparent">
              蓝色光标
            </span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-3xl md:text-5xl font-bold mb-6 tracking-wide"
          >
            <span className="bg-gradient-to-r from-[#4C5C41] via-[#641400] to-[#568D88] bg-clip-text text-transparent">
              AI转型模拟器
            </span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-[#1E2207]/80 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed"
          >
            {gameDescription}
          </motion.div>
        </motion.div>

        {/* 特色展示 */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {[
            { icon: "🎯", title: "5个关键决策", desc: "从ChatGPT冲击到未来展开", color: "from-[#568D88]/10 to-[#4C5C41]/10" },
            { icon: "📊", title: "4维指标评估", desc: "市值、创新、活力、风险系统", color: "from-[#4C5C41]/10 to-[#641400]/10" },
            { icon: "🏆", title: "多重结局", desc: "你的选择将决定最终命运", color: "from-[#641400]/10 to-[#AE8A56]/10" }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4 + index * 0.2, type: "spring" }}
              whileHover={{ scale: 1.05, y: -10 }}
              className={`bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-[#AE8A56]/30 shadow-lg bg-gradient-to-br ${feature.color}`}
            >
              <motion.div 
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-5xl mb-4"
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-[#1E2207] font-bold mb-3 text-xl tracking-wider">{feature.title}</h3>
              <p className="text-[#1E2207]/70 text-base leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* 开始按钮 */}
        <AnimatePresence>
          {showStartButton && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <motion.button
                onClick={onStartGame}
                whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(86, 141, 136, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-16 py-8 bg-[#568D88] hover:bg-[#568D88]/90 text-[#EDE1D1] text-2xl font-bold rounded-3xl shadow-2xl border border-[#AE8A56]/50 game-button backdrop-blur-sm overflow-hidden"
              >
                <motion.span 
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="relative z-10 flex items-center justify-center space-x-4 tracking-wider"
                >
                  <span>开始你的转型之旅</span>
                  <motion.span 
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-3xl"
                  >
                    🌿
                  </motion.span>
                </motion.span>
                
                {/* 按钮内部光效 */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#AE8A56]/20 via-[#568D88]/20 to-[#4C5C41]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </motion.button>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-[#1E2207]/70 text-lg mt-6 tracking-wide"
              >
                点击开始，体验AI时代的战略决策
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 装饰元素 */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex space-x-3">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.4
                }}
                className="w-3 h-3 bg-gradient-to-r from-[#568D88] to-[#AE8A56] rounded-full shadow-lg"
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* 背景纹理 */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(86, 141, 136, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(174, 138, 86, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}
      />
      
      {/* 渐变叠加 */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#4C5C41]/10 via-transparent to-[#568D88]/10 pointer-events-none" />
    </div>
  )
}

export default GameStartScreen