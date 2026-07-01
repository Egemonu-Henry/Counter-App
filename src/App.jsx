import React from 'react'
import { useState } from 'react'
import './App.css'

const App = () => {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="counter">
        <div className="main">
          <section className='header'>
            <h1>counter app</h1>
          </section>


          <section className='count'>
            <h2>count : {count}</h2>
          </section>
      
          <section className="button">

            <button onClick={() => setCount(count + 1)} id='Green'>INCREMENT</button>
            <button onClick={() => setCount(count - 1)} id='Blue' disabled = {count === 0 }>DECREMENT</button>
            <button onClick={() => setCount(0)} id='Red' disabled = {count === 0 }>RESET</button>
          </section>
      </div>
      
    </div>


    </>
  )
}

export default App
