// src/components/AboutUs.jsx
import React from 'react'
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    role: "Movie Enthusiast",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    quote: "Sabbat Movies is my go-to platform! Amazing selection of movies and series."
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Series Binger",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    quote: "I love how easy it is to find new series. The interface is sleek and smooth!"
  },
  {
    id: 3,
    name: "Alex Johnson",
    role: "Film Critic",
    image: "https://randomuser.me/api/portraits/men/56.jpg",
    quote: "A fantastic collection! The recommended section always shows the best picks."
  }
]

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
          Sabbat Movies is a premium online platform where movie and series lovers can discover, stream, and enjoy their favorite content in one place. Our goal is to make entertainment seamless and enjoyable for everyone.
        </p>
      </div>

      {/* Testimonials */}
      <div>
        <h2 className="text-3xl font-semibold text-center mb-8">What Our Users Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-900 p-6 rounded-lg shadow-lg relative">
              <FaQuoteLeft className="text-red-400 text-2xl absolute top-4 left-4" />
              <p className="text-gray-200 mt-6 mb-6">{testimonial.quote}</p>
              <FaQuoteRight className="text-red-400 text-2xl absolute bottom-4 right-4" />
              <div className="flex items-center mt-4">
                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <h3 className="font-bold">{testimonial.name}</h3>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="text-center mt-16">
        <p className="text-gray-300 mb-4">Join thousands of movie lovers today and explore endless entertainment.</p>
        <NavLink to={`/login`}>
        <button className="bg-red-400 text-black font-bold px-6 py-3 rounded hover:bg-red-600 transition">Get Started</button>
        </NavLink>
      </div>
    </div>
  )
}

export default AboutUs
