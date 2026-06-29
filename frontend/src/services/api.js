import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000'

// Favorites API
export const getFavorites = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/favorites`)
    return response.data
  } catch (error) {
    console.error('Error fetching favorites:', error)
    throw error
  }
}

export const addToFavorites = async (article) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/favorites`, article)
    return response.data
  } catch (error) {
    console.error('Error adding to favorites:', error)
    throw error
  }
}

export const removeFromFavorites = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/favorites/${id}`)
    return response.data
  } catch (error) {
    console.error('Error removing from favorites:', error)
    throw error
  }
}
