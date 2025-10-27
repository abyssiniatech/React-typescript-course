
const  Greet =() =>{
    const afternoon={
        backgroundColor:'green',
        border: '1px solid black',
        textAlign:"center",
        borderRadius:'20px',
        color:"white",
        padding:"10px",
    }


  const night={
        backgroundColor:'red',
        border: '1px solid black',
        textAlign:"center",
        borderRadius:'20px',
        color:"white",
        padding:"10px",
    }
      const morning={
        backgroundColor:'blue',
        border: '1px solid black',
        textAlign:"center",
        borderRadius:'20px',
        color:"white",
        padding:"10px",
    }


//    const hours =  new  Date().getHours();

console.log(hours)
        {
            if(hours <= 12){
              return (<h1 style={morning}>Good Morning</h1>)
        }
    else if(hours <=18){
            return <h1 style={afternoon}>Good afternoon</h1>
    }
    else{
        return <h1 style={night}>Good night</h1>
    }
    }
    
}
export default Greet