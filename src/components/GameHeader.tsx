import React from 'react'

interface GameHeaderProps {
  title: string
  description: string
  progress: number
}

const GameHeader: React.FC<GameHeaderProps> = ({ title, description, progress }) => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 rounded-t-xl">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">🏢</div>
            <div>
              <h1 className="text-2xl font-bold">{title}</h1>
              <p className="text-blue-100 text-sm">{description}</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-sm text-blue-100 mb-1">游戏进度</div>
            <div className="text-lg font-semibold">{Math.round(progress)}%</div>
          </div>
        </div>
        
        {/* 进度条 */}
        <div className="w-full bg-blue-500 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-white rounded-full h-2 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default GameHeader