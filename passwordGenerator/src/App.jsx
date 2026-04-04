import React, { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [isNumberAllowed, setIsNumberAllowed] = useState(true)
  const [isCharacterAllowed, setIsCharacterAllowed] = useState(false)
  const [password, setPassword] = useState('')

  const passwordRef = useRef(null)

  const copyPasswordToClipboard = useCallback(
    () => {
      passwordRef.current?.select()
      window.navigator.clipboard.writeText(password)
    },[
      password
    ]
  )

  const passwordGenerator = useCallback( // callback use for momoization of the function and avoid unnecessary re-rendering
    () => {
      let pass = ''
      let str = 'ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz'
      const num = '0123456789'
      const char = '!@#$%^&*`~?'

      if(isNumberAllowed) str += num
      if(isCharacterAllowed) str += char

      for(let i = 1; i <= length; i++) {
        let charPosition = Math.floor(Math.random() * str.length + 1)
        pass += str.charAt(charPosition)
      }

      setPassword(pass)
    },[
      length,
      isNumberAllowed,
      isCharacterAllowed,
      setPassword
    ]
  )

  // React.useMemo(
  //   () => {
  //     let pass = ''
  //     let str = 'ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz'
  //     const num = '0123456789'
  //     const char = '!@#$%^&*`~?'

  //     if(isNumberAllowed) str += num
  //     if(isCharacterAllowed) str += char

  //     for(let i = 1; i <= length; i++) {
  //       let charPosition = Math.floor(Math.random() * str.length + 1)
  //       pass += str.charAt(charPosition)
  //     }

  //     setPassword(pass)
  //   },[
  //     length,
  //     isNumberAllowed,
  //     isCharacterAllowed,
  //     setPassword
  //   ]
  // )

  useEffect(
    () => {
      passwordGenerator()
    },[
      length,
      isNumberAllowed,
      isCharacterAllowed,
      passwordGenerator
    ]
  )

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className='overflow-hidden flex mb-4 shadow rounded-lg'>
          <input 
          type="text" 
          name="password" 
          id="password" 
          value={password}
          className='outline-none w-full py-1 px-3'
          placeholder='Password'
          readOnly
          ref={passwordRef}/>
          <button onClick={copyPasswordToClipboard} className='outline-none bg-blue-700 text-white py-0.5 px-3 shrink-0'>Copy</button>
        </div>
        <div className='flex gap-x-2 text-sm'>
          <div className='flex items-center gap-x-1'>
            <input 
            type="range"
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => {setLength(e.target.value)}}
            />
            <label>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
            type="checkbox"
            defaultChecked={isNumberAllowed}
            id="numberInput"
            onChange={() => {
                setIsNumberAllowed((prev) => !prev);
            }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
            type="checkbox"
            defaultChecked={isCharacterAllowed}
            id="characterInput"
            onChange={() => {
                setIsCharacterAllowed((prev) => !prev )
            }}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
