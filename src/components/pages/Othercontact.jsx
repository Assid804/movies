import { RiMailAddLine, RiMessage2Line, RiUser3Line } from "@remixicon/react";
import React from "react";

const OtherContact = () => {
  const handleSend = () => alert("Message sent successfully!");

  return (
    <div className="w-full min-h-screen bg-black text-white px-4 md:px-10 py-20 font-serif">
      
      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold italic text-red-600 mb-6 text-center">
        Contact Us
      </h1>

      {/* Subtitle */}
      <p className="text-center text-gray-300 max-w-lg mx-auto mb-10">
        Want to collaborate or have questions about our movie streaming services?
        Send us a message — we’re excited to hear from you!
      </p>

      {/* FORM */}
      <form className="max-w-3xl mx-auto space-y-6">

        {/* NAME ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First Name */}
          <div>
            <label className="flex items-center gap-2 mb-1">
              <RiUser3Line size={18} />
              <span>First Name</span>
            </label>
            <input
              type="text"
              className="w-full bg-black border border-gray-600 rounded-md h-10 px-4"
              placeholder="Enter first name"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="flex items-center gap-2 mb-1">
              <RiUser3Line size={18} />
              <span>Last Name</span>
            </label>
            <input
              type="text"
              className="w-full bg-black border border-gray-600 rounded-md h-10 px-4"
              placeholder="Enter last name"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="flex items-center gap-2 mb-1">
            <RiMailAddLine size={18} />
            <span>Email</span>
          </label>
          <input
            type="email"
            className="w-full bg-black border border-gray-600 rounded-md h-10 px-4"
            placeholder="Enter your email"
          />
        </div>

        {/* MESSAGE */}
        <div>
          <label className="flex items-center gap-2 mb-1">
            <RiMessage2Line size={18} />
            <span>Message</span>
          </label>
          <textarea
            className="w-full bg-black border border-gray-600 rounded-md h-32 md:h-40 p-4"
            placeholder="Write your message..."
          ></textarea>
        </div>

        {/* BUTTON */}
        <div className="flex justify-center">
          <button
            onClick={handleSend}
            type="button"
            className="bg-red-600 hover:bg-red-700 text-white font-serif text-lg px-8 py-2 rounded-full transition"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
};

export default OtherContact;
