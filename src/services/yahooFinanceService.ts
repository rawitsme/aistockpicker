import type { StockData, Market, ApiResponse } from '../types'

const CORS_PROXY = 'https://cors-anywhere.herokuapp.com/'
const YAHOO_FINANCE_BASE = 'https://query1.finance.yahoo.com/v8/finance/chart/'

interface YahooFinanceResponse {
  chart: {
    result: Array<{
      meta: {
        symbol: string
        regularMarketPrice: number
        previousClose: number
        currency: string
        marketState: string
      }
      indicators: {
        quote: Array<{
          volume: number[]
          close: number[]
          high: number[]
          low: number[]
          open: number[]
        }>
      }
      timestamp: number[]
    }>
    error?: any
  }
}

export class YahooFinanceService {
  private static formatTicker(ticker: string, market: Market): string {
    // Add market suffix for Indian stocks
    if (market.code === 'IN' && !ticker.includes('.')) {
      return `${ticker}.NS`
    }
    return ticker
  }

  private static async fetchWithProxy(url: string): Promise<Response> {
    // Try direct fetch first (for localhost development)
    try {
      const response = await fetch(url)
      if (response.ok) {
        return response
      }
    } catch (error) {
      // CORS error, fall back to proxy
    }

    // Use CORS proxy
    const proxyUrl = `${CORS_PROXY}${url}`
    
    try {
      return await fetch(proxyUrl, {
        headers: {
          'X-Requested-With': 'XMLHttpRequest'
        }
      })
    } catch (error) {
      throw new Error(`Failed to fetch data: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  static async getStockData(ticker: string, market: Market): Promise<ApiResponse<StockData>> {
    try {
      const formattedTicker = this.formatTicker(ticker, market)
      const url = `${YAHOO_FINANCE_BASE}${formattedTicker}?interval=1d&range=1d`
      
      console.log(`Fetching stock data for: ${formattedTicker}`)
      
      const response = await this.fetchWithProxy(url)
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const data: YahooFinanceResponse = await response.json()
      
      if (data.chart.error) {
        throw new Error(data.chart.error.description || 'Yahoo Finance API error')
      }

      const result = data.chart.result[0]
      if (!result) {
        throw new Error('No data found for the specified ticker')
      }

      const meta = result.meta
      const currentPrice = meta.regularMarketPrice
      const previousClose = meta.previousClose
      const change = currentPrice - previousClose
      const changePercent = (change / previousClose) * 100

      // Get volume from indicators if available
      let volume: number | undefined
      if (result.indicators?.quote?.[0]?.volume) {
        const volumes = result.indicators.quote[0].volume
        volume = volumes[volumes.length - 1] // Latest volume
      }

      const stockData: StockData = {
        ticker: ticker.toUpperCase(),
        price: currentPrice,
        change: change,
        changePercent: changePercent,
        volume: volume,
        timestamp: new Date().toISOString()
      }

      return {
        success: true,
        data: stockData
      }

    } catch (error) {
      console.error('Error fetching stock data:', error)
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch stock data'
      }
    }
  }

  // Alternative endpoint for basic quote data
  static async getQuickQuote(ticker: string, market: Market): Promise<ApiResponse<StockData>> {
    try {
      const formattedTicker = this.formatTicker(ticker, market)
      
      // Use Yahoo Finance quote endpoint
      const url = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${formattedTicker}`
      
      const response = await this.fetchWithProxy(url)
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()
      
      if (!data.quoteResponse?.result?.[0]) {
        throw new Error('No quote data found')
      }

      const quote = data.quoteResponse.result[0]
      
      const stockData: StockData = {
        ticker: ticker.toUpperCase(),
        price: quote.regularMarketPrice || quote.price || 0,
        change: quote.regularMarketChange || 0,
        changePercent: quote.regularMarketChangePercent || 0,
        volume: quote.regularMarketVolume,
        marketCap: quote.marketCap,
        timestamp: new Date().toISOString()
      }

      return {
        success: true,
        data: stockData
      }

    } catch (error) {
      console.error('Error fetching quick quote:', error)
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch quote data'
      }
    }
  }

  // Mock data for development/testing
  static generateMockData(ticker: string): StockData {
    const basePrice = 100 + Math.random() * 400 // Random price between 100-500
    const change = (Math.random() - 0.5) * 20 // Random change between -10 to +10
    const changePercent = (change / basePrice) * 100
    
    return {
      ticker: ticker.toUpperCase(),
      price: parseFloat(basePrice.toFixed(2)),
      change: parseFloat(change.toFixed(2)),
      changePercent: parseFloat(changePercent.toFixed(2)),
      volume: Math.floor(Math.random() * 50000000), // Random volume
      timestamp: new Date().toISOString()
    }
  }
} 