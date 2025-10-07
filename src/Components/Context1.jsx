import { useContext } from "react"
import { usercontext } from './Context';
const Context1 = () => {
    const user1 =useContext(usercontext)
  return (
    <div>
      <h1>hello:{user1}</h1>
    </div>
  )
}

export default Context1
