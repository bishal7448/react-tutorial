import { useEffect, useState } from 'react'

const useCurrencyInfo = (currencyCode) => {
    const [currencyData, setCurrencyData] = useState({})

    useEffect(
        // CallBack Function
        () => {
            // Chainning .then() to handle the promise returned by fetch
            fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currencyCode}.json`).then(
                // CallBack Function
                (res) => res.json()
            ).then(
                (res) => setCurrencyData(res[currencyCode])
            )
        }, [
            currencyCode // Dependency Array
        ]
    )
    console.table(currencyData)

    return currencyData
}

export default useCurrencyInfo;
