const InputBox = ({
  type,
  placeholder,
  name,
  label,
  required = false,
  onChange,
}) => {
  return (
    <div className="w-full flex flex-col relative">
      <input
        type={type}
        placeholder={placeholder}
        name={name}
        onChange={onChange}
        className="h-[40px] rounded-md border  text-dark border-border-default font-normal px-2 pl-5 text-[14px]"
      />
      <label className="text-primary font-normal text-[13px] leading-[17px] absolute top-[-8px] left-2 bg-light-gray px-2">
        {label}{required && <span className="text-red">*</span>}{" "}
      </label>
    </div>
  );
};

export default InputBox;
