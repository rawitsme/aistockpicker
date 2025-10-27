# 🚀 Getting Started with Stock Strategy Predictor

## Quick Setup Guide

### Step 1: Environment Setup

Create a `.env` file in the project root:

```bash
cd stock-strategy-predictor
touch .env
```

Add your OpenAI API key:

```env
VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Get your API key from:** https://platform.openai.com/api-keys

> Note: Without an API key, the app will use mock data for development/testing purposes.

### Step 2: Start the Development Server

```bash
npm run dev
```

Or use the convenience script:

```bash
bash start-app.sh
```

The app will be available at: **http://localhost:5173**

### Step 3: Test the Application

1. **Enter a stock ticker** (e.g., AAPL, TSLA, MSFT, GOOGL)
2. **Select your market** (US or India)
3. **Choose a timeframe** (1-min to Weekly)
4. **Click "✨ Discover Strategies"** for AI-powered analysis
   - OR
5. **Add custom conditions** and click "🔍 Analyze Strategy"

### Available Features

✅ **Real-time Stock Data** - Live prices from Yahoo Finance  
✅ **AI Strategy Analysis** - OpenAI GPT-powered insights  
✅ **Strategy Discovery** - Automatic strategy recommendations  
✅ **Multi-Market Support** - US and India markets  
✅ **Custom Conditions** - Add your own technical indicators  
✅ **Responsive Design** - Works on desktop and mobile  

### Example Usage

**Quick Discovery:**
- Ticker: `AAPL`
- Market: `United States`
- Timeframe: `1 Day`
- Click: "✨ Discover Strategies"

**Custom Analysis:**
- Ticker: `TSLA`
- Add Condition: RSI > 70
- Click: "🔍 Analyze Strategy"

---

## Troubleshooting

### Common Issues

**Problem: OpenAI API errors**
- Solution: Check your API key in `.env` file
- Without API key, the app will use mock data (this is expected)

**Problem: Yahoo Finance API errors**
- Solution: The app automatically uses fallback options and mock data

**Problem: Port already in use**
- Solution: Vite will automatically use the next available port

---

## Next Steps

- Add your OpenAI API key for full AI functionality
- Test with different stock tickers
- Explore custom strategy conditions
- Review the analysis results

Happy Trading! 📈

