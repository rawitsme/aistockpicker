import type { AIAnalysis, AnalysisRequest, StockData, ApiResponse } from '../types'

const OPENAI_API_BASE = 'https://api.openai.com/v1'

interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string
    }
  }>
  error?: {
    message: string
    type: string
  }
}

export class OpenAIService {
  private static apiKey: string | null = null

  static setApiKey(key: string) {
    this.apiKey = key
  }

  private static async makeRequest(messages: OpenAIMessage[]): Promise<ApiResponse<string>> {
    if (!this.apiKey) {
      return {
        success: false,
        error: 'OpenAI API key not configured. Please set your API key in environment variables.'
      }
    }

    try {
      const response = await fetch(`${OPENAI_API_BASE}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini', // Using gpt-4o-mini for cost efficiency
          messages: messages,
          temperature: 0.7,
          max_tokens: 1000
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`)
      }

      const data: OpenAIResponse = await response.json()
      
      if (data.error) {
        throw new Error(data.error.message)
      }

      const content = data.choices[0]?.message?.content
      if (!content) {
        throw new Error('No response content from OpenAI')
      }

      return {
        success: true,
        data: content
      }

    } catch (error) {
      console.error('OpenAI API error:', error)
      
      let errorMessage = 'Failed to get AI analysis'
      if (error instanceof Error) {
        errorMessage = error.message
        
        // Provide helpful guidance for common errors
        if (errorMessage.includes('quota')) {
          errorMessage += '\n\n💡 Please check: https://platform.openai.com/account/billing\n- Ensure you have billing information set up\n- Check your usage limits\n- Verify your payment method is active'
        } else if (errorMessage.includes('Incorrect API key')) {
          errorMessage += '\n\n💡 Please verify your OpenAI API key is correct and active'
        }
      }
      
      return {
        success: false,
        error: errorMessage
      }
    }
  }

  private static buildAnalysisPrompt(request: AnalysisRequest, stockData?: StockData): string {
    const { ticker, market, timeframe, conditions } = request
    
    let prompt = `As a professional stock market analyst, analyze the trading strategy for ${ticker} (${market.name} market) on a ${timeframe.name} timeframe.

Current Stock Information:
- Ticker: ${ticker}
- Market: ${market.name}
- Timeframe: ${timeframe.name}`

    if (stockData) {
      prompt += `
- Current Price: $${stockData.price}
- Price Change: ${stockData.change >= 0 ? '+' : ''}$${stockData.change} (${stockData.changePercent.toFixed(2)}%)
- Volume: ${stockData.volume?.toLocaleString() || 'N/A'}`
    }

    if (conditions.length > 0) {
      prompt += `

Strategy Conditions:
${conditions.map((condition, index) => 
  `${index + 1}. ${condition.indicator} ${condition.operator} ${condition.value}`
).join('\n')}`
    }

    prompt += `

Please provide a comprehensive analysis in the following JSON format:
{
  "summary": "Brief analysis summary (2-3 sentences)",
  "direction": "Bullish|Bearish|Neutral",
  "targetPrice": number (optional),
  "confidence": number (0.0 to 1.0),
  "sentiment": "Detailed sentiment analysis and market outlook",
  "discoveredIndicators": ["indicator1", "indicator2", "indicator3"],
  "strategyRecommendations": ["recommendation1", "recommendation2", "recommendation3"]
}

Focus on:
1. Technical analysis based on the conditions provided
2. Market sentiment and momentum
3. Risk assessment and confidence level
4. Actionable trading recommendations
5. Key technical indicators that support your analysis

Provide realistic price targets and confidence levels based on current market conditions and technical analysis.`

    return prompt
  }

  private static buildDiscoveryPrompt(ticker: string, market: { name: string }, timeframe: { name: string }): string {
    return `As a professional trading strategist, discover and recommend optimal trading strategies for ${ticker} (${market.name} market) on a ${timeframe.name} timeframe.

Please analyze the stock and discover:
1. The most effective technical indicators for this stock
2. Optimal entry/exit conditions
3. Risk management strategies
4. Market patterns and trends

Provide your analysis in the following JSON format:
{
  "summary": "Overview of discovered trading opportunities",
  "direction": "Bullish|Bearish|Neutral",
  "targetPrice": number (optional),
  "confidence": number (0.0 to 1.0),
  "sentiment": "Market sentiment and trend analysis",
  "discoveredIndicators": ["Most relevant indicators for this stock"],
  "strategyRecommendations": ["Specific actionable strategies"]
}

Focus on:
- Historical performance patterns
- Volatility characteristics
- Optimal technical indicators for this specific stock
- Entry/exit timing strategies
- Risk management approaches
- Current market environment impact`
  }

  private static parseAIResponse(content: string): AIAnalysis {
    try {
      // Try to extract JSON from the response
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0])
        
        // Validate and normalize the response
        return {
          summary: parsed.summary || 'AI analysis completed',
          direction: ['Bullish', 'Bearish', 'Neutral'].includes(parsed.direction) ? parsed.direction : 'Neutral',
          targetPrice: typeof parsed.targetPrice === 'number' ? parsed.targetPrice : undefined,
          confidence: Math.max(0, Math.min(1, parsed.confidence || 0.5)),
          sentiment: parsed.sentiment || 'Market sentiment analysis',
          discoveredIndicators: Array.isArray(parsed.discoveredIndicators) ? parsed.discoveredIndicators : [],
          strategyRecommendations: Array.isArray(parsed.strategyRecommendations) ? parsed.strategyRecommendations : []
        }
      }
    } catch (error) {
      console.warn('Failed to parse AI response as JSON:', error)
    }

    // Fallback: extract information from natural language response
    const direction = content.toLowerCase().includes('bullish') ? 'Bullish' :
                     content.toLowerCase().includes('bearish') ? 'Bearish' : 'Neutral'
    
    return {
      summary: content.substring(0, 200) + '...',
      direction: direction as 'Bullish' | 'Bearish' | 'Neutral',
      confidence: 0.6,
      sentiment: content,
      discoveredIndicators: ['Technical Analysis'],
      strategyRecommendations: ['Review the full analysis for detailed recommendations']
    }
  }

  static async analyzeStrategy(request: AnalysisRequest, stockData?: StockData): Promise<ApiResponse<AIAnalysis>> {
    const systemMessage: OpenAIMessage = {
      role: 'system',
      content: 'You are a professional stock market analyst with expertise in technical analysis, fundamental analysis, and trading strategies. Provide accurate, data-driven investment insights.'
    }

    const userMessage: OpenAIMessage = {
      role: 'user',
      content: this.buildAnalysisPrompt(request, stockData)
    }

    const response = await this.makeRequest([systemMessage, userMessage])
    
    if (!response.success) {
      return {
        success: false,
        error: response.error
      }
    }

    try {
      const analysis = this.parseAIResponse(response.data!)
      
      return {
        success: true,
        data: analysis
      }
    } catch (error) {
      return {
        success: false,
        error: 'Failed to parse AI analysis response'
      }
    }
  }

  static async discoverStrategies(ticker: string, market: { name: string }, timeframe: { name: string }): Promise<ApiResponse<AIAnalysis>> {
    const systemMessage: OpenAIMessage = {
      role: 'system',
      content: 'You are an expert trading strategist specializing in discovering optimal trading strategies for individual stocks. Focus on technical analysis and market patterns.'
    }

    const userMessage: OpenAIMessage = {
      role: 'user',
      content: this.buildDiscoveryPrompt(ticker, market, timeframe)
    }

    const response = await this.makeRequest([systemMessage, userMessage])
    
    if (!response.success) {
      return {
        success: false,
        error: response.error
      }
    }

    try {
      const analysis = this.parseAIResponse(response.data!)
      
      return {
        success: true,
        data: analysis
      }
    } catch (error) {
      return {
        success: false,
        error: 'Failed to parse strategy discovery response'
      }
    }
  }

  // Mock analysis for development/testing
  static generateMockAnalysis(ticker: string): AIAnalysis {
    const directions: ('Bullish' | 'Bearish' | 'Neutral')[] = ['Bullish', 'Bearish', 'Neutral']
    const direction = directions[Math.floor(Math.random() * directions.length)]
    
    return {
      summary: `Based on technical analysis, ${ticker} shows ${direction.toLowerCase()} signals with moderate volatility and trending patterns.`,
      direction,
      targetPrice: direction === 'Bullish' ? 180 : direction === 'Bearish' ? 120 : undefined,
      confidence: 0.6 + Math.random() * 0.3, // Random confidence between 0.6-0.9
      sentiment: `${direction} outlook driven by technical indicators and market momentum. Volume patterns suggest ${direction.toLowerCase()} sentiment among traders.`,
      discoveredIndicators: ['RSI Momentum', 'Moving Average Crossover', 'Volume Analysis', 'Support/Resistance Levels'],
      strategyRecommendations: [
        direction === 'Bullish' ? 'Consider long positions on pullbacks' : 'Consider protective stops',
        'Monitor volume for confirmation signals',
        'Review key support and resistance levels'
      ]
    }
  }
} 