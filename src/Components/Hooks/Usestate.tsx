import { useState } from "react"
const Usestate = () => {
    const [val,setVal] = useState(0);
    const handleIncrement =()=>{
        setVal(val+1);
    }
    const handleDecrement =()=>{
        setVal(val-1);
    }
    const handleReset =()=>{
        setVal(0)
    }
  return (
    <div>
           <p>{val}</p>

          <button onClick={handleIncrement} className="btn btn-dark text-white ">Increment</button>
          <button onClick={handleReset} className="btn btn-primary text-white ">Reset</button>
          <button onClick={handleDecrement} className="btn btn-success text-white ">Decrement</button>
    </div>
  )
}

export default Usestate
