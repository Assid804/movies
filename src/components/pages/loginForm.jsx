import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import bgImage from "../images/859126-poster-movie-film-movies-posters.jpg";

const languages = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "pt", label: "Português" },
  { code: "de", label: "Deutsch" },
  { code: "ig", label: "Igbo" },
  { code: "yo", label: "Yoruba" },
];

const LoginForm = () => {
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignIn = () => {
    // Only navigate if both fields are filled
    if (emailOrPhone && password) {
      navigate("/plan");
    }
  };

  const isFormValid = emailOrPhone.trim() !== "" && password.trim() !== "";

  return (
    <div
      className="h-screen w-full bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* TOP — LOGO + LANGUAGE */}
      <div className="relative flex justify-between items-center px-6 py-4">
        <h1 className="text-white font-extrabold text-4xl italic">
          Sabbat Movies
        </h1>

        <select
          value={selectedLanguage}
          onChange={(e) => setSelectedLanguage(e.target.value)}
          className="bg-black/60 text-white border border-gray-500 px-3 py-2 rounded"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>

      {/* CENTER BOX */}
      <div className="relative flex justify-center items-center h-[80%]">
        <div className="bg-black/70 p-10 rounded-md w-[500px] flex flex-col gap-4 text-white">
          <h2 className="text-3xl font-bold">Sign In</h2>

          <input
            type="text"
            placeholder="Email or mobile number"
            className="bg-neutral-800 border border-neutral-700 p-3 rounded"
            value={emailOrPhone}
            onChange={(e) => setEmailOrPhone(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="bg-neutral-800 border border-neutral-700 p-3 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleSignIn}
            disabled={!isFormValid}
            className={`py-3 rounded font-semibold w-full ${
              isFormValid
                ? "bg-red-600 hover:bg-red-700 cursor-pointer"
                : "bg-red-600/50 cursor-not-allowed"
            }`}
          >
            Sign In
          </button>

          <div className="text-sm text-blue-400 hover:underline cursor-pointer">
            Forgot password?
          </div>

          <label className="flex gap-2 items-center text-sm">
            <input type="checkbox" /> Remember me
          </label>

          <p className="text-gray-400 text-sm">
            New to Sabbat Movies?{" "}
            <NavLink to={`/register`}>
            <span className="text-white hover:underline cursor-pointer">
              Sign up now.
            </span>
            </NavLink>
          </p>

          <p className="text-xs text-gray-500">
            This page is protected by Google reCAPTCHA to ensure you're not a
            bot.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
