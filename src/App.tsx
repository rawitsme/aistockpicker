import { useState, useEffect } from 'react'
import ControlPanel from './components/ControlPanel'
import ResultsPanel from './components/ResultsPanel'
import type { StockData, AIAnalysis, AnalysisRequest } from './types'
import { YahooFinanceService } from './services/yahooFinanceService'
import { OpenAIService } from './services/openaiService'
import './App.css'

function App() {
  const [stockData, setStockData] = useState<StockData | null>(null)
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Initialize OpenAI service with API key
  useEffect(() => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY
    if (apiKey) {
      OpenAIService.setApiKey(apiKey)
    } else {
      console.warn('OpenAI API key not found. Set VITE_OPENAI_API_KEY in your .env file.')
    }
  }, [])

  const handleAnalysis = async (request: AnalysisRequest) => {
    setIsLoading(true)
    setError(null)
    setStockData(null)
    setAiAnalysis(null)
    
    try {
      // Step 1: Fetch stock data
      console.log('Fetching stock data for:', request.ticker)
      
      const stockResponse = await YahooFinanceService.getStockData(request.ticker, request.market)
      
      let fetchedStockData: StockData | null = null
      
      if (stockResponse.success && stockResponse.data) {
        fetchedStockData = stockResponse.data
        setStockData(fetchedStockData)
      } else {
        // Fallback to quick quote if main API fails
        console.warn('Primary stock API failed, trying quick quote...')
        const quickQuoteResponse = await YahooFinanceService.getQuickQuote(request.ticker, request.market)
        
        if (quickQuoteResponse.success && quickQuoteResponse.data) {
          fetchedStockData = quickQuoteResponse.data
          setStockData(fetchedStockData)
        } else {
          // Last resort: use mock data for development
          console.warn('All stock APIs failed, using mock data')
          fetchedStockData = YahooFinanceService.generateMockData(request.ticker)
          setStockData(fetchedStockData)
        }
      }

      // Step 2: Get AI analysis
      console.log('Getting AI analysis...')
      
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY
      
      if (!apiKey) {
        // Use mock AI analysis if no API key
        console.warn('No OpenAI API key found, using mock analysis')
        const mockAnalysis = OpenAIService.generateMockAnalysis(request.ticker)
        setAiAnalysis(mockAnalysis)
      } else {
        const aiResponse = await OpenAIService.analyzeStrategy(request, fetchedStockData)
        
        if (aiResponse.success && aiResponse.data) {
          setAiAnalysis(aiResponse.data)
        } else {
          console.warn('AI analysis failed, using mock data:', aiResponse.error)
          const mockAnalysis = OpenAIService.generateMockAnalysis(request.ticker)
          setAiAnalysis(mockAnalysis)
        }
      }
      
    } catch (err) {
      console.error('Analysis error:', err)
      setError(err instanceof Error ? err.message : 'An error occurred during analysis')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDiscovery = async (ticker: string, market: { name: string }, timeframe: { name: string }) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY
      
      if (!apiKey) {
        console.warn('No OpenAI API key found, using mock analysis')
        const mockAnalysis = OpenAIService.generateMockAnalysis(ticker)
        setAiAnalysis(mockAnalysis)
        return
      }

      const discoveryResponse = await OpenAIService.discoverStrategies(ticker, market, timeframe)
      
      if (discoveryResponse.success && discoveryResponse.data) {
        setAiAnalysis(discoveryResponse.data)
      } else {
        throw new Error(discoveryResponse.error || 'Strategy discovery failed')
      }
      
    } catch (err) {
      console.error('Discovery error:', err)
      setError(err instanceof Error ? err.message : 'An error occurred during strategy discovery')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            📈 Stock Strategy Predictor
          </h1>
          <p className="text-lg text-gray-600">
            AI-powered stock analysis using OpenAI and real-time market data
          </p>
          
          {!import.meta.env.VITE_OPENAI_API_KEY && (
            <div className="mt-4 p-3 bg-yellow-100 border border-yellow-400 rounded-md text-yellow-800 text-sm">
              ⚠️ OpenAI API key not configured. Create a <code>.env</code> file with your API key for full functionality.
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <ControlPanel 
              onAnalyze={handleAnalysis}
              onDiscover={handleDiscovery}
              isLoading={isLoading}
            />
          </div>
          
          <div className="space-y-6">
            <ResultsPanel 
              stockData={stockData}
              aiAnalysis={aiAnalysis}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>

        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Powered by OpenAI GPT & Yahoo Finance API</p>
          <p className="mt-1">
            Built with React, TypeScript, and Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
