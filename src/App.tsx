import Todo from "./Components/Projects/Todo"
const App=() =>{
  return(
       <div className="h-screen w-screen">
            <p className="bg-teal-400 w-[400px] p-2 mt-2.5 rounded m-auto text-white text-3xl text-center">React course</p>
            <Todo type="text" setTodo={() => {}} todos={[]} setTodos={() => {}} todo="" />
       </div>
  )
}

export default App