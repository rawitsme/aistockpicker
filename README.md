# 📈 Stock Strategy Predictor

An AI-powered stock trading strategy analyzer built with React, TypeScript, and Tailwind CSS. This application uses OpenAI's GPT models to provide intelligent stock analysis and strategy recommendations based on real-time market data from Yahoo Finance.

## ✨ Features

- **Real-time Stock Data**: Fetches live stock prices from Yahoo Finance API
- **AI-Powered Analysis**: Uses OpenAI GPT for intelligent strategy analysis
- **Strategy Discovery**: Automatically discovers optimal trading strategies
- **Custom Conditions**: Define your own technical analysis conditions
- **Multi-Market Support**: Works with US and Indian stock markets
- **Responsive Design**: Beautiful, mobile-friendly interface
- **Multiple Timeframes**: Analyze from 1-minute to weekly intervals

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key (optional for full functionality)

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd stock-strategy-predictor
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit the `.env` file and add your OpenAI API key:
   ```env
   VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
   ```
   
   Get your API key from: https://platform.openai.com/api-keys

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173`

## 🎯 How to Use

### Basic Analysis

1. **Enter a stock ticker** (e.g., AAPL, TSLA, RELIANCE)
2. **Select the market** (US or India)
3. **Choose a timeframe** (1m, 5m, 15m, 1h, 1d, 1wk)
4. **Click "Analyze Strategy"** for basic analysis

### Quick Strategy Discovery

1. Enter your stock ticker and select market/timeframe
2. **Click "✨ Discover Strategies"** for AI-powered strategy discovery
3. Get comprehensive analysis with:
   - Market direction (Bullish/Bearish/Neutral)
   - Confidence levels
   - Target prices
   - Key technical indicators
   - Actionable recommendations

### Custom Strategy Conditions

1. **Click "Add Condition"** to define custom rules
2. **Select indicators** (RSI, MACD, Moving Average, etc.)
3. **Set operators** (>, <, crosses above, etc.)
4. **Define values** for your conditions
5. **Analyze** your custom strategy

## 🛠️ Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS for responsive design
- **Build Tool**: Vite for fast development
- **APIs**: 
  - OpenAI GPT-4 for AI analysis
  - Yahoo Finance for real-time stock data
- **State Management**: React hooks (useState, useEffect)

## 📊 Supported Markets

- **United States (US)**: Direct ticker symbols (AAPL, GOOGL, TSLA)
- **India (IN)**: NSE stocks with .NS suffix (RELIANCE.NS, TCS.NS)

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_OPENAI_API_KEY` | Your OpenAI API key | Optional* |

*The app will work with mock data if no API key is provided, but real AI analysis requires a valid OpenAI API key.

### CORS Proxy

The application automatically handles CORS issues with Yahoo Finance API by:
1. Attempting direct fetch (works in development)
2. Falling back to CORS proxy if needed
3. Using mock data as final fallback

## 📱 Features Overview

### Stock Data Display
- Current price and change indicators
- Volume and market cap information
- Real-time price updates
- Beautiful, color-coded indicators

### AI Analysis Results
- **Market Direction**: Bullish, Bearish, or Neutral signals
- **Confidence Levels**: Percentage-based confidence metrics
- **Target Prices**: AI-suggested price targets
- **Technical Indicators**: Key indicators supporting the analysis
- **Strategy Recommendations**: Actionable trading advice

### Responsive Design
- **Desktop**: Two-column layout with controls and results
- **Mobile**: Stacked layout optimized for small screens
- **Tablet**: Adaptive grid system

## 🚨 Important Notes

### API Limitations
- **OpenAI**: Requires valid API key and sufficient credits
- **Yahoo Finance**: May have rate limits and CORS restrictions
- **Development**: Mock data available when APIs fail

### Market Hours
- Real-time data availability depends on market hours
- Some data may be delayed during off-hours

### Rate Limits
- Be mindful of OpenAI API usage and costs
- Yahoo Finance may throttle requests

## 🎨 Customization

### Adding New Indicators
Edit `src/components/ControlPanel.tsx`:
```typescript
const INDICATORS = [
  'RSI', 'MACD', 'Moving Average', 'Bollinger Bands',
  'Your New Indicator' // Add here
]
```

### Styling
- Modify Tailwind classes in components
- Update `src/index.css` for global styles
- Customize color scheme in `tailwind.config.js`

## 🔄 Build and Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

### Deployment
The app can be deployed to:
- **Vercel**: `npm i -g vercel && vercel`
- **Netlify**: Connect GitHub repo or drag build folder
- **GitHub Pages**: Use `gh-pages` package
- **Railway/Heroku**: Standard deployment process

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

If you encounter issues:

1. **Check your API key** is correctly set in `.env`
2. **Verify internet connection** for API calls
3. **Check browser console** for error messages
4. **Try different stock tickers** if one fails
5. **Use mock data mode** if APIs are unavailable

## 🌟 Acknowledgments

- **OpenAI** for GPT API
- **Yahoo Finance** for market data
- **React & TypeScript** communities
- **Tailwind CSS** for styling framework
