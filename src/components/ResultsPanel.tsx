import type { StockData, AIAnalysis } from '../types'

interface ResultsPanelProps {
  stockData: StockData | null
  aiAnalysis: AIAnalysis | null
  isLoading: boolean
  error: string | null
}

export default function ResultsPanel({ stockData, aiAnalysis, isLoading, error }: ResultsPanelProps) {
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center">
          <div className="text-red-600 text-2xl mr-3">⚠️</div>
          <div>
            <h3 className="text-lg font-medium text-red-800">Error</h3>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <div className="ml-4 text-lg text-gray-600">Analyzing stock strategy...</div>
        </div>
      </div>
    )
  }

  if (!stockData && !aiAnalysis) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-lg font-medium text-gray-600 mb-2">Ready for Analysis</h3>
          <p className="text-gray-500">
            Enter a stock ticker and configure your strategy conditions to get started.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stock Data Card */}
      {stockData && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            📈 {stockData.ticker} Stock Data
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-sm font-medium text-blue-600 mb-1">Current Price</div>
              <div className="text-2xl font-bold text-blue-900">
                ${stockData.price.toFixed(2)}
              </div>
            </div>
            
            <div className={`p-4 rounded-lg ${stockData.change >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
              <div className={`text-sm font-medium mb-1 ${stockData.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                Price Change
              </div>
              <div className={`text-2xl font-bold ${stockData.change >= 0 ? 'text-green-900' : 'text-red-900'}`}>
                {stockData.change >= 0 ? '+' : ''}${stockData.change.toFixed(2)}
                <span className="text-sm ml-2">
                  ({stockData.change >= 0 ? '+' : ''}{stockData.changePercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          </div>

          {stockData.volume && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Volume:</span>
                <span className="font-medium">{stockData.volume.toLocaleString()}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* AI Analysis Card */}
      {aiAnalysis && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🤖 AI Strategy Analysis
          </h2>

          {/* Direction & Confidence */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className={`p-4 rounded-lg ${
              aiAnalysis.direction === 'Bullish' ? 'bg-green-50' : 
              aiAnalysis.direction === 'Bearish' ? 'bg-red-50' : 'bg-yellow-50'
            }`}>
              <div className="text-sm font-medium text-gray-600 mb-1">Market Direction</div>
              <div className={`text-xl font-bold ${
                aiAnalysis.direction === 'Bullish' ? 'text-green-900' : 
                aiAnalysis.direction === 'Bearish' ? 'text-red-900' : 'text-yellow-900'
              }`}>
                {aiAnalysis.direction === 'Bullish' ? '📈' : 
                 aiAnalysis.direction === 'Bearish' ? '📉' : '➡️'} {aiAnalysis.direction}
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-sm font-medium text-purple-600 mb-1">Confidence</div>
              <div className="text-xl font-bold text-purple-900">
                {(aiAnalysis.confidence * 100).toFixed(0)}%
              </div>
              <div className="w-full bg-purple-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-purple-600 h-2 rounded-full" 
                  style={{ width: `${aiAnalysis.confidence * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Target Price */}
          {aiAnalysis.targetPrice && (
            <div className="mb-6 p-4 bg-indigo-50 rounded-lg">
              <div className="text-sm font-medium text-indigo-600 mb-1">Target Price</div>
              <div className="text-2xl font-bold text-indigo-900">
                ${aiAnalysis.targetPrice.toFixed(2)}
              </div>
            </div>
          )}

          {/* Summary */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">📋 Analysis Summary</h3>
            <p className="text-gray-700 leading-relaxed">{aiAnalysis.summary}</p>
          </div>

          {/* Sentiment */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">💭 Market Sentiment</h3>
            <p className="text-gray-700 leading-relaxed">{aiAnalysis.sentiment}</p>
          </div>

          {/* Discovered Indicators */}
          {aiAnalysis.discoveredIndicators && aiAnalysis.discoveredIndicators.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">🔍 Key Indicators</h3>
              <div className="flex flex-wrap gap-2">
                {aiAnalysis.discoveredIndicators.map((indicator, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full"
                  >
                    {indicator}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Strategy Recommendations */}
          {aiAnalysis.strategyRecommendations && aiAnalysis.strategyRecommendations.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">💡 Strategy Recommendations</h3>
              <ul className="space-y-2">
                {aiAnalysis.strategyRecommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2 mt-1">✓</span>
                    <span className="text-gray-700">{recommendation}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
} 