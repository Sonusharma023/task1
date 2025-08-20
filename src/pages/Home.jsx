import { Link } from "react-router-dom";
import Button from "../components/Button";

const Home = () => {
  return (
<div className="h-[calc(100vh-60px)] w-full max-w-[375px] flex flex-col px-5 pb-[40px] justify-end bg-light-gray border border-border-light">
  <div className="w-full">
    <h1 className="font-medium text-[28px] text-dark leading-[17px] pb-[10px]">
      Welcome to PopX
    </h1>
    <p className="font-normal text-[18px] text-dark-gray leading-[26px] pb-[29px] opacity-60">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
    </p>
    <div className="flex flex-col gap-[10px]">
        <Link to="/sign-up" >
      <Button type="button" content="Create Account" color="#ffffff" bgcolor="#6C25FF" />
      </Link>
       <Link to="/sign-in" >
      <Button type="button" content="Already Registered? Login" color="#1D2226" bgcolor="#6C25FF4B" />
      </Link>
    </div>
  </div>
</div>


  );
};

export default Home;
