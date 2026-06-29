import { Link, useNavigate } from 'react-router-dom'
import { FaHeart, FaRegHeart, FaClock, FaShareAlt, FaBookmark, FaRegBookmark } from 'react-icons/fa'
import { useState, useEffect } from 'react'
import { addToFavorites, removeFromFavorites, getFavorites } from '../services/api'

const NewsCard = ({ article, showRemove = false, onRemove }) => {
  const navigate = useNavigate()
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    checkIfFavorite()
  }, [article])

  const checkIfFavorite = async () => {
    try {
      const favorites = await getFavorites()
      const exists = favorites.some(fav => fav.url === article.url)
      setIsFavorite(exists)
    } catch (error) {
      console.error('Error checking favorite:', error)
    }
  }

  const handleFavoriteToggle = async (e) => {
    e.preventDefault()
    try {
      if (isFavorite) {
        const favorites = await getFavorites()
        const favorite = favorites.find(fav => fav.url === article.url)
        if (favorite) {
          await removeFromFavorites(favorite.id)
          setIsFavorite(false)
          if (onRemove) onRemove()
        }
      } else {
        await addToFavorites(article)
        setIsFavorite(true)
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
    }
  }

  const handleShare = async (e) => {
    e.preventDefault()
    const shareData = {
      title: article.title,
      text: article.description || 'Check out this article!',
      url: article.url
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        // Fallback: Copy to clipboard
        await navigator.clipboard.writeText(article.url)
        alert('Link copied to clipboard!')
      }
    } catch (error) {
      console.error('Error sharing:', error)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden card-hover">
      {article.urlToImage && (
        <img 
          src={article.urlToImage} 
          alt={article.title}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x200?text=No+Image'
          }}
        />
      )}
      
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-blue-600 uppercase">
            {article.source?.name || 'Unknown Source'}
          </span>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleShare}
              className="text-blue-500 hover:text-blue-600 transition text-lg"
              title="Share article"
            >
              <FaShareAlt />
            </button>
            <button
              onClick={handleFavoriteToggle}
              className="text-yellow-500 hover:text-yellow-600 transition text-xl"
              title={isFavorite ? "Remove from saved" : "Save article"}
            >
              {isFavorite ? <FaBookmark /> : <FaRegBookmark />}
            </button>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {article.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {article.description || 'No description available.'}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-gray-500 text-xs">
            <FaClock className="mr-1" />
            <span>{formatDate(article.publishedAt)}</span>
          </div>
          
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
          >
            Read More →
          </a>
        </div>
      </div>
    </div>
  )
}

export default NewsCard
