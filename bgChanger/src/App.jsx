import { useState, React } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("black")

  //Here we use callback function of onClick event to change the background color because onClick expects a function.We can directly call setColor like onClick={setColor}, mean we pass the function reference here, but here we can't pass any argument to setColor, so it will not work as expected because here if we pass any value to setColor then it return a value which pass to onClick enevent but onClick expect a function, so to solve this issue we use callback function like onClick={() => setColor('red')} here we create an anonymous function which call setColor with argument 'red' when button is clicked.

  return (
    <>
      <div className='w-full h-screen duration-200' style={{backgroundColor: color}}>
        <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
          <div className='fixed flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
            <button onClick={() => {return setColor('red')}} className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: 'red'}}>Red</button>
            <button onClick={() => {setColor('green')}} className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: 'green'}}>Green</button>
            <button onClick={() => setColor('blue')} className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: 'blue'}}>Blue</button>
            <button onClick={() => setColor('yellow')} className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: 'yellow'}}>Yellow</button>
            <button onClick={() => setColor('purple')} className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: 'purple'}}>Purple</button>
            <button onClick={() => setColor('olive')} className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: 'olive'}}>Olive</button>
            <button onClick={() => setColor('teal')} className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: 'teal'}}>Teal</button>
            <button onClick={() => setColor('white')} className='outline-none px-4 py-1 rounded-full text-black shadow-lg' style={{backgroundColor: 'white'}}>White</button>
            <button onClick={() => setColor('black')} className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: 'black'}}>Black</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
