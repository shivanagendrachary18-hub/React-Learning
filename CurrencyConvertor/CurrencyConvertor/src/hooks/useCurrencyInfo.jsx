import { useEffect, useState } from 'react';

const useCurrencyInfo = (currency) => {
  const [currencyInfo, setCurrencyInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!currency) {
      return;
    }

    const fetchCurrencyInfo = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://open.er-api.com/v6/latest/${currency.toUpperCase()}`,
        );

        if (!response.ok) {
          throw new Error(`Unable to fetch ${currency} currency data`);
        }

        const data = await response.json();
        if (data.result !== 'success') {
          throw new Error(data['error-type'] ?? 'Unable to fetch exchange rates');
        }

        setCurrencyInfo(data.rates ?? null);
      } catch (fetchError) {
        setCurrencyInfo(null);
        setError(fetchError);
      } finally {
        setLoading(false);
      }
    };

    fetchCurrencyInfo();
  }, [currency]);

  return {currencyInfo, loading, error};
};

export default useCurrencyInfo;

