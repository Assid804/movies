import React from "react";
import d1 from "../images/download (10).jpg";
import d2 from "../images/download (12).jpg";
import d3 from "../images/download11.jpeg";

const OtherService = () => {
  return (
    <div className="py-20 px-4 md:px-16 bg-black">
      <h2 className="text-2xl md:text-4xl font-bold italic text-red-600 font-serif mb-10 text-center">
        Our Movie Services
      </h2>

      <div className="grid gap-12 md:grid-cols-3">
        {/* Card 1 */}
        <div className="flex flex-col items-center text-center bg-gray-900 p-6 rounded-lg shadow-md">
          <img
            className="w-40 h-40 md:w-64 md:h-64 object-cover mb-4 rounded-lg"
            src={d1}
            alt="Movie Streaming"
          />
          <h3 className="text-xl md:text-2xl text-white italic font-serif font-extrabold hover:underline cursor-pointer">
            HD Movie Streaming
          </h3>
          <p className="text-gray-300 text-base mt-4 font-serif">
            Stream top-quality movies and TV shows in HD and 4K. Enjoy smooth
            playback, subtitles, and recommended picks personalized just for you.
          </p>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col items-center text-center bg-gray-900 p-6 rounded-lg shadow-md">
          <img
            className="w-40 h-40 md:w-64 md:h-64 object-cover mb-4 rounded-lg"
            src={d2}
            alt="Exclusive Releases"
          />
          <h3 className="text-xl md:text-2xl text-white italic font-serif font-extrabold hover:underline cursor-pointer">
            Exclusive New Releases
          </h3>
          <p className="text-gray-300 text-base mt-4 font-serif">
            Get access to new releases and exclusive originals not found on any
            other platform. Stay ahead with weekly updates.
          </p>
        </div>

        {/* Card 3 */}
        <div className="flex flex-col items-center text-center bg-gray-900 p-6 rounded-lg shadow-md">
          <img
            className="w-40 h-40 md:w-64 md:h-64 object-cover mb-4 rounded-lg"
            src={d3}
            alt="Offline Downloads"
          />
          <h3 className="text-xl md:text-2xl text-white italic font-serif font-extrabold hover:underline cursor-pointer">
            Offline Downloads
          </h3>
          <p className="text-gray-300 text-base mt-4 font-serif">
            Download your favorite movies and watch offline anytime, anywhere—
            perfect for traveling and low-connection environments.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OtherService;
