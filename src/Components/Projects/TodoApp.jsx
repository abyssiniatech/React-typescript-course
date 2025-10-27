import React, { useState } from 'react'

const TodoApp = () => {
    const [todo,setTodo] =useState();
    const [todos,setTodos] = useState([]);
    // form submission logic
    const  handleSubmit =(e)=>{
        e.preventDefault()
        setTodos([...todos,todo])
    }
    //  handle todo logic
    const handleTodo =(e) =>{
          setTodo(e.target.value);
        
    }
  return (
    <div className='  m-auto w-[600px] rounded text-center mt-2'>
        <form onSubmit={handleSubmit} className='rounded  font-bold'>
          <input type="text" onChange={handleTodo} className='p-2 w-full text-5xl rounded bg-white hover:border-none' />
          <button className='bg-blue-500 text-4xl rounded  mt-2 mb-2 text-white w-full p-2'>Add</button>
       </form>
       {
        todos.map((list,index)=>{
              return <div className='bg-black w-full text-white p-2 '>{
                       <li className='bg-gray-50 list-none rounded p-2  text-black' key={index}>{list}</li>
                }</div>
        })
       }
    </div>
  )
}

export default TodoApp
