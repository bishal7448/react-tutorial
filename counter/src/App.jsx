import { useState } from 'react'
import './App.css'

function App() {
  let count = 0
  console.log(`Count value: ${count}`)

  const changeValue = () => {
    count++
    console.log(`Count value: ${count}`)
  }

  const [counter, setCounter] = useState(0)

  const increment = () => {
    setCounter(counter + 1)
    setCounter(counter + 1)
    setCounter(counter + 1)
    setCounter(counter + 1)
    setCounter(counter + 1)

    // Here it return counter + 1 instead of counter + 5 because UseState send every upades not only to UI but also variable in Batches. Batching means that multiple state updates are grouped together and applied in a single re-render, rather than triggering a re-render for each individual update.

    //To solve it we get a callback function in setCounter which get the previous value of counter and return the updated value.
    
    setCounter((prevCounter) => { return prevCounter + 1 })
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
  }

  const decrement = () => {
    setCounter(counter - 1)
  }

  console.log('Render')

  return (
    <>
      <h1>Value without useState: {count}</h1>
      <button onClick={changeValue}>Change count value whithout useState</button>
      <hr />
      <h1>Counter Problem</h1>
      <h2>Counter Value: {counter}</h2>
      <button onClick={increment}>Increment : {counter}</button>
      <br />
      <br />
      <button onClick={decrement}>Decrement : {counter}</button>
    </>
  )
}

export default App
