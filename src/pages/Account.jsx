import photo from "../assets/photo.png"
import camera from "../assets/camera.png"
import { useLocation } from "react-router-dom";
const Account = () => {
  const location = useLocation();
  const data = location.state || {};
  return (
    <div className="h-[calc(100vh-60px)] w-full max-w-[375px] flex flex-col  pb-[40px]  bg-light-gray border border-border-light">
      <h2 className="font-normal text-[18px] pt-[27px] pb-[19px] px-5 text-dark bg-white leading-[21px] border border-border-subtle">
        Account Settings
      </h2>
      <div className="w-full px-[18px]">
        <div className=" flex gap-[20px] py-[30px] ">
          <div className=" relative">
            <img src={photo} alt="Profile picture" />
            <img src={camera} alt="Upload profile"  className=" absolute bottom-1 right-[-5px]"/>
          </div>
          <div className="">
            <h3 className="font-medium leading-[19px] text-[15px] text-dark ">  {data?.fullName.trim() || "Marry Doe"}</h3>
            <p className="font-normal leading-[19px] text-[14px] text-dark mt-[5px]">{data?.email.trim() || "Marry@Gmail.Com"}</p>
          </div>
        </div>
        <p className="font-normal text-[14px] text-dark leading-[22px] opacity-85 pb-[20px]">Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
      <div className="w-full h-full border-t border-b border-dashed border-border-default"></div>
    </div>
  );
};

export default Account;
