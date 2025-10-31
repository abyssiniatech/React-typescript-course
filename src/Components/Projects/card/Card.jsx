import React from 'react'
import img from "./surafel.JPG"
import ChildCard from './ChildCard'
const Card = () => {
  return (
    <div className='bg-teal-400 flex shadow-2xl justify-center m-auto items-center w-[500px] text-white bold rounded text-3xl'>
          <ChildCard
          name="surafel mengist"
          img={img}
          email="sura@gmail.com"
          contact="+2519888888"
          foter="Copywrite"
          />
    </div>
  )
}

export default Card
