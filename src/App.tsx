import React, { useState } from 'react'
import { useGameState } from './hooks/useGameState'
import GameStartScreen from './components/GameStartScreen'
import MetricsDashboard from './components/MetricsDashboard'
import DecisionCard from './components/DecisionCard'
import DecisionResult from './components/DecisionResult'
import GameEnding from './components/GameEnding'

const App: React.FC = () => {
  const [gameStarted, setGameStarted] = useState(false)
  const { 
    gameState, 
    makeDecision, 
    continueToNext,
    resetGame, 
    getCurrentDecisionPoint, 
    getProgress,
    gameData 
  } = useGameState()

  const currentDecision = getCurrentDecisionPoint()

  // 游戏开始界面
  if (!gameStarted) {
    return (
      <GameStartScreen
        onStartGame={() => setGameStarted(true)}
        gameTitle={gameData.gameTitle}
        gameDescription={gameData.gameDescription}
      />
    )
  }

  // 游戏结束界面
  if (gameState.gamePhase === 'ended' && gameState.currentEnding) {
    return (
      <GameEnding
        ending={gameState.currentEnding}
        finalMetrics={gameState.metrics}
        selectedChoices={gameState.selectedChoices}
        metricsHistory={gameState.metricsHistory || []}
        gameData={gameData}
        onRestart={() => {
          resetGame()
          setGameStarted(false)
        }}
      />
    )
  }

  // 主游戏界面
  return (
    <div className="min-h-screen bg-[#EDE1D1] pb-20">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid lg:grid-cols-5 gap-8 min-h-[calc(100vh-8rem)]">
          {/* 左侧指标面板 */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* 游戏进度指示器 */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-[#AE8A56]/30 shadow-lg">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[#568D88] font-semibold text-sm">任务进度</span>
                  <span className="text-[#1E2207] font-bold">
                    {gameState.currentDecisionPoint + 1}/{gameData.decisionPoints.length}
                  </span>
                </div>
                <div className="w-full bg-[#4C5C41]/20 rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#568D88] to-[#4C5C41] transition-all duration-1000 ease-out"
                    style={{ width: `${getProgress()}%` }}
                  />
                </div>
              </div>

              {/* 指标面板 */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-[#AE8A56]/30 shadow-lg">
                <MetricsDashboard metrics={gameState.metrics} />
              </div>

              {/* 游戏提示 */}
              <div className="bg-[#4C5C41]/10 backdrop-blur-sm rounded-xl p-4 border border-[#4C5C41]/30">
                <h3 className="text-[#4C5C41] font-semibold mb-3 flex items-center">
                  <span className="mr-2">💡</span>
                  游戏提示
                </h3>
                <div className="text-[#1E2207]/70 text-sm space-y-2">
                  <p>• 仔细阅读背景故事</p>
                  <p>• 每个决策都至关重要</p>
                  <p>• 指标变化影响最终结局</p>
                  <p>• 勇敢做出你的选择</p>
                </div>
              </div>

              {/* 重新开始按钮 */}
              <button
                onClick={() => {
                  resetGame()
                  setGameStarted(false)
                }}
                className="w-full py-3 bg-gradient-to-r from-[#641400] to-[#641400]/80 hover:from-[#641400]/90 hover:to-[#641400]/70 text-[#EDE1D1] font-semibold rounded-xl transition-all duration-300 border border-[#641400]/50 hover:border-[#641400]/70 shadow-lg"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>🔄</span>
                  <span>重新开始</span>
                </span>
              </button>
            </div>
          </div>

          {/* 右侧主游戏区域 */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-center min-h-[600px]">
              {gameState.showingResult ? (
                <DecisionResult
                  selectedOption={gameState.lastSelectedOption!}
                  impact={gameState.lastDecisionImpact!}
                  newMetrics={gameState.metrics}
                  onContinue={continueToNext}
                  currentStep={gameState.currentDecisionPoint + 1}
                  totalSteps={gameData.decisionPoints.length}
                />
              ) : currentDecision ? (
                <DecisionCard
                  decisionPoint={currentDecision}
                  onDecision={makeDecision}
                  currentStep={gameState.currentDecisionPoint + 1}
                  totalSteps={gameData.decisionPoints.length}
                />
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-6 animate-pulse">⚡</div>
                  <h2 className="text-3xl font-bold text-[#1E2207] mb-4">
                    <span className="bg-gradient-to-r from-[#568D88] to-[#4C5C41] bg-clip-text text-transparent">
                      系统准备中...
                    </span>
                  </h2>
                  <p className="text-[#1E2207]/60 text-lg">
                    正在加载下一个决策场景
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 底部游戏信息 */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-30">
        <div className="bg-white/80 backdrop-blur-md rounded-full px-6 py-2 border border-[#AE8A56]/30 shadow-lg">
          <p className="text-[#1E2207]/60 text-xs font-medium">
            蓝色光标AI转型模拟器 v2.0 | 基于真实商业案例
          </p>
        </div>
      </div>
    </div>
  )
}

export default App