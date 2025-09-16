import Link from "next/link";
import { FcGoogle } from "react-icons/fc";

import { useState } from "react";

export default function LoginForm () {
    const [userName, setuserName] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin(){
     const response = await fetch("http://localhost:5000/users/login", {
       method: "POST",
       headers: {
         "Content-Type": "application/json",
       },
       body: JSON.stringify({
         userName,
         password,
       }),
     });
     const data = await response.json();
     console.log(data);
     if (response.ok) {
       alert("Login successful!");
     } else {
       alert("Login failed: " + data.message);
     }  
    }

  return (
    <>
      <h1 className="mb-8 text-3xl font-bold text-gray-800">
        <span className="text-[#1b7f75]">CareLoop</span> Login
      </h1>
      <form className="w-full max-w-sm space-y-5">
        <div>
          <label
            htmlFor="username"
            className="block text-sm font-medium text-gray-700"
          >
            Username
          </label>
          <input
            id="userName"
            value = {userName}
            onChange={(e) => setuserName(e.target.value)}
            type="text"
            placeholder="sabasaleem04"
            className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-200"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <input
            id="password"
            value = {password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="********"
            className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-200"
          />
          <div className="mt-2 text-right">
            <a href="#" className="text-sm text-[#1b7f75] hover:underline">
              Forgot password?
            </a>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-gray-900 px-4 py-2 font-semibold text-white hover:bg-gray-800"
          onClick={(handleLogin)}
        >
          Sign in
        </button>

        <div className="flex items-center space-x-2">
          <div className="h-px flex-1 bg-gray-300"></div>
          <span className="text-sm text-gray-500">or</span>
          <div className="h-px flex-1 bg-gray-300"></div>
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          <FcGoogle className="mr-2 h-5 w-5"/>
          Sign in with Google
        </button>

        <p className="text-center text-sm text-gray-600">
          Are you new?{" "}
          <Link href="/register" className="text-[#1b7f75] hover:underline">
            Create an Account
          </Link>
        </p>
      </form>
    </>
  );
};
