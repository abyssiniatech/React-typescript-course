import pi from "./Math.jsx"

const Module = () => {
    let radius=3;
    const doublepi =() =>{
         return <p>{ pi*pi}</p> 
    };
  
  return (
    <div>
        <p>{pi}</p>
       <p>{doublepi()}</p> 
  
        </div>
  )
};

export default Module;