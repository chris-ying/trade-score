function Ticker({ ticker, setTicker, onComplete }) {
  const handleContinue = () => {
    if (ticker.trim() !== '') {
      onComplete()
    }
  }

  return (
    <div className="question ticker">
      <h2>Enter stock ticker:</h2>

      <input
        type="text"
        value={ticker}
        onChange={(e) => setTicker(e.target.value.toUpperCase())}
        placeholder="AAPL"
        autoFocus
      />

      <button
        onClick={handleContinue}
        disabled={ticker.trim() === ''}
      >
        Continue
      </button>
    </div>
  )
}

export default Ticker