const Button = ({ content, color, bgcolor,type }) => {
  return (
    <button 
    type={type}
      style={{ color: color, backgroundColor: bgcolor }}
      className="w-full h-[46px] rounded-md text-center font-medium leading-[17px] text-[16px] "
    >
      {content}
    </button>
  );
};

export default Button;
