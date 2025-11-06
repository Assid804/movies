import React, { useState } from "react";
import { Globe } from "lucide-react";
import { NavLink } from "react-router-dom";
import bg from "../components/images/859126-poster-movie-film-movies-posters.jpg";

const Login = () => {
  const [language, setLanguage] = useState("en");
  const [email, setEmail] = useState("");

  return (
    <div className="relative min-h-screen w-full bg-black text-white font-serif">
      {/* Background */}
      <img
        src={bg}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center px-4 sm:px-8 py-6">
        <h1 className="text-3xl md:text-5xl italic font-extrabold tracking-tight">
          Sabbat Movies
        </h1>

        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <div className="flex items-center gap-2 bg-black/40 border border-gray-400 rounded-md px-3 py-2">
            <Globe size={18} className="text-white" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent text-white text-sm outline-none"
            >
              <option value="en" className="text-black">English</option>
              <option value="es" className="text-black">Español</option>
              <option value="pt" className="text-black">Português</option>
              <option value="it" className="text-black">Italiano</option>
              <option value="fr" className="text-black">Français</option>
              <option value="ar" className="text-black">العربية</option>
              <option value="sw" className="text-black">Swahili</option>
            </select>
          </div>

          {/* Sign In */}
          <NavLink to={email ? "/loginform" : "#"}>
            <button
              disabled={!email}
              className={`rounded-md px-4 sm:px-6 py-2 text-lg md:text-xl transition ${
                email
                  ? "bg-red-700 hover:bg-red-800"
                  : "bg-gray-600 cursor-not-allowed"
              }`}
            >
              Sign In
            </button>
          </NavLink>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center text-center px-4 mt-24 md:mt-32 pb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold max-w-[700px] leading-tight">
          Unlimited movies, TV shows, and more
        </h2>

        <p className="text-lg md:text-xl mt-4 font-light">
          Watch anywhere. Cancel anytime.
        </p>

        <p className="text-md md:text-lg mt-6 font-light">
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <p className="font-serif text-xl mt-4">
          Starts at $50. Cancel anytime.
        </p>

        {/* Input + Button */}
        <div className="flex flex-col md:flex-row gap-3 mt-8 w-full max-w-[650px]">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-black/70 border border-gray-500 rounded-md text-white outline-none focus:border-white transition"
          />

          <NavLink to={email ? "/loginform" : "#"}>
            <button
              disabled={!email}
              className={`w-full md:w-auto px-6 py-3 md:text-xl font-medium rounded-md transition whitespace-nowrap ${
                email
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-gray-600 cursor-not-allowed text-gray-300"
              }`}
            >
              Get Started
            </button>
          </NavLink>
        </div>
      </main>
    </div>
  );
};

export default Login;
