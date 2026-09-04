import { useState } from 'react'
import './App.css'

function getBmiCategory(bmi) {
  if (!bmi || bmi <= 0) {
    return { label: 'Enter valid values', tone: 'neutral' }
  }

  if (bmi < 18.5) {
    return { label: 'Underweight', tone: 'low' }
  }

  if (bmi < 25) {
    return { label: 'Healthy', tone: 'good' }
  }

  if (bmi < 30) {
    return { label: 'Overweight', tone: 'warning' }
  }

  return { label: 'Obese', tone: 'danger' }
}

function App() {
  const [weight, setWeight] = useState(65)
  const [height, setHeight] = useState(170)

  const bmiValue = weight > 0 && height > 0 ? weight / ((height / 100) ** 2) : 0
  const bmiCategory = getBmiCategory(bmiValue)

  const resetCalculator = () => {
    setWeight(65)
    setHeight(170)
  }

  return (
    <main className="bmi-app">
      <section className="bmi-card">
        <div className="title-wrap">
          <p className="eyebrow">Health tracker</p>
          <h1>BMI Calculator</h1>
        </div>

        <div className="fields">
          <label className="field">
            <span>Weight (kg)</span>
            <input
              type="number"
              min="1"
              step="0.1"
              value={weight}
              onChange={(event) => setWeight(Number(event.target.value))}
            />
          </label>

          <label className="field">
            <span>Height (cm)</span>
            <input
              type="number"
              min="1"
              step="0.1"
              value={height}
              onChange={(event) => setHeight(Number(event.target.value))}
            />
          </label>
        </div>

        <div className="result-panel">
          <div className="result-row">
            <span>Your BMI</span>
            <strong>{bmiValue > 0 ? bmiValue.toFixed(1) : '0.0'}</strong>
          </div>

          <div className={`status-badge ${bmiCategory.tone}`}>
            {bmiCategory.label}
          </div>

          <p className="guidance">
            Normal BMI range is between 18.5 and 24.9.
          </p>
        </div>

        <button type="button" className="reset-btn" onClick={resetCalculator}>
          Reset
        </button>
      </section>
    </main>
  )
}

export default App
