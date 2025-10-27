# 📘 Stock Strategy Predictor - User Manual

**Version 1.0**  
**Last Updated: October 2024**

---

## Table of Contents

1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Features Overview](#features-overview)
4. [How to Use](#how-to-use)
5. [Understanding Results](#understanding-results)
6. [Best Practices](#best-practices)
7. [Advanced Usage](#advanced-usage)
8. [Troubleshooting](#troubleshooting)
9. [Technical Specifications](#technical-specifications)

---

## Introduction

### What is Stock Strategy Predictor?

Stock Strategy Predictor is an AI-powered web application that helps traders and investors analyze stock market data and discover optimal trading strategies. It combines real-time market data from Yahoo Finance with OpenAI's advanced AI models to provide intelligent market analysis, trading recommendations, and strategy discovery.

### Key Benefits

- 🤖 **AI-Powered Analysis**: Get intelligent insights powered by OpenAI's GPT models
- 📊 **Real-Time Data**: Access live stock prices from Yahoo Finance
- 🎯 **Strategy Discovery**: Automatically discover optimal trading strategies
- 🔧 **Custom Conditions**: Build and test your own technical analysis strategies
- 🌍 **Multi-Market Support**: Analyze stocks from US and Indian markets
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### Who is This For?

- **Day Traders**: Seeking quick technical analysis and entry/exit signals
- **Swing Traders**: Looking for strategy suggestions across different timeframes
- **Investors**: Wanting market sentiment and AI-powered insights
- **Students**: Learning about technical analysis and trading strategies
- **Developers**: Building and testing custom trading strategies

---

## Getting Started

### System Requirements

- **Web Browser**: Chrome, Firefox, Safari, or Edge (latest version)
- **Internet Connection**: Required for real-time data and AI analysis
- **Optional**: OpenAI API key for full AI functionality

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd stock-strategy-predictor
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   
   Create a `.env` file:
   ```bash
   touch .env
   ```
   
   Add your OpenAI API key:
   ```env
   VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
   ```
   
   *Get your API key from: https://platform.openai.com/api-keys*

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open in browser**:
   Navigate to `http://localhost:5173`

### Production Build

To build for production:

```bash
npm run build
npm run preview
```

---

## Features Overview

### 1. **Stock Input Panel**

Located on the left side of the screen. Input fields include:

- **Stock Ticker**: Enter any valid stock symbol (e.g., AAPL, TSLA, MSFT)
- **Market Selection**: Choose between US and Indian markets
- **Timeframe Selection**: From 1-minute to weekly intervals
- **Strategy Conditions**: Build custom technical analysis rules

### 2. **Results Panel**

Located on the right side of the screen. Displays:

- **Stock Data**: Current price, change, volume
- **AI Analysis**: Market direction, confidence, sentiment
- **Target Price**: AI-suggested price targets
- **Indicators**: Key technical indicators
- **Recommendations**: Actionable trading strategies

### 3. **Two Analysis Modes**

#### Quick Discovery
- Automatically discovers optimal strategies
- AI-powered comprehensive analysis
- Perfect for quick insights

#### Custom Analysis
- Build your own technical conditions
- Test specific indicator combinations
- Tailored to your trading style

---

## How to Use

### Method 1: Quick Strategy Discovery

This is the fastest way to get AI-powered analysis.

#### Step-by-Step

1. **Open the application** at `http://localhost:5173`

2. **Enter Stock Ticker**:
   - Type a stock symbol (e.g., `AAPL` for Apple)
   - For Indian stocks: `RELIANCE`, `TCS`, `INFY`

3. **Select Market**:
   - **United States**: For NYSE, NASDAQ stocks
   - **India**: For NSE stocks (automatically adds `.NS` suffix)

4. **Choose Timeframe**:
   - **1 Minute**: Ultra-short term scalping
   - **5 Minutes**: Short-term day trading
   - **15 Minutes**: Intraday swing trades
   - **1 Hour**: Multi-hour positions
   - **1 Day**: Daily swing trading
   - **1 Week**: Weekly position trading

5. **Click "✨ Discover Strategies"** button:
   - Located in the purple gradient box
   - This triggers AI analysis

6. **Wait for Results** (usually 5-10 seconds):
   - Loading animation will appear
   - AI analyzes the stock and discovers strategies

#### Example Usage

```
Ticker: AAPL
Market: United States
Timeframe: 1 Day
Action: Click "Discover Strategies"

Result: AI discovers optimal entry/exit points based on technical indicators
```

---

### Method 2: Custom Strategy Analysis

Build and test your own trading strategies.

#### Step-by-Step

1. **Enter Basic Information** (same as Method 1):
   - Stock ticker
   - Market selection
   - Timeframe selection

2. **Add Custom Conditions**:

   Click **"+ Add Condition"** button

   For each condition, specify:
   - **Indicator**: Select from list (RSI, MACD, Moving Average, etc.)
   - **Operator**: Choose comparison operator (>, <, >=, <=, =, etc.)
   - **Value**: Enter numeric value
   - **Remove**: Click ✕ to delete a condition

3. **Build Multiple Conditions**:
   - Add as many conditions as needed
   - Conditions work together (AND logic)
   - Example: "RSI > 70" AND "Volume > 1000000"

4. **Click "🔍 Analyze Strategy"** button:
   - Located at the bottom
   - Analyzes your custom conditions

#### Example Custom Strategy

**Goal**: Find stocks with overbought RSI and high volume

```
Conditions:
1. RSI > 70
2. Volume > 1000000
3. Moving Average crosses above

Analysis: Stock shows bearish signals - potential short opportunity
```

---

### Understanding Available Indicators

The app supports these technical indicators:

| Indicator | Description | Common Values |
|-----------|-------------|---------------|
| **RSI** | Relative Strength Index (momentum) | 0-100 (overbought: >70, oversold: <30) |
| **MACD** | Moving Average Convergence Divergence | Positive/negative crossovers |
| **Moving Average** | Price trend indicator | 50, 100, 200-day averages |
| **Bollinger Bands** | Volatility indicator | Breakout detection |
| **Volume** | Trading activity | Relative volume comparison |
| **Stochastic** | Momentum oscillator | 0-100 (similar to RSI) |
| **Williams %R** | Momentum indicator | -100 to 0 |
| **CCI** | Commodity Channel Index | Trend strength |
| **ADX** | Average Directional Index | Trend strength (0-100) |
| **Fibonacci** | Support/resistance levels | Retracement levels |

#### Common Operators

- **>`**: Greater than
- **<**`: Less than
- **>=**`: Greater than or equal
- **<=**`: Less than or equal
- **=**`: Equal to
- **crosses above**: Price crosses above indicator
- **crosses below**: Price crosses below indicator

---

## Understanding Results

### Stock Data Card

Displays real-time stock information:

#### Current Price
- The latest trading price
- Color-coded display (blue)

#### Price Change
- Absolute dollar change from previous close
- Percentage change
- Color-coded:
  - **Green**: Positive change (gains)
  - **Red**: Negative change (losses)

#### Volume
- Number of shares traded
- Helps gauge market interest
- High volume confirms price movements

### AI Analysis Card

Provides comprehensive AI-powered insights:

#### Market Direction
Three possible outcomes:

1. **📈 Bullish**: Upward trend expected
   - Green background
   - Buying opportunity suggested
   - Price target higher than current

2. **📉 Bearish**: Downward trend expected
   - Red background
   - Selling/short opportunity
   - Price target lower than current

3. **➡️ Neutral**: Sideways movement
   - Yellow background
   - Wait-and-see approach
   - Range-bound trading

#### Confidence Level
- Percentage showing AI's certainty
- 0-100% scale
- Visual progress bar
- Higher confidence = stronger signal

**Confidence Interpretations**:
- **80-100%**: Very strong signal (high conviction)
- **60-79%**: Strong signal (good conviction)
- **40-59%**: Moderate signal (mixed signals)
- **Below 40%**: Weak signal (uncertain)

#### Target Price
- AI-suggested price target
- Based on technical analysis
- Example: Current price $150, Target $165 (10% upside)
- Use for position sizing and risk management

#### Analysis Summary
- 2-3 sentence overview
- Key findings at a glance
- Perfect for quick decisions

#### Market Sentiment
- Detailed sentiment analysis
- Market conditions and outlook
- Factors affecting the stock
- Institutional and retail investor sentiment

#### Discovered Indicators
- Key indicators supporting the analysis
- Tags showing relevant indicators
- Example: ["RSI Momentum", "Volume Analysis", "Support/Resistance"]

#### Strategy Recommendations
- Actionable trading advice
- Entry/exit suggestions
- Risk management tips
- Specific to the analyzed stock

**Example Recommendations**:
```
✓ Consider long positions on pullbacks
✓ Monitor volume for confirmation signals
✓ Review key support and resistance levels
✓ Set stop-loss at $145
```

---

## Best Practices

### For Best Results

1. **Use Appropriate Timeframes**:
   - Day trading: 1m, 5m, 15m
   - Swing trading: 1h, 1d
   - Position trading: 1wk+

2. **Combine Discovery and Custom Analysis**:
   - Start with Quick Discovery
   - Refine with custom conditions
   - Compare results for validation

3. **Check Multiple Indicators**:
   - Don't rely on single indicators
   - Look for confirmation across indicators
   - Volume should confirm price movements

4. **Verify Market Hours**:
   - Real-time data depends on market hours
   - Pre/post market may show delayed data
   - Best results during trading hours

5. **Interpret Confidence Levels**:
   - High confidence (80%+) = strong signal
   - Moderate confidence (50-80%) = consider context
   - Low confidence (<50%) = wait for clarity

6. **Use Multiple Timeframes**:
   - Analyze different timeframes
   - Compare short-term vs long-term trends
   - Look for confluence

### Common Pitfalls to Avoid

❌ **Don't** blindly follow AI recommendations  
❌ **Don't** ignore risk management  
❌ **Don't** trade without confirmation  
❌ **Don't** use single timeframe analysis  
❌ **Don't** ignore market context  

✅ **Do** use AI as a tool, not the sole decision maker  
✅ **Do** practice proper risk management  
✅ **Do** verify signals with other analysis  
✅ **Do** consider multiple timeframes  
✅ **Do** stay informed about market news  

---

## Advanced Usage

### Building Complex Strategies

#### Example 1: Momentum Strategy

**Goal**: Find stocks with strong momentum and volume confirmation

```
Conditions:
1. RSI > 65
2. Volume > 1000000
3. Moving Average crosses above
4. ADX > 25

Usage: Identifies stocks in strong uptrends with momentum
```

#### Example 2: Reversal Strategy

**Goal**: Find overbought stocks for potential reversal

```
Conditions:
1. RSI > 75
2. Williams %R < -80
3. Stochastic > 90

Usage: Identifies stocks ready for pullback
```

#### Example 3: Breakout Strategy

**Goal**: Find stocks breaking out of consolidation

```
Conditions:
1. Price crosses above Moving Average
2. Volume > 2000000
3. Bollinger Bands breakout

Usage: Catches early breakout signals
```

### Combining Timeframes

Analyze the same stock across multiple timeframes:

1. **Weekly**: Identify major trend
2. **Daily**: Find entry zone
3. **Hourly**: Time the entry
4. **15-minute**: Fine-tune entry

**Example**:
```
Weekly: Bullish trend
Daily: Pullback to support
Hourly: Entry signal
15-minute: Precise entry point
```

### Market-Specific Usage

#### US Stocks
- Use standard symbols (AAPL, GOOGL, TSLA)
- No suffix needed
- Most liquid options available

#### Indian Stocks
- System adds `.NS` suffix automatically
- Examples: RELIANCE, TCS, INFY
- NSE stocks only

---

## Troubleshooting

### Common Issues and Solutions

#### ❌ "OpenAI API key not configured"

**Problem**: No API key or invalid key  
**Solution**: 
1. Check `.env` file exists
2. Verify API key format
3. Restart dev server

#### ❌ "You exceeded your current quota"

**Problem**: OpenAI account needs billing setup  
**Solution**: 
1. Visit https://platform.openai.com/account/billing
2. Add payment method
3. Verify API key is active
4. Check `TROUBLESHOOTING.md` for details

#### ❌ Stock data not loading

**Problem**: Yahoo Finance API issues  
**Solution**: 
- App automatically uses fallback data
- This is normal and expected
- Results work with mock data

#### ❌ App shows "Ready for Analysis"

**Problem**: Haven't triggered analysis yet  
**Solution**: 
1. Enter ticker symbol
2. Click "Discover Strategies" or "Analyze Strategy"

#### ❌ Results seem incorrect

**Problem**: Using old/stale data or mock data  
**Solution**: 
1. Check if using mock data (warning message)
2. Verify API key is valid
3. Try different stock ticker
4. Check network connection

#### ❌ Slow response times

**Problem**: Network or API latency  
**Solution**: 
- Normal delay: 5-10 seconds
- Check internet connection
- Verify API key status
- Try again if timeout

### Still Having Issues?

1. Check browser console (F12)
2. Review terminal output
3. Consult `TROUBLESHOOTING.md`
4. Check `README.md` for detailed docs
5. Verify all dependencies installed

---

## Technical Specifications

### Architecture

- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS v4
- **Build Tool**: Vite 7
- **State Management**: React Hooks

### APIs Used

| API | Purpose | Fallback |
|-----|---------|----------|
| Yahoo Finance | Stock data | Quick Quote → Mock Data |
| OpenAI GPT | AI analysis | Mock Analysis |
| CORS Proxy | Cross-origin requests | Direct fetch → Proxy |

### Supported Markets

- **United States**: NYSE, NASDAQ
- **India**: NSE (National Stock Exchange)

### Timeframes

| Code | Name | Interval | Use Case |
|------|------|----------|----------|
| 1m | 1 Minute | 1m | Scalping |
| 5m | 5 Minutes | 5m | Day trading |
| 15m | 15 Minutes | 15m | Intraday |
| 1h | 1 Hour | 1h | Swing (short) |
| 1d | 1 Day | 1d | Swing (medium) |
| 1wk | 1 Week | 1wk | Position trading |

### Data Processing

- Real-time stock price fetching
- AI-powered analysis (~5-10 seconds)
- JSON response parsing
- Error handling with fallbacks
- Mock data for development

### Security

- API keys in environment variables
- Never exposed to frontend
- CORS handled automatically
- No sensitive data in browser

---

## Tips for Success

### Getting Started

1. **Start Simple**: Use Quick Discovery first
2. **Experiment**: Try different stocks and timeframes
3. **Learn**: Read the analysis summaries
4. **Practice**: Test with demo data (no API needed)

### Intermediate Users

1. **Build Custom Conditions**: Test your strategies
2. **Compare Results**: Different timeframes tell different stories
3. **Volume Analysis**: Always check volume confirmation
4. **Confidence Matters**: Higher confidence = stronger signals

### Advanced Users

1. **Combine Indicators**: Create complex strategies
2. **Multi-Timeframe**: Confirm signals across timeframes
3. **Market Correlation**: Consider broader market context
4. **Risk Management**: Never ignore stop-losses

---

## Quick Reference

### Essential Keyboard Shortcuts

- **F5**: Refresh page
- **F12**: Open browser console
- **Ctrl+R**: Hard refresh
- **Ctrl+Shift+R**: Clear cache and refresh

### Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### File Locations

```
stock-strategy-predictor/
├── src/
│   ├── components/     # UI components
│   ├── services/       # API integrations
│   ├── types/          # TypeScript types
│   └── utils/          # Utility functions
├── .env                # API keys (not in git)
├── README.md           # Project documentation
├── USER_MANUAL.md      # This file
└── TROUBLESHOOTING.md  # Common issues
```

---

## Additional Resources

### Documentation Files

- **README.md**: Project overview and setup
- **GET_STARTED.md**: Quick start guide
- **TROUBLESHOOTING.md**: Common issues and solutions
- **USER_MANUAL.md**: Complete usage guide (this file)

### External Resources

- **OpenAI Platform**: https://platform.openai.com
- **Yahoo Finance**: https://finance.yahoo.com
- **Technical Analysis Guide**: Various online resources

### Support

For issues or questions:
1. Check troubleshooting section above
2. Review console errors (F12)
3. Consult documentation files
4. Check terminal output for clues

---

## Version History

### Version 1.0 (October 2024)

- Initial release
- AI-powered analysis with OpenAI
- Real-time stock data from Yahoo Finance
- Multi-market support (US, India)
- Custom strategy builder
- Strategy discovery feature
- Responsive design
- Mock data fallback

---

## Conclusion

Stock Strategy Predictor is a powerful tool for traders and investors who want to combine real-time market data with AI-powered analysis. Whether you're a day trader looking for quick signals or a position trader seeking comprehensive strategy analysis, this tool adapts to your needs.

**Remember**: AI analysis is a tool to support your decisions, not replace your judgment. Always practice proper risk management and verify signals with multiple sources.

**Happy Trading! 📈**

---

*For the latest updates and more information, check the project repository and documentation files.*

