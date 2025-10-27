import React from 'react'
// some rules of jsx in react js 
// 1. instead of class we use className
// 2 instead of label for we use  htmlFor
// some react elements we use nested to render it 
// 
const Jsx = () => {
    const name = "Surafel";
    const Lname ="Mengist";

  return (
    <div className='bg-gray-50 text-center '>
           <h1>My favorite foods</h1>
           <li>Banana</li>
           <li>Orange</li>
           <li>avocado</li>
           <p>{`my name is ${name} ${Lname} `}</p>
           {/* form elments */}

    </div>
  )
}

export default Jsx
