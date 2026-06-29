import { useState, useEffect } from 'react'
import { FaHeart } from 'react-icons/fa'
import NewsCard from '../components/NewsCard'
import Loader from '../components/Loader'
import { getFavorites } from '../services/api'

const Favorites = () => {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFavorites()
  }, [])

  const fetchFavorites = async () => {
    setLoading(true)
    try {
      const data = await getFavorites()
      setFavorites(data)
    } catch (error) {
      console.error('Error fetching favorites:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-lg p-8 mb-8 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <FaHeart className="text-4xl" />
              <h2 className="text-4xl font-bold">Saved Articles</h2>
            </div>
            <p className="text-white/90">Your personal collection of interesting stories</p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold">{favorites.length}</div>
            <div className="text-sm">Articles Saved</div>
          </div>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : favorites.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((article) => (
            <NewsCard 
              key={article.id} 
              article={article} 
              showRemove={true}
              onRemove={fetchFavorites}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <FaHeart className="text-6xl text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No favorite articles yet.</p>
          <p className="text-gray-400 text-sm mt-2">
            Start adding articles to your favorites by clicking the heart icon!
          </p>
        </div>
      )}
    </div>
  )
}

export default Favorites
