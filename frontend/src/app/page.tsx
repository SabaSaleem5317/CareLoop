"use client";

import Image from "next/image";
import Login from "./Login/loginform";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center  bg-[#ddeceb]">
      <div className="flex w-full max-w-4xl h-140 rounded-2xl bg-white shadow-xl overflow-hidden">
        <div className="hidden w-1/2 bg-[#c9e7e5] p-10 md:flex flex-col items-center justify-center text-center">
          <Image
            src="./assets/images/doctors.svg"
            alt="Exam illustration"
            width={300}
            height={300}
          />
          <h2 className="mt-6 text-2xl font-bold text-gray-800">
            Careloop 
          </h2>
          <p className="mt-3 text-sm text-gray-600">
            Connect instantly with trusted doctors and get 
            personalized care anytime and anywhere
          </p>
        </div>
        {/* Right Section */}
        <div className="flex w-full md:w-1/2 flex-col items-center justify-center p-10">
        <Login/>
        </div>
      </div>
    </div>
  );
};
   
 