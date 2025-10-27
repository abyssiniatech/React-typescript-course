import React from 'react'
import Increment from "./Components/Projects/Increment";
import TodoApp from './Components/Projects/TodoApp';
import Card from './Components/Projects/Card';
import Footer from './Components/Projects/Footer';
const App = () => {
  return (
    <div className='bg-black'>
        <Increment />
        <TodoApp />
        <Card />
        <Footer />
    </div>
  )
}

export default App
