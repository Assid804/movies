import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Star, Trash2, Plus } from "lucide-react";

const ITEMS_PER_PAGE = 8;

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);

  const navigate = useNavigate();

  /** ✅ Load stored watchlist */
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("watchlist")) || [];
    setWatchlist(stored);
    setFiltered(stored);
  }, []);

  /** ✅ Save data */
  const saveList = (data) => {
    setWatchlist(data);
    localStorage.setItem("watchlist", JSON.stringify(data));
  };

  /** ✅ Remove item */
  const removeMovie = (id) => {
    const updated = watchlist.filter((m) => m.id !== id);
    saveList(updated);
    setFiltered(updated);
  };

  /** ✅ Remove ALL */
  const clearAll = () => {
    setWatchlist([]);
    setFiltered([]);
    localStorage.removeItem("watchlist");
  };

  /** ✅ Search + Filter + Sort */
  useEffect(() => {
    let list = [...watchlist];

    // search
    if (search.trim()) {
      list = list.filter((m) =>
        m.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // type
    if (type !== "all") {
      list = list.filter((m) => m.type === type);
    }

    // sort
    if (sort === "rating-high") {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sort === "rating-low") {
      list.sort((a, b) => a.rating - b.rating);
    } else if (sort === "title") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    setFiltered(list);
    setPage(1);
  }, [search, type, sort, watchlist]);

  /** ✅ PAGINATION */
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const paginated = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  /** ✅ DOWNLOAD JSON */
  const downloadJSON = () => {
    const file = new Blob([JSON.stringify(watchlist, null, 2)], {
      type: "application/json",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "watchlist.json";
    link.click();
  };

  /** ✅ SHARE */
  const shareList = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "My Watchlist",
        text: "Check out my movies!",
      });
    } else {
      alert("Sharing not supported on this device.");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* ✅ HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          ⭐ My Watchlist
        </h1>

        {watchlist.length > 0 && (
          <button
            className="border border-red-500 text-red-500 px-4 py-1 rounded hover:bg-red-600 hover:text-white"
            onClick={clearAll}
          >
            Remove All
          </button>
        )}
      </div>

      {/* ✅ SEARCH + FILTER + SORT */}
      {watchlist.length > 0 && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            placeholder="Search..."
            className="bg-gray-800 p-2 rounded"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="bg-gray-800 p-2 rounded"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="all">All</option>
            <option value="movie">Movies</option>
            <option value="series">Series</option>
          </select>

          <select
            className="bg-gray-800 p-2 rounded"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="rating-high">Rating: High → Low</option>
            <option value="rating-low">Rating: Low → High</option>
            <option value="title">A → Z</option>
          </select>
        </div>
      )}

      {/* ✅ EMPTY STATE */}
      {watchlist.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-gray-400 text-lg">Your watchlist is empty.</p>

          <button
            onClick={() => navigate("/movies")}
            className="mt-4 bg-red-600 hover:bg-red-700 px-6 py-2 rounded text-white"
          >
            Browse Movies
          </button>
        </div>
      ) : (
        <>
          {/* ✅ MOVIE GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-4 gap-6 mt-6">
            {paginated.map((movie) => (
              <div
                key={movie.id}
                className="group bg-gray-900 rounded-xl overflow-hidden shadow-xl hover:scale-[1.03] transition duration-300"
              >
                {/* POSTER */}
                <div
                  onClick={() => navigate(`/movie/${movie.id}`)}
                  className="relative cursor-pointer"
                >
                  <img
                    src={movie.img}
                    alt={movie.title}
                    className="w-full h-64 object-cover"
                  />

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <button
                      onClick={() => navigate(`/movie/${movie.id}`)}
                      className="px-4 py-2 bg-white/20 border border-white rounded-lg text-sm"
                    >
                      View Details
                    </button>
                  </div>
                </div>

                {/* INFO */}
                <div className="p-3 flex flex-col gap-4">
                  <div className="flex justify-between items-start">
                    <p className="font-bold text-md flex items-center gap-2">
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

                  {/* TAGS */}
                  <div className="flex gap-2 text-xs">
                    <span className="px-2 py-1 bg-gray-800 rounded-full uppercase">
                      {movie.type}
                    </span>
                    <span className="px-2 py-1 bg-gray-800 rounded-full">
                      {movie.rating}+
                    </span>
                  </div>

                  {movie.genre && (
                    <p className="text-xs text-gray-400 line-clamp-2">
                      {movie.genre.join(", ")}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* ✅ PAGINATION */}
          <div className="flex justify-center items-center mt-8 gap-4">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1 border rounded disabled:opacity-30"
            >
              Prev
            </button>
            <span>
              {page} / {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1 border rounded disabled:opacity-30"
            >
              Next
            </button>
          </div>

          {/* ✅ DOWNLOAD + SHARE */}
          <div className="flex gap-4 justify-center mt-6">
            <button
              onClick={downloadJSON}
              className="bg-gray-800 px-4 py-2 rounded hover:bg-gray-700"
            >
              Download
            </button>

            <button
              onClick={shareList}
              className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
            >
              Share
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Watchlist;
