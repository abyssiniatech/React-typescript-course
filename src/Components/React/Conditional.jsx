import React from 'react'

const Conditional = () => {
    let time =2;

  return (
    <div>
         {time<12 ? <h1>Good morning</h1> : <h1>Good afternoon</h1>}
    </div>
  )
}

export default Conditional
