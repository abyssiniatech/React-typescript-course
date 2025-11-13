const Es6 = ()=>{
    const numbers = [1,2,3,4,5]
    return (
             <div>
                   {
                    numbers.map((num,index) =>{
                          return <p key={index} className="w-12 h-12  text-center rounded border-2">{num}</p>
                    })
                   }
             </div>
    )
}
export default Es6