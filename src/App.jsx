import { useEffect, useState } from 'react'
import './App.scss'

import Spy from './components/Spy'
import Qqq from './components/Qqq'
import Ticker from './components/Ticker'
import Stock from './components/Stock'
import IntradayQqq from './components/IntradayQqq'
import IntradayStock from './components/IntradayStock'

import {
  getScoreMessage,
  getIntradayScoreMessage
} from './helpers/scoreMessages'

function App() {
  const [mode, setMode] = useState('beforeOpen')

  const [section, setSection] = useState('spy')
  const [intradaySection, setIntradaySection] = useState('qqq')

  const [spyScore, setSpyScore] = useState(0)
  const [qqqScore, setQqqScore] = useState(0)
  const [stockScore, setStockScore] = useState(0)

  const [intradayQqqScore, setIntradayQqqScore] = useState(0)
  const [intradayStockScore, setIntradayStockScore] = useState(0)

  const [ticker, setTicker] = useState('')

  const [beforeOpenRatings, setBeforeOpenRatings] = useState([])
  const [intradayRatings, setIntradayRatings] = useState([])

  const addScore = (setScore, points) => {
    setScore(score => score + points)
  }

  const marketScore =
    spyScore +
    qqqScore * 1.5

  const totalScore =
    marketScore +
    stockScore * 2

  const intradayTotalScore =
    intradayQqqScore +
    intradayStockScore * 2

  useEffect(() => {
    if (section === 'complete') {
      setBeforeOpenRatings(ratings => [
        ...ratings,
        {
          ticker: ticker,
          score: stockScore
        }
      ])
    }
  }, [section])

  useEffect(() => {
    if (intradaySection === 'complete') {
      setIntradayRatings(ratings => [
        ...ratings,
        {
          ticker: ticker,
          score: intradayStockScore
        }
      ])
    }
  }, [intradaySection])

  const resetStock = () => {
    setStockScore(0)
    setTicker('')
    setSection('ticker')
  }

  const resetIntradayStock = () => {
    setIntradayStockScore(0)
    setTicker('')
    setIntradaySection('ticker')
  }

  return (
    <div className="container">
      <h1>TradeScore</h1>

      <div className="tabs">
        <button
          className={mode === 'beforeOpen' ? 'active-tab' : ''}
          onClick={() => setMode('beforeOpen')}
        >
          Before Open
        </button>

        <button
          className={mode === 'intraday' ? 'active-tab' : ''}
          onClick={() => setMode('intraday')}
        >
          Intraday
        </button>
      </div>

      {mode === 'beforeOpen' && (
        <>
          <div className="score-box">
            <p>Market Score: {marketScore}</p>
            <p>Stock Score: {stockScore}</p>
            <h2>Total Score: {totalScore}</h2>
          </div>

          {section === 'spy' && (
            <Spy
              setScore={setSpyScore}
              addScore={addScore}
              onComplete={() => setSection('qqq')}
            />
          )}

          {section === 'qqq' && (
            <Qqq
              setScore={setQqqScore}
              addScore={addScore}
              onComplete={() => setSection('ticker')}
            />
          )}

          {(section === 'spy' || section === 'qqq') && (
            <button onClick={() => setSection('ticker')}>
              Skip to Stock
            </button>
          )}

          {section === 'ticker' && (
            <Ticker
              ticker={ticker}
              setTicker={setTicker}
              onComplete={() => setSection('stock')}
            />
          )}

          {section === 'stock' && (
            <Stock
              ticker={ticker}
              setScore={setStockScore}
              addScore={addScore}
              onComplete={() => setSection('complete')}
            />
          )}

          {section === 'complete' && (
            <div className="result">
              <h2>{getScoreMessage(totalScore)}</h2>

              {ticker && (
                <p>
                  Ticker: <strong>{ticker}</strong>
                </p>
              )}

              <button onClick={resetStock}>
                Check Another Stock
              </button>
            </div>
          )}

          {beforeOpenRatings.map((stock, index) => (
            <div className="stock-history-row" key={index}>
              <div className="stock-history-ticker">{stock.ticker}:</div>
              <div className="stock-history-score">{stock.score}</div>
            </div>
          ))}
        </>
      )}

      {mode === 'intraday' && (
        <>
          <div className="score-box">
            <p>QQQ Score: {intradayQqqScore}</p>
            <p>Stock Score: {intradayStockScore}</p>
            <h2>Total Score: {intradayTotalScore}</h2>
          </div>

          {intradaySection === 'qqq' && (
            <>
            <IntradayQqq
              setScore={setIntradayQqqScore}
              addScore={addScore}
              onComplete={() => setIntradaySection('ticker')}
            />

            <button onClick={() => setIntradaySection('ticker')}>
              Skip to Stock
            </button>
            </>
          )}

          {intradaySection === 'ticker' && (
            <Ticker
              ticker={ticker}
              setTicker={setTicker}
              onComplete={() => setIntradaySection('stock')}
            />
          )}

          {intradaySection === 'stock' && (
            <IntradayStock
              ticker={ticker}
              setScore={setIntradayStockScore}
              addScore={addScore}
              onComplete={() => setIntradaySection('complete')}
            />
          )}

          {intradaySection === 'complete' && (
            <div className="result">

              {ticker && (
                <p>
                  Ticker: <strong>{ticker}</strong>
                </p>
              )}

              <h2>
                {getIntradayScoreMessage(intradayTotalScore)}
              </h2>

              <button onClick={resetIntradayStock}>
                Check Another Stock
              </button>
            </div>
          )}

          {intradayRatings.map((stock, index) => (
            <div className="stock-history-row" key={index}>
              <div className="stock-ticker">{stock.ticker}:</div>
              <div className="stock-score">{stock.score}</div>
            </div>
          ))}
        </>
      )}
    </div>
  )
}

export default App