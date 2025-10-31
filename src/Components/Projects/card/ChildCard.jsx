import React from 'react'

const ChildCard = ({name,img,email,contact,foter}) => {
  return (
    <div className="hover:bg-black p-10 hover:w-full hover:rounded hover:text-center"> 
       <img src={img} alt="no image here.." className='w-[100px] h-[100px] rounded-full' />
       <h1>{name}</h1>
       <p>{email}</p>
       <p>{contact}</p>
       <p>&copy;{foter} | {new Date().getFullYear()}</p>
    </div>
  )
}

export default ChildCard
