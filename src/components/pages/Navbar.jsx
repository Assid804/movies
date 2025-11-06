import { RiSearch2Line, RiMenuLine, RiCloseLine } from "@remixicon/react";
import cover from "../images/people.jpg";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full bg-black text-white font-serif">
      {/* TOP NAV */}
      <div className="w-full py-5">
        <div className="w-full h-[2px] bg-white" />

        <div className="flex justify-between items-center px-5 md:px-14 mt-3">

          {/* LOGO */}
          <div className="text-lg md:text-xl italic">
            Sabbat Movies
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-6 text-sm md:text-lg">
            <NavLink to={`/login`}>
              <div className="relative cursor-pointer flex items-center gap-2">
                <RiSearch2Line size={18} className="absolute -left-5 md:left-0" />
                <span className="pl-6">Watch Now</span>
              </div>
            </NavLink>

            <NavLink to={`/about`}>
              <div className="cursor-pointer">About Us</div>
            </NavLink>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <RiCloseLine size={25} /> : <RiMenuLine size={25} />}
          </button>
        </div>

        {/* MOBILE DROPDOWN */}
        {open && (
          <div className="px-5 mt-4 flex flex-col gap-4 text-base md:hidden">
            <NavLink to={`/login`} onClick={() => setOpen(false)}>
              <div className="relative cursor-pointer flex items-center gap-2">
                <RiSearch2Line size={18} />
                <span>Watch Now</span>
              </div>
            </NavLink>

            <NavLink to={`/about`} onClick={() => setOpen(false)}>
              <div className="cursor-pointer">About Us</div>
            </NavLink>
          </div>
        )}

        <div className="w-full h-[2px] bg-white mt-4" />
      </div>

      {/* HERO IMAGE */}
      <div className="w-full px-4 md:px-10 relative">
        <img
          src={cover}
          alt=""
          className="w-full h-[300px] sm:h-[500px] md:h-[700px] object-cover"
        />

        <NavLink to={`/login`}>
          <button className="absolute left-1/2 top-[75%] -translate-x-1/2 bg-blue-600 text-white text-sm sm:text-lg font-serif rounded-full px-4 sm:px-6 py-2 hover:opacity-85 italic">
            Get Started
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
