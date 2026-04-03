import { useState } from 'react'
import './App.css'

function App() {
  let count = 0

  const changeValue = () => {
    count++
    console.log(`Count value: ${count}`)
    console.log(typeof(useState)) // useState is a function that is used to create a state variable and a function to update that variable. It is a hook that is used in functional components to manage state.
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

    console.log(`Counter value: ${counter}`)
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
