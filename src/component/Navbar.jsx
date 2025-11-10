import React, { useContext } from 'react'
import { ReviewContext } from '../Context/ReviewContext'

const Navbar = () => {
  const {darkMode,toggleDarkMode} = useContext(ReviewContext);
  
  return (
    <nav className={`flex item-center justify-between px-6 py-4 shadow-md transition-all duration-300 ${darkMode ? "bg-gray-900 text-white" : "bg-sky-400 text-white"}`}>

      <h2 className='text-2xl font-bold tracking-wide'>Rating App</h2>

      <button onClick={toggleDarkMode} className={`px-4 py-2 rounded-lg font-medium shadow-md transition-all duration-300 ${darkMode ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300" : "bg-gray-800 text-white hover:bg-gray-700"}`}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

    </nav>
    
  )
}

export default Navbar