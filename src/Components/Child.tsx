type ChildProps = {
 children: React.ReactNode,
 count:number,
}
const Child =({children,count}: ChildProps) =>{
    return(
     <>
      <p>child components : {count}</p>
      {children}
       </>
   )
}
export default Child