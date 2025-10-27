import React, { useState } from 'react'

const Increment = () => {
    const [value,setValue]= useState(0);
    const handleDecrement = () =>{
        setValue(value+1);
    }
    // reset logic
  const handleReset =()=>{
          setValue(0);
       }
    //    increment
    const handleIncrement =() =>{
        setValue(value-1)
    }
  return (
    <div className=' m-auto text-center rounded  w-[600px] min-h-10 '>
        <h1 className='text-white'>{value}</h1>
           <button className='px-4 m-2  py-2 text-center rounded text-white text-3xl gap-3  fw-bold  bg-pink-500' onClick={handleDecrement}>Decrement</button>
           <button className='px-4 m-2  py-2 text-center rounded text-white text-3xl gap-3  fw-bold  bg-blue-700' onClick={handleReset}>Reset</button>
            <button className='px-4 m-2  py-2 text-center rounded text-white text-3xl gap-3  fw-bold  bg-teal-500' onClick={handleIncrement}>Increment</button> 
    </div>
  )
}

export default Increment
