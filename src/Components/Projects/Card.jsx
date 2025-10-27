
import img from "/public/surafel.JPG"

const Card = () => {
  const fname="Surafel";
  const lname="mengist"
  return (
    <div className="bg-teal-400 text-white rounded w-[300px] text-center  m-auto">
           <img  className =' w-[50px] h-[50px] rounded-full   ' src= {img} alt="no image here"/> 
           <p>{`${fname}  ${lname}`} </p>
           <p>sura@gmail.com</p>
    </div>
  )
};

export default Card;