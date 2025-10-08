
const Jsx = () => {
    const info={
        name: "surafel",
        age: 23,
        isLogin: false
    }
    

  return (
    <div>
       <h1>ny website</h1>
       <p>{info.name}</p>
       <p>{info.age}</p>
       <p>{info.isLogin===true? "Congratulation you are login" : "Try again"}</p>
         <form className="text-white w-[400px] m-auto rounded p-8 fw-bold text-bg-primary ">
             <label htmlFor="name">Name:
                 <input type="text"  placeholder="enter name"/>
                 
             </label>
                 <br />
                 <label htmlFor="email">Email:
                    <input type="email" />
                 </label>
                 <br />
                 <label htmlFor="password">Password:
                    <input type="password"/>
                 </label>
         </form>
    </div>
  )
}

export default Jsx
