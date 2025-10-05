import Child from "./Components/Child"
import {useState}  from "react"
const App =()=>{
    const [count,setCount] = useState(0)

  function handleCounter(): void {
    setCount(prevCount => prevCount + 1);
  }
    return(
      <>
      <Child count={count} >
        <button onClick={() => setCount(prevCount => prevCount - 1)} className="bg-red-700 m-4 text-white font-bold rounded px-4 py-2 ">Decrement</button>
         <button onClick={() => setCount(0)} className="bg-blue-700 m-4 text-white font-bold rounded px-4 py-2 ">Reset</button>
          <button onClick={handleCounter} className="bg-pink-700 text-white font-bold rounded px-4 py-2 ">Increment</button>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit, ex iusto? Aperiam mollitia non ex ut, consectetur minima tempora voluptas doloribus veniam, officia, dolores eligendi repellat impedit recusandae modi esse.</p>
      </Child>
      </>
    )
}
export default App