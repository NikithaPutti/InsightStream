import { useParams, useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaExternalLinkAlt, FaHeart, FaRegHeart } from 'react-icons/fa'
import { useState, useEffect } from 'react'
import { addToFavorites, removeFromFavorites, getFavorites } from '../services/api'

const ArticleView = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isFavorite, setIsFavorite] = useState(false)

  // This is a placeholder - in a real app, you'd fetch the article by ID
  // For now, we'll just show a message to open the article in a new tab

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-6"
      >
        <FaArrowLeft />
        <span>Back</span>
      </button>

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Article View
        </h1>
        <p className="text-gray-600">
          Click "Read More" on any article card to view the full article on the publisher's website.
        </p>
      </div>
    </div>
  )
}

export default ArticleView
