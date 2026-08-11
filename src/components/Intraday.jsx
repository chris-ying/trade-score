import { useEffect, useState } from 'react'

import IntradayQqq from './IntradayQqq'
import Ticker from './Ticker'
import IntradayStock from './IntradayStock'

import { getIntradayScoreMessage } from '../helpers/scoreMessages'

function Intraday() {
  const [section, setSection] = useState('qqq')

  const [qqqScore, setQqqScore] = useState(0)
  const [stockScore, setStockScore] = useState(0)

  const [ticker, setTicker] = useState('')
  const [ratings, setRatings] = useState([])

  const addScore = (setScore, points) => {
    setScore(score => score + points)
  }

  const totalScore =
    qqqScore +
    stockScore * 2

  useEffect(() => {
    if (section === 'complete') {
      setRatings(ratings => [
        ...ratings,
        {
          ticker: ticker,
          score: stockScore
        }
      ])
    }
  }, [section])

  const resetStock = () => {
    setStockScore(0)
    setTicker('')
    setSection('ticker')
  }

  return (
    <>
      <div className="score-box">
        <p>QQQ Score: {qqqScore}</p>
        <p>Stock Score: {stockScore}</p>
        <h2>Total Score: {totalScore}</h2>
      </div>

      {section === 'qqq' && (
        <>
          <IntradayQqq
            setScore={setQqqScore}
            addScore={addScore}
            onComplete={() => setSection('ticker')}
          />

          <button onClick={() => setSection('ticker')}>
            Skip to Stock
          </button>
        </>
      )}

      {section === 'ticker' && (
        <Ticker
          ticker={ticker}
          setTicker={setTicker}
          onComplete={() => setSection('stock')}
        />
      )}

      {section === 'stock' && (
        <IntradayStock
          ticker={ticker}
          setScore={setStockScore}
          addScore={addScore}
          onComplete={() => setSection('complete')}
        />
      )}

      {section === 'complete' && (
        <div className="result">
          {ticker && (
            <p>
              Ticker: <strong>{ticker}</strong>
            </p>
          )}

          <h2>
            {getIntradayScoreMessage(totalScore)}
          </h2>

          <button onClick={resetStock}>
            Rate Another Stock
          </button>
        </div>
      )}

      {ratings.map((stock, index) => (
        <div className="stock-history-row" key={index}>
          <div className="stock-history-ticker">
            {stock.ticker}:
          </div>

          <div className="stock-history-score">
            {stock.score}
          </div>
        </div>
      ))}
    </>
  )
}

export default Intraday