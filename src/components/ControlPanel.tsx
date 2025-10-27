import { useState } from 'react'
import type { AnalysisRequest, Market, Timeframe, StrategyCondition } from '../types'

interface ControlPanelProps {
  onAnalyze: (request: AnalysisRequest) => void
  onDiscover?: (ticker: string, market: { name: string }, timeframe: { name: string }) => void
  isLoading: boolean
}

const MARKETS: Market[] = [
  { code: 'US', name: 'United States', suffix: '' },
  { code: 'IN', name: 'India', suffix: '.NS' }
]

const TIMEFRAMES: Timeframe[] = [
  { code: '1m', name: '1 Minute', interval: '1m' },
  { code: '5m', name: '5 Minutes', interval: '5m' },
  { code: '15m', name: '15 Minutes', interval: '15m' },
  { code: '1h', name: '1 Hour', interval: '1h' },
  { code: '1d', name: '1 Day', interval: '1d' },
  { code: '1wk', name: '1 Week', interval: '1wk' }
]

const INDICATORS = [
  'RSI', 'MACD', 'Moving Average', 'Bollinger Bands', 'Volume', 'Stochastic', 
  'Williams %R', 'CCI', 'ADX', 'Fibonacci'
]

const OPERATORS = ['>', '<', '>=', '<=', '=', 'crosses above', 'crosses below']

export default function ControlPanel({ onAnalyze, onDiscover, isLoading }: ControlPanelProps) {
  const [ticker, setTicker] = useState('')
  const [selectedMarket, setSelectedMarket] = useState<Market>(MARKETS[0])
  const [selectedTimeframe, setSelectedTimeframe] = useState<Timeframe>(TIMEFRAMES[4])
  const [conditions, setConditions] = useState<StrategyCondition[]>([])

  const addCondition = () => {
    const newCondition: StrategyCondition = {
      id: Date.now().toString(),
      indicator: INDICATORS[0],
      operator: OPERATORS[0],
      value: 0
    }
    setConditions([...conditions, newCondition])
  }

  const updateCondition = (id: string, field: keyof StrategyCondition, value: any) => {
    setConditions(conditions.map(condition => 
      condition.id === id ? { ...condition, [field]: value } : condition
    ))
  }

  const removeCondition = (id: string) => {
    setConditions(conditions.filter(condition => condition.id !== id))
  }

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault()
    if (!ticker.trim()) {
      alert('Please enter a stock ticker')
      return
    }

    const request: AnalysisRequest = {
      ticker: ticker.toUpperCase().trim(),
      market: selectedMarket,
      timeframe: selectedTimeframe,
      conditions
    }

    onAnalyze(request)
  }

  const handleDiscover = () => {
    if (!ticker.trim()) {
      alert('Please enter a stock ticker')
      return
    }

    if (onDiscover) {
      onDiscover(ticker.toUpperCase().trim(), selectedMarket, selectedTimeframe)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">📊 Analysis Setup</h2>
      
      <div className="space-y-6">
        {/* Stock Ticker Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Stock Ticker
          </label>
          <input
            type="text"
            value={ticker}
            onChange={(e) => setTicker(e.target.value)}
            placeholder="e.g., AAPL, TSLA, RELIANCE"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        {/* Market Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Market
          </label>
          <select
            value={selectedMarket.code}
            onChange={(e) => setSelectedMarket(MARKETS.find(m => m.code === e.target.value)!)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {MARKETS.map(market => (
              <option key={market.code} value={market.code}>
                {market.name}
              </option>
            ))}
          </select>
        </div>

        {/* Timeframe Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Timeframe
          </label>
          <select
            value={selectedTimeframe.code}
            onChange={(e) => setSelectedTimeframe(TIMEFRAMES.find(t => t.code === e.target.value)!)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {TIMEFRAMES.map(timeframe => (
              <option key={timeframe.code} value={timeframe.code}>
                {timeframe.name}
              </option>
            ))}
          </select>
        </div>

        {/* Quick Discovery Button */}
        {onDiscover && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
            <h3 className="text-sm font-medium text-purple-800 mb-2">🔍 Quick Strategy Discovery</h3>
            <p className="text-xs text-purple-600 mb-3">
              Let AI discover optimal trading strategies for your stock automatically
            </p>
            <button
              type="button"
              onClick={handleDiscover}
              disabled={isLoading || !ticker.trim()}
              className="w-full py-2 px-4 bg-purple-600 text-white font-medium rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Discovering...
                </div>
              ) : (
                '✨ Discover Strategies'
              )}
            </button>
          </div>
        )}

        {/* Strategy Conditions */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="block text-sm font-medium text-gray-700">
              Custom Strategy Conditions
            </label>
            <button
              type="button"
              onClick={addCondition}
              className="px-3 py-1 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              + Add Condition
            </button>
          </div>

          {conditions.length === 0 ? (
            <div className="text-sm text-gray-500 italic p-3 bg-gray-50 rounded-md">
              No custom conditions added. Use "Quick Discovery" or add conditions manually to define your strategy.
            </div>
          ) : (
            <div className="space-y-3">
              {conditions.map((condition) => (
                <div key={condition.id} className="flex gap-2 items-center p-3 bg-gray-50 rounded-md">
                  <select
                    value={condition.indicator}
                    onChange={(e) => updateCondition(condition.id, 'indicator', e.target.value)}
                    className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    {INDICATORS.map(indicator => (
                      <option key={indicator} value={indicator}>{indicator}</option>
                    ))}
                  </select>
                  
                  <select
                    value={condition.operator}
                    onChange={(e) => updateCondition(condition.id, 'operator', e.target.value)}
                    className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    {OPERATORS.map(operator => (
                      <option key={operator} value={operator}>{operator}</option>
                    ))}
                  </select>
                  
                  <input
                    type="number"
                    value={condition.value}
                    onChange={(e) => updateCondition(condition.id, 'value', parseFloat(e.target.value) || 0)}
                    placeholder="Value"
                    className="w-20 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  
                  <button
                    type="button"
                    onClick={() => removeCondition(condition.id)}
                    className="px-2 py-1 text-red-500 hover:text-red-700 focus:outline-none"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Analyze Button */}
        <form onSubmit={handleAnalyze}>
          <button
            type="submit"
            disabled={isLoading || !ticker.trim()}
            className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Analyzing...
              </div>
            ) : (
              '🔍 Analyze Strategy'
            )}
          </button>
        </form>

        {/* Help Text */}
        <div className="text-xs text-gray-500 space-y-1">
          <p>💡 <strong>Tip:</strong> Start with "Quick Discovery" to let AI find the best strategies automatically.</p>
          <p>🎯 Or add custom conditions to test your own trading ideas.</p>
        </div>
      </div>
    </div>
  )
} 