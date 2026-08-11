import { useState } from 'react'

function Stock({ ticker, setScore, addScore, onComplete }) {
  const [step, setStep] = useState(1)
  const [above20ema, setAbove20ema] = useState(null)

  const answer = (points) => {
    addScore(setScore, points)
    setStep(step => step + 1)
  }

  return (
    <div>
      {step === 1 && (
        <div className="question">
          <h2>{ticker} above 20 EMA?</h2>

          <button
            onClick={() => {
              addScore(setScore, 1)
              setAbove20ema(true)
              setStep(2)
            }}
          >
            Yes
          </button>

          <button
            onClick={() => {
              addScore(setScore, -1)
              setAbove20ema(false)
              setStep(2)
            }}
          >
            No
          </button>
        </div>
      )}

      {step === 2 && above20ema === true && (
        <div className="question">
          <h2>{ticker} just broke above 20 EMA?</h2>

          <button onClick={() => answer(1)}>
            Yes
          </button>

          <button onClick={() => answer(0)}>
            No
          </button>
        </div>
      )}

      {step === 2 && above20ema === false && (
        <div className="question">
          <h2>{ticker} just broke below 20 EMA?</h2>

          <button onClick={() => answer(-1)}>
            Yes
          </button>

          <button onClick={() => answer(0)}>
            No
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="question">
          <h2>{ticker} after bullish reversal candle?</h2>

          <button
            onClick={() => {
              addScore(setScore, 1)
              setStep(5)
            }}
          >
            Yes
          </button>

          <button onClick={() => setStep(4)}>
            No
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="question">
          <h2>{ticker} after bearish reversal candle?</h2>

          <button onClick={() => answer(-1)}>
            Yes
          </button>

          <button onClick={() => answer(0)}>
            No
          </button>
        </div>
      )}

      {step === 5 && (
        <div className="question">
          <h2>{ticker} making higher lows?</h2>

          <button onClick={() => answer(1)}>
            Yes
          </button>

          <button onClick={() => answer(0)}>
            No
          </button>
        </div>
      )}

      {step === 6 && (
        <div className="question">
          <h2>{ticker || 'Stock'} making lower highs?</h2>

          <button onClick={() => answer(-1)}>
            Yes
          </button>

          <button onClick={() => answer(0)}>
            No
          </button>
        </div>
      )}

      {step === 7 && (
        <div className="question">
          <h2>{ticker} volume spike in the last 3 days?</h2>

          <button onClick={() => answer(1)}>
            Yes
          </button>

          <button onClick={() => answer(0)}>
            No
          </button>
        </div>
      )}

      {step === 8 && (
        <div className="question">
          <h2>{ticker} breakout key resistance?</h2>

          <button
            onClick={() => {
              addScore(setScore, 1)
              setStep(10)
            }}
          >
            Yes
          </button>

          <button onClick={() => setStep(9)}>
            No
          </button>
        </div>
      )}

      {step === 9 && (
        <div className="question">
          <h2>{ticker} breakdown key support?</h2>

          <button
            onClick={() => {
              addScore(setScore, -1)
              setStep(10)
            }}
          >
            Yes
          </button>

          <button onClick={() => setStep(10)}>
            No
          </button>
        </div>
      )}

      {step === 10 && (
        <div className="question">
          <h2>{ticker} MACD trending up?</h2>

          <button
            onClick={() => {
              addScore(setScore, 1)
              onComplete()
            }}
          >
            Yes
          </button>

          <button onClick={() => setStep(11)}>
            No
          </button>
        </div>
      )}

      {step === 11 && (
        <div className="question">
          <h2>{ticker} MACD trending down?</h2>

          <button
            onClick={() => {
              addScore(setScore, -1)
              onComplete()
            }}
          >
            Yes
          </button>

          <button onClick={onComplete}>
            No
          </button>
        </div>
      )}
    </div>
  )
}

export default Stock