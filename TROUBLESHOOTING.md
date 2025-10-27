# 🔧 Troubleshooting Guide

## OpenAI API Quota Error

If you're seeing the error: **"You exceeded your current quota"**, here's how to fix it:

### Why This Happens

Even if your API usage shows 0, the error occurs because:
1. **No payment method added** - Your account needs a valid payment method even for free tier usage
2. **Outdated API key type** - You might have an old key from a different account
3. **Account billing setup incomplete** - OpenAI requires billing setup before API access

### How to Fix

#### Option 1: Fix Your OpenAI Account (Recommended)

1. **Visit OpenAI Platform**: https://platform.openai.com/account/billing

2. **Add Payment Method**:
   - Click "Add payment method"
   - Enter your credit/debit card details
   - You'll get $5-10 free credit to start

3. **Verify Your API Key**:
   - Go to: https://platform.openai.com/api-keys
   - Create a new API key if needed
   - Make sure it starts with `sk-proj-` (new format) or `sk-` (legacy format)

4. **Update Your .env File**:
   ```bash
   # In stock-strategy-predictor/.env
   VITE_OPENAI_API_KEY=sk-proj-YOUR-NEW-KEY
   ```

5. **Restart the Dev Server**:
   - Stop the current server (Ctrl+C)
   - Run `npm run dev` again

#### Option 2: Use Mock Data (Temporary Solution)

The app will automatically use **mock data** if the API fails, which means:
- ✅ You can still test all features
- ✅ UI and functionality work perfectly
- ❌ But no real AI analysis

**Mock data works for:**
- Testing the interface
- Understanding how the app works
- Demonstrating features
- Development and debugging

---

## Other Common Issues

### Yahoo Finance API Errors

**Problem**: Stock data not loading  
**Solution**: The app has automatic fallbacks:
1. First tries Yahoo Finance API
2. Falls back to quick quote endpoint
3. Uses mock data if all else fails

This is normal and expected - you'll still see demo data.

### CORS Proxy Issues

**Problem**: CORS errors in browser console  
**Solution**: The app automatically handles CORS:
- Tries direct fetch first
- Falls back to CORS proxy
- Uses mock data if needed

No action needed from you.

### Environment Variables Not Loading

**Problem**: Changes to `.env` not taking effect  
**Solution**:
1. Make sure you're in `stock-strategy-predictor/` directory
2. Restart the dev server (stop and run `npm run dev` again)
3. Check that `.env` file exists with correct syntax

### Port Already in Use

**Problem**: `Port 5173 is already in use`  
**Solution**: Vite will automatically use the next available port (5174, 5175, etc.)
Check the terminal output for the new URL.

---

## Need Help?

1. **Check the browser console** (F12) for detailed error messages
2. **Check the terminal** where `npm run dev` is running
3. **Review the README.md** for detailed documentation
4. **Check GET_STARTED.md** for setup instructions

---

## Quick Test Without API

To test the app without any API setup:

1. Don't add an API key (or use a dummy one)
2. Run `npm run dev`
3. Enter any stock ticker (AAPL, TSLA, etc.)
4. The app will use mock data automatically

You can:
- ✅ See how the interface works
- ✅ Test all UI components
- ✅ Understand the workflow
- ✅ Demo the features

Perfect for development and testing!

