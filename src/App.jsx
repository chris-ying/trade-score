import { useState } from 'react'
import './App.scss'

import BeforeOpen from './components/BeforeOpen'
import Intraday from './components/Intraday'

function App() {
  const [mode, setMode] = useState('beforeOpen')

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

      {mode === 'beforeOpen' && <BeforeOpen />}

      {mode === 'intraday' && <Intraday />}
    </div>
  )
}

export default App