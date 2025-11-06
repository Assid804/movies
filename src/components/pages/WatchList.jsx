import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Star, Trash2, Plus } from "lucide-react";

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const navigate = useNavigate();

  /** ✅ Load stored watchlist */
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("watchlist")) || [];
    setWatchlist(stored);
  }, []);

  /** ✅ Save data */
  const saveList = (data) => {
    setWatchlist(data);
    localStorage.setItem("watchlist", JSON.stringify(data));
  };

  /** ✅ Add back (if needed) */
  const addMovie = (movie) => {
    const exists = watchlist.some((m) => m.id === movie.id);
    if (!exists) {
      saveList([...watchlist, movie]);
    }
  };

  /** ✅ Remove */
  const removeMovie = (id) => {
    const updated = watchlist.filter((m) => m.id !== id);
    saveList(updated);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        ⭐ My Watchlist
      </h1>

      {watchlist.length === 0 ? (
        <p className="text-gray-400 text-lg mt-10">
          Your watchlist is empty. Browse movies and add some!
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {watchlist.map((movie) => (
            <div
              key={movie.id}
              className="group bg-gray-900 rounded-xl overflow-hidden shadow-xl hover:scale-[1.03] transition duration-300"
            >
              {/* ✅ Poster */}
              <div
                onClick={() => navigate(`/movie/${movie.id}`)}
                className="relative cursor-pointer"
              >
                <img
                  src={movie.img}
                  alt={movie.title}
                  className="w-full h-64 object-cover"
                />

                {/* ✅ Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <button
                    onClick={() => navigate(`/movie/${movie.id}`)}
                    className="px-4 py-2 bg-white/20 border border-white rounded-lg text-sm"
                  >
                    View Details
                  </button>
                </div>
              </div>

              {/* ✅ Info area */}
              <div className="p-3 flex flex-col gap-4">
                {/* ✅ Title + Star + Remove */}
                <div className="flex justify-between items-start">
                  <p className="font-bold text-md leading-tight flex items-center gap-2">
                    {movie.title}
                    <Star className="text-yellow-400 fill-yellow-400" size={16} />
                  </p>

                  <button
                    onClick={() => removeMovie(movie.id)}
                    className="p-1 text-red-400 hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {/* ✅ Labels */}
                <div className="flex gap-2 text-xs">
                  <span className="px-2 py-1 bg-gray-800 rounded-full uppercase">
                    {movie.type}
                  </span>
                  <span className="px-2 py-1 bg-gray-800 rounded-full">
                    {movie.rating}+
                  </span>
                </div>

                {/* ✅ Genre */}
                {movie.genre && (
                  <p className="text-xs text-gray-400 line-clamp-2">
                    {movie.genre.join(", ")}
                  </p>
                )}
                

                
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
