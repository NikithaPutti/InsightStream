import { Link } from 'react-router-dom'
import { FaNewspaper, FaHeart, FaCheckCircle } from 'react-icons/fa'

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition">
            <FaNewspaper className="text-3xl" />
            <div>
              <h1 className="text-2xl font-bold">InsightStream India</h1>
              <p className="text-xs text-blue-200">Your Source for Indian News</p>
            </div>
          </Link>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-1 bg-green-500/20 px-3 py-1 rounded-full text-xs">
              <FaCheckCircle className="text-green-300" />
              <span className="animate-pulse">🇮🇳 Live India News</span>
            </div>
            <Link 
              to="/" 
              className="hover:text-blue-200 transition font-medium"
            >
              Home
            </Link>
            <Link 
              to="/headlines" 
              className="hover:text-blue-200 transition font-medium"
            >
              Headlines
            </Link>
            <Link 
              to="/favorites" 
              className="flex items-center space-x-2 hover:text-blue-200 transition font-medium"
            >
              <FaHeart />
              <span>Favourites</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
