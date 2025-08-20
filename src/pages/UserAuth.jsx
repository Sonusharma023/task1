import Button from "../components/Button";
import InputBox from "../components/InputBox";
import RadioButton from "../components/RadioButton";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const UserAuth = ({ type }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "No",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/profile", { state: formData });
  };

  return (
    <div className="h-[calc(100vh-60px)] w-full max-w-[375px] flex flex-col px-5 pt-[40px] pb-[30px] justify-start bg-light-gray border border-border-light">
      <form onSubmit={handleSubmit} className="parent">
        <h1 className={`font-medium text-[28px] text-dark leading-[36px] pr-26  ${type == "sign-up" ? "pb-[22px]" : "pb-[12px]"} `}>
          {type == "sign-up"
            ? "Create your PopX account"
            : "Signin to your PopX account"}
        </h1>
        {type === "sign-in" && (
          <p className="font-normal text-[18px] text-dark-gray leading-[26px] pb-6 opacity-60">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        )}
        <div className="flex  flex-col gap-[22px] pb-[14px]">
          {type == "sign-up" && (
            <>
              <InputBox
                type="text"
                placeholder="Enter Full Name"
                name="fullName"
                label="Full Name"
                required={true}
                onChange={handleChange}
              />
              <InputBox
                type="text"
                placeholder="Enter Phone Number"
                name="phone"
                label="Phone Number"
                required={true}
                onChange={handleChange}
              />
            </>
          )}
          <InputBox
            type="email"
            placeholder="Enter email Address"
            name="email"
            label="Email Address"
            required={type === "sign-up" ? true : false}
            onChange={handleChange}
          />
          <InputBox
            type="password"
            placeholder="Enter password"
            name="password"
            label="Password"
            required={type === "sign-up" ? true : false}
            onChange={handleChange}
          />
          {type == "sign-up" && (
            <>
              <InputBox
                type="text"
                placeholder="Enter Company Name"
                name="company"
                label="Company Name"
                onChange={handleChange}
              />
              <div className="mt-[-8px]">
                <h3 className="font-normal text-[13px] text-dark leading-[17px]">
                Are you an Agency?<span className="text-red">*</span>
              </h3>
              <div className="flex items-center gap-[23px] pt-[10px]">
                <RadioButton type="radio" content="Yes" name="isAgency" />
                <RadioButton type="radio" content="No" name="isAgency" />
              </div>
              </div>
              
            </>
          )}

          {type == "sign-in" && (
            <Button type="submit" content="Login" color="#ffffff" bgcolor="#CBCBCB" />
          )}
        </div>

        <div>
          {type == "sign-up" && (
            <Button
            type="submit"
              content="Create Account"
              color="#ffffff"
              bgcolor="#6C25FF"
            />
          )}
        </div>
      </form>
    </div>
  );
};

export default UserAuth;
