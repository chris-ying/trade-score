export const getScoreMessage = (totalScore) => {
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

export const getIntradayScoreMessage = (intradayTotalScore) => {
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