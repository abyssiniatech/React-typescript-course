type ChildProps = {
 children: React.ReactNode,
}
const Child =({children}: ChildProps) =>{
   return(
     <>
      <p>child components</p>
      {children}
       </>
   )
}
export default Child