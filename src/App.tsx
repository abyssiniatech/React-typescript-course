
const App = () => {
  const times=new Date().getTime();
  return (
    <div>
         {
          times<12?<h1 className="bg-teal-700 text-white border-1 rounded">Good morning</h1> : <h2 className="bg-pink-700 text-white rounded border-1 text-center">Good afternoon</h2>
         }

    </div>
  )
}

export default App
