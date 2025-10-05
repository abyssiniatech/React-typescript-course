const numbers=[1,2,3,4,5];
const Array = () => {
       return (
           <div className="bg-teal-600 text-white p-4 flex flex-column gap-4  justify-center items-center">
               {numbers.map((num)=>{
                   return <p key={num}>{num}</p>
               })}
           </div>
       )
}

export default Array;