import { useState, useEffect } from 'react'
import { FaExternalLinkAlt, FaClock, FaNewspaper } from 'react-icons/fa'
import Loader from '../components/Loader'
import { getTopHeadlines } from '../services/newsApi'

const Headlines = () => {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHeadlines()
  }, [])

  const fetchHeadlines = async () => {
    setLoading(true)
    try {
      const data = await getTopHeadlines()
      
      // Filter for 2025 only
      const headlines2025 = data.filter(article => {
        const articleDate = new Date(article.publishedAt)
        const year = articleDate.getFullYear()
        return year === 2025 // Only 2025 news
      })
      
      console.log('Headlines from 2025:', headlines2025.length, 'articles')
      setArticles(headlines2025.slice(0, 5)) // Only top 5
    } catch (error) {
      console.error('Error fetching headlines:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-12 mb-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-yellow-500 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
              BREAKING
            </div>
            <div className="bg-white text-red-600 px-3 py-1 rounded-full text-sm font-bold">
              📅 {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}
            </div>
            <h2 className="text-3xl font-bold">🇮🇳 Top 5 Headlines from India - 2025</h2>
          </div>
          <p className="text-orange-100">Top 5 most important news stories from India in 2025</p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center space-x-3 mb-8">
          <h2 className="text-4xl font-bold text-gray-800">
            Top 5 Headlines - 2025
          </h2>
          <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse">
            📅 Year 2025
          </span>
        </div>

        {loading ? (
          <Loader />
        ) : articles.length > 0 ? (
          <div className="space-y-4">
            {articles.map((article, index) => (
              <div 
                key={index} 
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 border-l-4 border-red-500"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {/* Headline Number */}
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="bg-red-500 text-white font-bold text-lg px-3 py-1 rounded-full">
                        #{index + 1}
                      </span>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <FaNewspaper className="text-blue-600" />
                        <span className="font-semibold text-blue-600">{article.source?.name || 'Unknown Source'}</span>
                        <span>•</span>
                        <FaClock />
                        <span>{formatDate(article.publishedAt)}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition">
                      {article.title}
                    </h3>

                    {/* Description */}
                    {article.description && (
                      <p className="text-gray-700 mb-4 leading-relaxed">
                        {article.description}
                      </p>
                    )}

                    {/* Read Full Article Button */}
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
                    >
                      <FaExternalLinkAlt />
                      <span>Read Full Article</span>
                    </a>
                  </div>

                  {/* Thumbnail */}
                  {article.urlToImage && (
                    <div className="ml-6 flex-shrink-0">
                      <img 
                        src={article.urlToImage} 
                        alt={article.title}
                        className="w-48 h-32 object-cover rounded-lg shadow-md"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=300&fit=crop&q=80'
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No headlines available for today.</p>
            <p className="text-gray-400 text-sm mt-2">Please check back later or try refreshing the page.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Headlines
