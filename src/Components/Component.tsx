const Header=() =>{
    return <h1 className="text-center">My website</h1>
}
const NavLink =()=>{
    return(
        <nav className="bg-gray-100 rounded">
            <ul className="flex justify-center gap-8 p-4 m-2 text-2xl">
                <li>one</li>
                <li>two</li>
                <li>thre</li>
                <li>four</li>
                <li>five</li>

            </ul>
        </nav>
    )
}
const Component = () => {
  return (
    <div className="bg-gray-50 ">
         <Header />
         <NavLink />
         <footer className="text-center">
              <h2>&copy;{new Date().getFullYear()}</h2>
         </footer>
    </div>
  )
}

export default Component
