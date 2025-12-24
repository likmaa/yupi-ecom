"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useLoader } from "@/hooks/Loader";
import Loader from "../SharedComponents/Loader";
import InputField from "../SharedComponents/InputField";
import PasswordField from "../SharedComponents/PasswordField";
import { toast } from "react-toastify";
import Button from "../SharedComponents/Button";
import configObj from "@/utils/config";
import { useAuth } from "@/context/AuthContext"; // Import useAuth

export default function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [redirecting, setRedirecting] = useState(false);
  const [isCookieSetting, setIsCookieSetting] = useState(false);
  const cryptoConfig = configObj;
  const { loading, showLoader, hideLoader } = useLoader();
  const { login } = useAuth(); // Use AuthContext

  useEffect(() => {
    const emailInput = document.getElementById("email") as HTMLInputElement | null;
    const passwordInput = document.getElementById("password") as HTMLInputElement | null;
    const updateStateFromAutofill = () => {
      const newemail = emailInput?.value ?? "";
      const newPassword = passwordInput?.value ?? "";
      if (newemail !== email) setEmail(newemail);
      if (newPassword !== password) setPassword(newPassword);
    };
    updateStateFromAutofill();
  }, [email, password]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    showLoader();
    try {
      const response = await fetch("http://127.0.0.1:4000/api/v1/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        const { username, email: userEmail, token } = data.user;
        setIsCookieSetting(true);

        // Use AuthContext login
        login({ user: { username, email: userEmail, token } });

        setRedirecting(true);
        router.push(`/dashboard`);
        toast.success(data.message || "Login successful");
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login Error:", error);
      toast.error("Login credentials not valid!");
    } finally {
      hideLoader();
    }
  };

  return (
    <>
      {/* Main Login Form */}
      <div
        className={`w-[80%] mx-auto h-fit ${loading || redirecting ? "filter blur-sm" : ""
          }`}
      >
        <div className="flex flex-col justify-center gap-6">
          <h2 className="text-2xl font-bold text-center text-customBlack">
            Welcome
          </h2>
          <h4 className="text-lg font-light text-center"></h4>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="mx-auto flex flex-col gap-6 items-center">
            <InputField
              id="email"
              name="email"
              type="text"
              label="Email"
              className="bg-customInputBackground h-[3.24rem] px-4"
              onBlur={(event) => setEmail(event.target.value)}
              maxLength={50}
              required={true}
            />
            <PasswordField
              id="password"
              name="password"
              label="Password"
              className="bg-customInputBackground h-[3.24rem] px-4 py-2 mt-1 block w-full border rounded-md"
              required={true}
              onChange={(event) => setPassword(event.target.value)}
              disableIcon={false}
            />
            <div className="w-full flex justify-end">
              <a
                href="/forgotPassword"
                className="text-xs text-customBlue hover:underline"
              >
                Forgot Password?
              </a>
            </div>
            <Button
              text="Login"
              className={`w-full my-2 py-2 text-white bg-customBlue rounded-lg transition-all duration-200 ${email && password
                ? "hover:bg-blue-700 cursor-pointer opacity-100"
                : "cursor-not-allowed opacity-50"
                }`}
              disabled={!email || !password}
            />
          </div>
        </form>
        {(loading || redirecting || isCookieSetting) && (
          <div className="fixed inset-0 bg-white bg-opacity-75 flex items-center justify-center z-50">
            <Loader isOpen={true} />
            {isCookieSetting && (
              <p className="text-lg font-semibold text-gray-700">
                Setting up your session...
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
}