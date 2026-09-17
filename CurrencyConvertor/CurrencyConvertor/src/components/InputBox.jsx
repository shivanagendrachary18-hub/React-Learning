function InputBox({
  label,
  amount,
  currency,
  currencyOptions,
  onAmountChange,
  onCurrencyChange,
  disabled = false,
}) {
  return (
    <div className="input-box">
      <div className="input-header">
        <label>{label}</label>
        <select value={currency} onChange={onCurrencyChange}>
          {currencyOptions.map((option) => (
            <option key={option} value={option}>
              {option.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      <input
        type="number"
        value={amount}
        onChange={onAmountChange}
        disabled={disabled}
        min="0"
        step="0.01"
      />
    </div>
  )
}

export default InputBox
