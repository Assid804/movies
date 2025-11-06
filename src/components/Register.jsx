// src/components/Register.jsx
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!")
      return
    }
    console.log("Registered user:", formData)
    alert("Registration successful!")
    // Connect to backend API here
  }

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="src/components/images/859126-poster-movie-film-movies-posters.jpg"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div> {/* Dark overlay */}
      </div>

      {/* Form Container */}
      <div className="relative z-10 w-full max-w-md bg-gray-900/90 p-8 md:p-10 rounded-xl shadow-2xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-white tracking-wide">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
            required
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
            required
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
            required
          />
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            className="p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
            required
          />
          <button
            type="submit"
            className="bg-red-400 text-white font-semibold py-3 rounded-lg hover:bg-red-600 transition-all duration-300"
          >
            Register
          </button>
        </form>

        <p className="text-gray-400 mt-6 text-center">
          Already have an account?{' '}
          <NavLink
            to="/login"
            className="text-white hover:underline font-semibold"
          >
            Login
          </NavLink>
        </p>
      </div>
    </div>
  )
}

export default Register
