import { useState } from 'react'

function IntradayStock({ ticker, setScore, addScore, onComplete }) {
  const [step, setStep] = useState(1)

  const answer = (points) => {
    addScore(setScore, points)
    setStep(step => step + 1)
  }

  return (
    <div>
      {step === 1 && (
        <div className="question">
          <h2>{ticker} gap up selloff at open?</h2>

          <button
            onClick={() => {
              addScore(setScore, -1)
              setStep(3)
            }}
          >
            Yes
          </button>

          <button onClick={() => setStep(2)}>
            No
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="question">
          <h2>{ticker} gap down bounced at open?</h2>

          <button
            onClick={() => {
              addScore(setScore, 1)
              setStep(3)
            }}
          >
            Yes
          </button>

          <button onClick={() => setStep(3)}>
            No
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="question">
          <h2>{ticker} above VWAP?</h2>

          <button onClick={() => answer(1)}>
            Yes
          </button>

          <button onClick={() => answer(-1)}>
            No
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="question">
          <h2>{ticker} above 9 EMA?</h2>

          <button onClick={() => answer(1)}>
            Yes
          </button>

          <button onClick={() => answer(-1)}>
            No
          </button>
        </div>
      )}

      {step === 5 && (
        <div className="question">
          <h2>{ticker} making higher low?</h2>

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
          <h2>{ticker} making lower high?</h2>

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

export default IntradayStock