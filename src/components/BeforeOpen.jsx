import { useEffect, useState } from 'react'

import Spy from './Spy'
import Qqq from './Qqq'
import Ticker from './Ticker'
import Stock from './Stock'

import { getScoreMessage } from '../helpers/scoreMessages'

function BeforeOpen() {
  const [section, setSection] = useState('spy')

  const [spyScore, setSpyScore] = useState(0)
  const [qqqScore, setQqqScore] = useState(0)
  const [stockScore, setStockScore] = useState(0)

  const [ticker, setTicker] = useState('')
  const [beforeOpenRatings, setBeforeOpenRatings] = useState([])

  const addScore = (setScore, points) => {
    setScore(score => score + points)
  }

  const marketScore =
    spyScore +
    qqqScore * 1.5

  const totalScore =
    marketScore +
    stockScore * 2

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

  const resetStock = () => {
    setStockScore(0)
    setTicker('')
    setSection('ticker')
  }

  return (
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
            Rate Another Stock
          </button>
        </div>
      )}

      {beforeOpenRatings.map((stock, index) => (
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

export default BeforeOpen