import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Star, StarOff } from "lucide-react";
import movieDetails from "../data/movieDetailData";

const convertToEmbed = (url) => {
  if (!url) return null;
  if (url.includes("embed")) return url;

  let id = null;
  if (url.includes("youtu.be/")) id = url.split("youtu.be/")[1];
  if (url.includes("v=")) id = url.split("v=")[1]?.split("&")[0];

  return id ? `https://www.youtube.com/embed/${id}` : url;
};

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movieDetails.find((m) => m.id === Number(id));

  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [watchCount, setWatchCount] = useState(0);

  /** ✅ Load watchlist */
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("watchlist")) || [];
    setIsInWatchlist(stored.some((m) => m.id === movie?.id));
    setWatchCount(stored.length);
  }, [movie]);

  /** ✅ Add/Remove watchlist */
  const toggleWatchlist = () => {
    const stored = JSON.parse(localStorage.getItem("watchlist")) || [];
    let updated;

    if (isInWatchlist) {
      updated = stored.filter((m) => m.id !== movie.id);
    } else {
      updated = [...stored, movie];
    }

    localStorage.setItem("watchlist", JSON.stringify(updated));
    setIsInWatchlist(!isInWatchlist);
    setWatchCount(updated.length);
  };

  if (!movie)
    return (
      <p className="text-white p-6 text-xl font-semibold">
        Movie not found...
      </p>
    );

  return (
    <div className="min-h-screen bg-black text-white p-6 md:flex gap-10 animate-fadeIn">
      {/* ✅ VIDEO */}
      <div className="w-full md:w-1/2">
        {movie.url ? (
          <iframe
            src={`${convertToEmbed(movie.url)}?autoplay=1&mute=1`}
            title={movie.title}
            className="w-full h-[400px] md:h-[480px] rounded-xl shadow-xl border border-gray-800"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        ) : (
          <div className="w-full h-[400px] md:h-[480px] bg-gray-900 rounded-xl" />
        )}
      </div>

      {/* ✅ INFO */}
      <div className="w-full md:w-1/2 flex flex-col gap-6 pt-6 md:pt-0">
        <h1 className="text-4xl md:text-5xl font-extrabold flex items-center gap-4">
          {movie.title}

          {/* ✅ STAR ICON */}
          <button onClick={toggleWatchlist}>
            {isInWatchlist ? (
              <Star className="text-yellow-400 fill-yellow-400" size={32} />
            ) : (
              <StarOff className="text-gray-400" size={32} />
            )}
          </button>
        </h1>

        {/* ✅ Watchlist Count */}
        <p className="text-sm text-gray-400">
          Watchlist: <span className="text-white">{watchCount}</span>
        </p>

        {/* ✅ Tags */}
        <div className="flex flex-wrap gap-3 text-sm">
          {movie.genre?.map((g, i) => (
            <span key={i} className="px-3 py-1 bg-gray-800 rounded-full">
              {g}
            </span>
          ))}

          {movie.releaseDate && (
            <span className="px-3 py-1 bg-gray-800 rounded-full">
              {movie.releaseDate}
            </span>
          )}

          {movie.type && (
            <span className="px-3 py-1 bg-gray-800 rounded-full">
              {movie.type.toUpperCase()}
            </span>
          )}
        </div>

        {/* ✅ Description */}
        <p className="text-gray-300 leading-relaxed">
          {movie.description}
        </p>

        {/* ✅ Back Button */}
        <button
          className="bg-blue-600 px-6 py-3 rounded hover:bg-blue-700 font-bold text-lg w-fit"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        {/* ✅ Additional Info */}
        <div className="mt-6 space-y-3 text-sm text-gray-300">
          {movie.director && (
            <p>
              <b className="text-white">Director:</b> {movie.director}
            </p>
          )}

          {movie.duration && (
            <p>
              <b className="text-white">Duration:</b> {movie.duration}
            </p>
          )}

          {movie.seasons && (
            <div>
              <b className="text-white">Seasons:</b>
              <ul className="ml-4 list-disc">
                {movie.seasons.map((s, i) => (
                  <li key={i}>
                    Season {s.season} — {s.episodes} episodes
                  </li>
                ))}
              </ul>
            </div>
          )}

          {movie.cast && (
            <div>
              <b className="text-white">Cast:</b>
              <ul className="ml-4 list-disc">
                {movie.cast.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
