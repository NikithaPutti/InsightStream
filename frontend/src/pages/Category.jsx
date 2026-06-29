import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { FaSearch } from 'react-icons/fa'
import NewsCard from '../components/NewsCard'
import CategoryMenu from '../components/CategoryMenu'
import Loader from '../components/Loader'
import { getNewsByCategory, searchNews } from '../services/newsApi'

const Category = () => {
  const { categoryName } = useParams()
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    fetchCategoryNews()
  }, [categoryName])

  const fetchCategoryNews = async () => {
    setLoading(true)
    try {
      const data = await getNewsByCategory(categoryName)
      setArticles(data)
    } catch (error) {
      console.error('Error fetching category news:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) {
      fetchCategoryNews()
      setIsSearching(false)
      return
    }

    setLoading(true)
    setIsSearching(true)
    try {
      const data = await searchNews(`${searchQuery} ${categoryName}`)
      setArticles(data)
    } catch (error) {
      console.error('Error searching news:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <CategoryMenu />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <h2 className="text-4xl font-bold text-gray-800 capitalize">
              🇮🇳 {categoryName} News from India
            </h2>
            <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold">
              📅 {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-2 max-w-2xl">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${categoryName} news...`}
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Search
            </button>
            {isSearching && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setIsSearching(false)
                  fetchCategoryNews()
                }}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-semibold"
              >
                Clear
              </button>
            )}
          </form>
        </div>

        {loading ? (
          <Loader />
        ) : articles.length > 0 ? (
          <>
            {isSearching && (
              <p className="text-gray-600 mb-4">
                Found {articles.length} results for "{searchQuery}" in {categoryName}
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article, index) => (
                <NewsCard key={`${article.url}-${index}`} article={article} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {isSearching ? `No results found for "${searchQuery}"` : 'No articles found in this category.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Category
