import React from "react";
import SigninForm from "./components/SigninForm";

const page = () => {
  return (
    <div className="min-h-screen h-fit w-full py-12 flex flex-col justify-center items-center">
      <div className="w-full md:w-[30rem] h-fit py-8 px-6 md:border border-zinc-200 rounded-2xl flex flex-col gap-4 justify-center items-center">
        {/* heading */}
        <h2 className="text-4xl font-semibold">RateIt</h2>

        {/* sub heading */}
        <div className="flex flex-col items-center">
          <p className="text-zinc-400">Welcome to RateIt</p>
          <p className="text-zinc-400">
            Sign In to your account to rate and review stores
          </p>
        </div>

        <SigninForm />
      </div>
    </div>
  );
};

export default page;
