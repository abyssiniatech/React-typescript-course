// the basic rules of the jsx
// 1. instaed of class use className
// 2. instaed of label for use htmlFor
// there are the simple of the set of instruction
// are you ok these is the script to the local
const Jsx = () => {
  const city=[
    "New York",
    "London",
    "Tokyo",
    "Paris",
    "Sydney",

  ]

  const backEnd =["Node js","Express js","MongoDB","MySQL"]  

const stack = ["Frontend","Backend","Fullstack"]

  return (
    <div>
          <h1>Frontend Development</h1>
          <ul className="list-group text-bg-info">
          
            <li className="list-group-item">CSS</li>
            <li className="list-group-item">javascript</li>
            <li className="list-group-item">HTML</li>
            <li className="list-group-item">javascript</li>
            <li className="list-group-item">Next js</li>
            <h1>List of cities</h1>
            {city.map((citi)=>{
              return <li onClick={() => console.log(citi)} className="list-group-item text-primary" key={citi}>{citi}</li>
            })}
            <h2>List of Backend Technologies</h2>
            {backEnd.map((tech)=>{
              return <li className="list-group-item text-primary" key={tech}>{tech}</li>
            })}
            {/* list of stack */}
            <h1> Techstack</h1>
            {stack.map((stak)=>{
              return <li className="list-group-item text-primary" key={stak}>{stak}</li>
            })}
          </ul>
    </div>
  )
}

export default Jsx
