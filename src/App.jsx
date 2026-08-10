import { useState } from 'react'
import './App.css'

import Spy from './components/Spy'
import Qqq from './components/Qqq'
import Stock from './components/Stock'

function App() {
  const [section, setSection] = useState('spy')

  const [spyScore, setSpyScore] = useState(0)
  const [qqqScore, setQqqScore] = useState(0)
  const [stockScore, setStockScore] = useState(0)

  const addScore = (setScore, points) => {
    setScore(score => score + points)
  }

  const marketScore =
    spyScore +
    qqqScore * 1.5

  const totalScore =
    marketScore +
    stockScore * 2

  const resetStock = () => {
    setStockScore(0)
    setSection('stock')
  }

  const getScoreMessage = () => {
    if (totalScore >= 6) {
      return 'Strong Bullish Setup'
    }

    if (totalScore >= 3) {
      return 'Bullish Setup'
    }

    if (totalScore > -3) {
      return 'Neutral Setup'
    }

    if (totalScore > -6) {
      return 'Bearish Setup'
    }

    return 'Strong Bearish Setup'
  }

  return (
    <div className="container">
      <h1>TradeScore</h1>

      <div className="score-box">
        <p>Market Score: {marketScore}</p>
        <p>Stock Score: {stockScore}</p>
        <div className="total-score">
          Total Score: {totalScore}
        </div>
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
          onComplete={() => setSection('stock')}
        />
      )}

      {section === 'stock' && (
        <Stock
          setScore={setStockScore}
          addScore={addScore}
          onComplete={() => setSection('complete')}
        />
      )}

      {section === 'complete' && (
        <div className="rating">
          <h2>{getScoreMessage()}</h2>

          <button onClick={resetStock}>
            Rate Another Stock
          </button>
        </div>
      )}
    </div>
  )
}

export default App