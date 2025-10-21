import React from 'react'

const Conditional = () => {
    let time =20;

  return (
    <div>
         {time<12 ? <h1 className='bg-teal-700 text-white rounded text-center p-4'>Good morning</h1> : <h1 className='bg-pink-700 text-white text-center rounded accordion p-4 mt-2'>Good afternoon</h1>}
    </div>
  )
}

export default Conditional
