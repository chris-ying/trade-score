import { useState } from 'react'

function Spy({ setScore, addScore, onComplete }) {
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
          <h2>SPY above 20 EMA?</h2>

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
          <h2>SPY just broke above 20 EMA?</h2>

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
          <h2>SPY just broke below 20 EMA?</h2>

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
          <h2>SPY gap up?</h2>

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
          <h2>SPY gap down?</h2>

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
          <h2>SPY bullish reversal candle?</h2>

          <button
            onClick={() => {
              addScore(setScore, 1)
              setStep(7)
            }}
          >
            Yes
          </button>

          <button onClick={() => setStep(6)}>
            No
          </button>
        </div>
      )}

      {step === 6 && (
        <div className="question">
          <h2>SPY bearish reversal candle?</h2>

          <button
            onClick={() => {
              addScore(setScore, -1)
              setStep(7)
            }}
          >
            Yes
          </button>

          <button onClick={() => setStep(7)}>
            No
          </button>
        </div>
      )}

      {step === 7 && (
        <div className="question">
          <h2>SPY MACD trending up?</h2>

          <button
            onClick={() => {
              addScore(setScore, 1)
              onComplete()
            }}
          >
            Yes
          </button>

          <button onClick={() => setStep(8)}>
            No
          </button>
        </div>
      )}

      {step === 8 && (
        <div className="question">
          <h2>SPY MACD trending down?</h2>

          <button
            onClick={() => {
              addScore(setScore, -1)
              onComplete()
            }}
          >
            Yes
          </button>

          <button onClick={() => onComplete()}>
            No
          </button>
        </div>
      )}

    </div>
  )
}

export default Spy