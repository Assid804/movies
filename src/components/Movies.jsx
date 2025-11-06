import React, { useState, useEffect, useRef } from 'react'
import { Md18UpRating } from 'react-icons/md'
import { NavLink, useNavigate } from "react-router-dom"
import moviesData from './data/moviesData'
import { RiUser2Line } from 'react-icons/ri'

const Movies = () => {
  const [search, setSearch] = useState("")
  const [filterType, setFilterType] = useState("all") // "all", "movie", "series"
  const sliderRef = useRef()
  const [currentIndex, setCurrentIndex] = useState(0)

  // Filter movies based on search and type
  const filteredMovies = moviesData.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase()) &&
    (filterType === "all" || movie.type === filterType)
  )

  
  const navigate = useNavigate(); 

  const featuredMovies = filteredMovies.slice(0, 10) // top 10 for carousel

  // Auto scroll every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (!sliderRef.current) return
      const nextIndex = (currentIndex + 1) % featuredMovies.length
      setCurrentIndex(nextIndex)
      sliderRef.current.scrollTo({
        left: nextIndex * sliderRef.current.clientWidth,
        behavior: 'smooth'
      })
    }, 4000)

    return () => clearInterval(interval)
  }, [currentIndex, featuredMovies.length])

  // Manual scroll
  const scroll = (direction) => {
    let nextIndex
    if (direction === "left") {
      nextIndex = currentIndex === 0 ? featuredMovies.length - 1 : currentIndex - 1
    } else {
      nextIndex = (currentIndex + 1) % featuredMovies.length
    }
    setCurrentIndex(nextIndex)
    sliderRef.current.scrollTo({
      left: nextIndex * sliderRef.current.clientWidth,
      behavior: 'smooth'
    })
  }

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://lab325.com/wp-content/uploads/2024/09/All-movies-in-one-place-1024x572.png"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="relative z-10 p-5">
        {/* Header */}
        <div className="text-3xl font-serif italic mb-5">Sabbat Movies</div>

        <div className="text-3xl font-serif italic mb-5 lg:ml-[1200px] lg:mt-[-40px] cursor-pointer"><RiUser2Line size={30} /></div>

        {/* Filters and Search */}
        <div className="flex justify-between items-center mb-5 flex-wrap gap-2">
          <input
            type="text"
            placeholder="Search movies or series..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 w-[250px] md:w-[300px] rounded-lg shadow text-black"
          />

          <div className="flex gap-2">
            <button
              className={`px-3 py-1 rounded ${filterType === "all" ? "bg-red-600" : "bg-gray-600"}`}
              onClick={() => setFilterType("all")}
            >
              All
            </button>
            <button
              className={`px-3 py-1 rounded ${filterType === "movie" ? "bg-red-600" : "bg-gray-600"}`}
              onClick={() => setFilterType("movie")}
            >
              Movies
            </button>
            <button
              className={`px-3 py-1 rounded ${filterType === "series" ? "bg-red-600" : "bg-gray-600"}`}
              onClick={() => setFilterType("series")}
            >
              Series
            </button>
             
              <NavLink to={`/watchlist`}>
            <button
              className={`px-3 py-1 rounded ${filterType === "watchlist" ? "bg-red-600" : "bg-gray-600"}`}
            >
              Watchlist
            </button>
            </NavLink>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Recommended {filterType === "all" ? "Movies & Series" : filterType === "movie" ? "Movies" : "Series"}</h2>
          <div className="relative">
            <button
              onClick={() => scroll("left")}
              className="absolute top-1/2 -translate-y-1/2 left-2 z-10 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-80"
            >
              ◀
            </button>

            <div ref={sliderRef} className="overflow-hidden w-full rounded-lg">
              <div className="flex transition-transform">
                {featuredMovies?.map((movie) => (
                  <div
                    key={movie.id}
                    className="flex-shrink-0 w-full md:w-[400px] lg:w-[500px] h-[400px] mx-2 relative cursor-pointer rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform"
                  >
                    <img
                      src={movie.img}
                      alt={movie.title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                    {/* Overlay for title, type, and rating */}
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-transparent to-transparent p-4">
                      <h3 className="font-bold text-lg">{movie.title}</h3>
                      <p className="text-sm">{movie.type.toUpperCase()}</p>
                    
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => scroll("right")}
              className="absolute top-1/2 -translate-y-1/2 right-2 z-10 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-80"
            >
              ▶
            </button>
          </div>
        </div>

        {/* Main movie grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
          {filteredMovies.map(movie => (
             <div
              key={movie.id}
              onClick={() => navigate(`/movie/${movie.id}`)}
              className="w-[240px] h-96 bg-white rounded-lg cursor-pointer shadow-md hover:shadow-xl hover:scale-105 transition-transform relative overflow-hidden"
            >
              <img
                src={movie.img}
                alt={movie.title}
                className="w-full h-[330px] object-cover"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-transparent to-transparent p-2 text-white">
                <a href={movie.url} className="text-sm font-semibold text-black">{movie.title}</a>
                <span className="absolute top-2 left-2 bg-red-600 px-1 rounded text-xs mt-[-350px]">{movie.type}</span>
                <Md18UpRating className="absolute bottom-2 right-2 text-amber-400" size={24} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Movies
