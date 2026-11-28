import React from 'react'
import Card from './components/Card'

function App() {
    const name = "Bishal Saha"

    return (
      <>
        {/* props pass */}
        <Card name = {name}/>
      </>
    )
}

export default App