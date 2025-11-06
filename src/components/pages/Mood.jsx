import React from "react";
import img from "../images/3fe61697-1af8-491c-a64b-9897336dbb2a.jpg";
import img2 from "../images/pngtree-blue-technology-sense-home-appliances-digital-psd-layered-master-map-background-image_150735.jpg";

const Mood = () => {
  return (
    <div className="w-full flex flex-col items-center py-16 md:py-24 bg-black text-white">
      {/* TITLE */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-10 text-center">
        Movies For Every Mood
      </h2>

      {/* IMAGE GROUP */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6">
        <img
          src={img}
          alt="mood-1"
          className="w-[280px] sm:w-[400px] md:w-[500px] h-[220px] sm:h-[350px] md:h-[450px] object-cover rounded-lg"
        />

        <img
          src={img2}
          alt="mood-2"
          className="w-[280px] sm:w-[400px] md:w-[500px] h-[220px] sm:h-[350px] md:h-[450px] object-cover rounded-lg"
        />
      </div>
    </div>
  );
};

export default Mood;
