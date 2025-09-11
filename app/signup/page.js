import React from "react";
import SignupForm from "./components/SignupForm";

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
            Sign Up to your account to rate & review stores
          </p>
        </div>

        <SignupForm />
      </div>
    </div>
  );
};

export default page;
