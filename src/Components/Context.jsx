import { createContext, useState } from "react"
import Context1 from "./Context1"

// useContext  hook

export const usercontext =createContext()
const Context_main = () => {
   const [user,setUser]= useState('surafel')
  return (
    <div>
        <h1>{user}</h1>
        <usercontext provider={user}>
          <Context1 user={user} />
       </usercontext>
    </div>
  )
}

export default Context_main
