# TradeScore

TradeScore is a personal stock trading checklist app designed to help evaluate market conditions and individual stock setups in a more consistent and structured way.

The app guides the user through a series of technical-analysis questions and generates a bullish, bearish, or neutral rating based on the answers.

## What It Does

TradeScore currently supports two modes:

- **Before Open** — evaluates the broader market and a selected stock before the trading day begins
- **Intraday** — evaluates market and stock conditions during the trading session

The app includes:

- SPY and QQQ market analysis
- Stock ticker input
- Stock-specific technical questions
- Bullish, bearish, and neutral setup ratings
- Separate market and stock scoring
- Ability to reset and rate another stock
- Mobile access when connected to the same local Wi-Fi network

## Built With

TradeScore is built using:

- React
- Vite
- JavaScript
- JSX
- SCSS

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

To access TradeScore from a phone on the same Wi-Fi network:

```bash
npm run dev -- --host
```

Then open the Network URL on your phone.

## Project Structure

```text
src/
├── components/
│   ├── BeforeOpen.jsx
│   ├── Intraday.jsx
│   ├── Spy.jsx
│   ├── Qqq.jsx
│   ├── Ticker.jsx
│   ├── Stock.jsx
│   ├── IntradayQqq.jsx
│   └── IntradayStock.jsx
│
├── helpers/
│   └── scoreMessages.js
│
├── App.jsx
└── App.scss
```

## Purpose

TradeScore was created to provide a more consistent, checklist-based approach to evaluating trading setups.

**For personal use only.** 