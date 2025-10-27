

const Footer = () => {
    const fullName="surafel ";
  return (
    <div className="text-white text-lg">
          <p contenteditable="true"> Created By {`${fullName}`} Mengist</p>
          <p>copywrite {new Date().getFullYear()}</p>
    </div>
  )
};

export default Footer;