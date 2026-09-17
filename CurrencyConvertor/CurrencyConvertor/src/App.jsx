import { useMemo, useState } from 'react'
import InputBox from './components/InputBox'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import './App.css'

const currencyOptions = ['usd', 'eur', 'inr', 'jpy', 'gbp', 'cad']

function App() {
  const [amount, setAmount] = useState()
  const [fromCurrency, setFromCurrency] = useState('usd')
  const [toCurrency, setToCurrency] = useState('inr')


  const { currencyInfo } = useCurrencyInfo(fromCurrency)
  const convertedAmount = useMemo(() => {
    if (!amount || !currencyInfo) return 0

    const rate = currencyInfo[toCurrency.toUpperCase()]
    if (rate === undefined) return 0

    return Number((amount * rate).toFixed(2))
  }, [amount, currencyInfo, toCurrency, fromCurrency])

  const swapCurrencies = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
  }

  return (
    <div className="app-shell">
      <div className="converter-card">
        <h1>Currency Convertor</h1>

        <InputBox
          label="From"
          amount={amount}
          currency={fromCurrency}
          currencyOptions={currencyOptions}
          onAmountChange={(e) => setAmount(Number(e.target.value) || 0)}
          onCurrencyChange={(e) => setFromCurrency(e.target.value)}
        />

        <button className="swap-button" onClick={swapCurrencies} type="button">
          Swap
        </button>

        <InputBox
          label="To"
          amount={convertedAmount}
          currency={toCurrency}
          currencyOptions={currencyOptions}
          onAmountChange={() => { }}
          onCurrencyChange={(e) => setToCurrency(e.target.value)}
          disabled
        />
      </div>
      <input type='button' className="convert-button text-white flex justify-center items-center bg-black rounded-2xl px-4 py-2 cursor-pointer" value={`Convert ${fromCurrency.toUpperCase()} to ${toCurrency.toUpperCase()}`} onClick={() => {
        const rate = currencyInfo?.[toCurrency.toUpperCase()]
        if (rate === undefined) {
          alert(`Conversion rate for ${toCurrency.toUpperCase()} is not available.`)
          return
        }
        const convertedValue = Number((amount * rate).toFixed(2))
        alert(`${amount} ${fromCurrency.toUpperCase()} = ${convertedValue} ${toCurrency.toUpperCase()}`)
      }} />
    </div>
  )
}

export default App
