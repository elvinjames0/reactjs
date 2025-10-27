import React from "react";
import FormLogin from "./FormLogin/FormLogin";
import Lottie from "lottie-react";
import bgAnimate from "../../assets/login-animate.json";
// import hoặc nhọn là export bình thường
export default function LoginPage() {
  return (
    <div className=" w-screen h-screen bg-green-200 flex items-center py-20 px-20">
      <div className="flex w-full ">
        <div className="w-1/2 h-full ">
          <Lottie animationData={bgAnimate} loop={true} />;
        </div>
        <div className="w-1/2 mx-auto p-5 rounded bg-white">
          <FormLogin />
        </div>
      </div>
    </div>
  );
}
// muốn chỉnh size thì bọc thẻ div cho lottie scale
