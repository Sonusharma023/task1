const RadioButton = ({ type, content, name }) => {
  return (
    <div className="flex items-center gap-3">
      <input type={type} name={name} />
      <label
        htmlFor=""
        className="font-normal text-[14px] text-dark leading-[17px]"
      > {content} </label>
    </div>
  );
};

export default RadioButton;
