import { useState } from 'react'
import './App.scss'

import Spy from './components/Spy'
import Qqq from './components/Qqq'
import Stock from './components/Stock'

import IntradayQqq from './components/IntradayQqq'
import IntradayStock from './components/IntradayStock'

function App() {
  const [mode, setMode] = useState('beforeOpen')

  const [section, setSection] = useState('spy')
  const [intradaySection, setIntradaySection] = useState('qqq')

  const [spyScore, setSpyScore] = useState(0)
  const [qqqScore, setQqqScore] = useState(0)
  const [stockScore, setStockScore] = useState(0)

  const [intradayQqqScore, setIntradayQqqScore] = useState(0)
  const [intradayStockScore, setIntradayStockScore] = useState(0)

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

  const resetStock = () => {
    setStockScore(0)
    setSection('stock')
  }

  const resetIntradayStock = () => {
    setIntradayStockScore(0)
    setIntradaySection('stock')
  }

  const getScoreMessage = () => {
    if (totalScore >= 10) {
      return 'Strong Bullish Setup'
    }

    if (totalScore >= 5) {
      return 'Bullish Setup'
    }

    if (totalScore <= -10) {
      return 'Strong Bearish Setup'
    }

    if (totalScore <= -5) {
      return 'Bearish Setup'
    }

    return 'Neutral Setup'
  }

  const getIntradayScoreMessage = () => {
    if (intradayTotalScore >= 6) {
      return 'Strong Bullish Setup'
    }

    if (intradayTotalScore >= 3) {
      return 'Bullish Setup'
    }

    if (intradayTotalScore <= -6) {
      return 'Strong Bearish Setup'
    }

    if (intradayTotalScore <= -3) {
      return 'Bearish Setup'
    }

    return 'Neutral Setup'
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
            <div className="results">
              <h2>{getScoreMessage()}</h2>

              <button onClick={resetStock}>
                Rate Another Stock
              </button>
            </div>
          )}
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
            <IntradayQqq
              setScore={setIntradayQqqScore}
              addScore={addScore}
              onComplete={() => setIntradaySection('stock')}
            />
          )}

          {intradaySection === 'stock' && (
            <IntradayStock
              setScore={setIntradayStockScore}
              addScore={addScore}
              onComplete={() => setIntradaySection('complete')}
            />
          )}

          {intradaySection === 'complete' && (
            <div className="results">
              <h2>{getIntradayScoreMessage()}</h2>

              <button onClick={resetIntradayStock}>
                Rate Another Stock
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default App