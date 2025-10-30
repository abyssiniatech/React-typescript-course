import Footer from "./Footer";
import Header from "./Header";
import Note from "./Note";


const KepperApp = () => {
  return (
    <div className="bg-gray-50">
      <Header />
        <Note />
      <Footer />
    </div>
  )
};

export default KepperApp;