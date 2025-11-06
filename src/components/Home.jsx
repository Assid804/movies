import React from 'react'
import Navbar from './pages/Navbar'
import Mood from './pages/Mood'
import OtherService from './pages/OtherService'
import OtherContact from './pages/Othercontact'


const Home = () => {
  return (
    <div className="bg-black text-white min-h-screen h-[3000px]">
        <Navbar />
        <Mood />   
        <OtherService />
        <OtherContact />
    </div>
  )
}

export default Home