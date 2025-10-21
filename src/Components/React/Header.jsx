
import img from "./surafel.JPG"
const NavBar = () => {
  return (
    <div className="flex justify-between items-center bg-gray-100">
            <h2>My website</h2>
             <ul className="bg-gray-50 flex justify-center gap-3 items-center">
                <li>main</li>
                <li>About</li>
                <li>Contact</li>
             </ul>
             <img src= {img} className="bg-amber-50 w-[30px]"/>
    </div>
  )
}

export default NavBar
