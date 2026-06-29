// Real News API Integration
// Using MediaStack API (mediastack.com) for real-time news
// API Key: 52fda64a4e6ec2c7dcefa367d3c244fb

const MEDIASTACK_API_KEY = '7da17f4b37f8b2f177acf32d4946134c'
const MEDIASTACK_BASE_URL = 'http://api.mediastack.com/v1'

// Helper function to get unique topic-relevant image based on article title/description
const getRelevantImage = (title, description, category, index = 0) => {
  const text = `${title} ${description}`.toLowerCase()
  
  // Multiple images per topic for variety
  const topicImages = {
    // Politics keywords
    'election|vote|voting': [
      'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&h=400&fit=crop&q=80'
    ],
    'parliament|minister|government': [
      'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&h=400&fit=crop&q=80'
    ],
    
    // Technology keywords
    'ai|artificial intelligence|robot': [
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=800&h=400&fit=crop&q=80'
    ],
    'phone|mobile|smartphone': [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop&q=80'
    ],
    'computer|laptop|software': [
      'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop&q=80'
    ],
    
    // Sports keywords
    'cricket|ipl|bat|bowl': [
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800&h=400&fit=crop&q=80'
    ],
    'football|soccer': [
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=400&fit=crop&q=80'
    ],
    
    // Entertainment keywords
    'movie|film|cinema': [
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&h=400&fit=crop&q=80'
    ],
    'music|concert|singer': [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop&q=80'
    ],
    
    // Business keywords
    'stock|market|trading': [
      'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1535320903710-d993d3d77d29?w=800&h=400&fit=crop&q=80'
    ],
    'startup|company|business': [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=400&fit=crop&q=80'
    ],
    
    // Health keywords
    'hospital|doctor|medical': [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&h=400&fit=crop&q=80'
    ],
    
    // Science keywords
    'space|satellite|rocket': [
      'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&h=400&fit=crop&q=80'
    ]
  }
  
  // Check for topic matches and return varied image
  for (const [keywords, images] of Object.entries(topicImages)) {
    const regex = new RegExp(keywords, 'i')
    if (regex.test(text)) {
      return images[index % images.length]
    }
  }
  
  // Fallback to category-specific images with variety
  return getCategoryImage(category, index)
}

// Helper function to get category-specific image with variety
const getCategoryImage = (category, index = 0) => {
  const images = {
    politics: [
      'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=800&h=400&fit=crop&q=80'
    ],
    technology: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop&q=80'
    ],
    sports: [
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&h=400&fit=crop&q=80'
    ],
    entertainment: [
      'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=400&fit=crop&q=80'
    ],
    business: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop&q=80'
    ],
    health: [
      'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&h=400&fit=crop&q=80'
    ],
    science: [
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop&q=80'
    ],
    general: [
      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&h=400&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&h=400&fit=crop&q=80'
    ]
  }
  
  const categoryImages = images[category] || images.general
  return categoryImages[index % categoryImages.length]
}

const categoryImages = {
  politics: getCategoryImage('politics'),
  technology: getCategoryImage('technology'),
  sports: getCategoryImage('sports'),
  entertainment: getCategoryImage('entertainment'),
  business: getCategoryImage('business'),
  health: getCategoryImage('health'),
  science: getCategoryImage('science'),
  general: getCategoryImage('general')
}

const categoryTitles = {
  politics: [
    'State Elections: Major Political Developments',
    'Chief Minister Announces New Policy',
    'Political Rally Draws Massive Crowd',
    'Legislative Assembly Session Begins',
    'Coalition Government Reaches Agreement',
    'Opposition Leader Addresses Press',
    'Political Party Launches Campaign',
    'Governor Approves New Bill',
    'Municipal Elections Scheduled',
    'Political Debate on Regional Issues'
  ],
  technology: [
    'AI Revolution: New Breakthrough in Machine Learning',
    'Tech Giants Announce Major Partnership',
    'Cybersecurity Alert: New Threats Emerge',
    'Smartphone Innovation Reaches New Heights',
    'Cloud Computing Transforms Business Operations',
    'Quantum Computing Makes Significant Progress',
    'Social Media Platform Launches New Features',
    'Electric Vehicle Technology Advances Rapidly',
    'Software Development Trends for 2024',
    'Data Privacy Regulations Updated Globally'
  ],
  sports: [
    'Championship Finals: Thrilling Victory',
    'Star Athlete Signs Record-Breaking Contract',
    'Olympic Preparations Reach Final Stage',
    'Underdog Team Stuns League Leaders',
    'Sports Medicine Breakthrough Announced',
    'International Tournament Kicks Off',
    'Legendary Coach Announces Retirement',
    'New Stadium Construction Completed',
    'Youth Sports Program Sees Record Participation',
    'Fitness Technology Revolutionizes Training'
  ],
  entertainment: [
    'Blockbuster Movie Breaks Box Office Records',
    'Award-Winning Series Returns for New Season',
    'Music Festival Announces Star-Studded Lineup',
    'Celebrity Couple Makes Surprise Announcement',
    'Streaming Platform Unveils Original Content',
    'Theater Production Receives Critical Acclaim',
    'Gaming Industry Reaches New Milestone',
    'Documentary Sheds Light on Important Issue',
    'Fashion Week Showcases Innovative Designs',
    'Art Exhibition Draws Record Crowds'
  ],
  business: [
    'Stock Market Reaches All-Time High',
    'Major Merger Reshapes Industry Landscape',
    'Startup Secures Massive Funding Round',
    'Economic Indicators Show Strong Growth',
    'Corporate Sustainability Initiative Launched',
    'Trade Agreement Signed Between Nations',
    'Real Estate Market Shows Resilience',
    'Cryptocurrency Regulation Debate Intensifies',
    'Retail Sector Adapts to Digital Transformation',
    'Supply Chain Innovation Improves Efficiency'
  ],
  health: [
    'Medical Breakthrough Offers New Hope',
    'Vaccination Campaign Shows Positive Results',
    'Mental Health Awareness Initiative Expands',
    'Nutrition Study Reveals Surprising Findings',
    'Healthcare Technology Improves Patient Care',
    'Fitness Trends Promote Healthier Lifestyles',
    'Medical Research Funding Increased',
    'Telemedicine Adoption Continues to Grow',
    'Public Health Campaign Targets Prevention',
    'Wellness Programs Show Measurable Benefits'
  ],
  science: [
    'Space Exploration Mission Achieves Milestone',
    'Climate Research Reveals Critical Data',
    'Archaeological Discovery Rewrites History',
    'Renewable Energy Efficiency Improves',
    'Marine Biology Study Uncovers New Species',
    'Physics Experiment Confirms Theory',
    'Environmental Conservation Effort Succeeds',
    'Astronomy Team Discovers Distant Galaxy',
    'Biotechnology Advances Medical Treatment',
    'Geological Survey Provides New Insights'
  ],
  general: [
    'Breaking: Major Development Unfolds',
    'Global Summit Addresses Key Issues',
    'Community Initiative Makes Impact',
    'Education Reform Shows Promise',
    'Transportation Infrastructure Upgraded',
    'Cultural Festival Celebrates Diversity',
    'Emergency Response System Enhanced',
    'Urban Development Project Completed',
    'International Cooperation Strengthens',
    'Public Safety Measures Implemented'
  ]
}

const generateMockArticles = (category = 'general', count = 12) => {
  const sources = ['TechCrunch', 'BBC News', 'CNN', 'The Verge', 'Reuters', 'ESPN', 'Bloomberg', 'The Guardian']
  const mockArticles = []
  const images = categoryImages[category] || categoryImages.general
  const titles = categoryTitles[category] || categoryTitles.general

  for (let i = 0; i < count; i++) {
    const titleIndex = i % titles.length
    const imageIndex = i % images.length
    
    mockArticles.push({
      source: { name: sources[Math.floor(Math.random() * sources.length)] },
      title: titles[titleIndex],
      description: `Latest updates on ${category} news. This comprehensive report covers the most important developments and their implications for the future. Stay informed with detailed analysis and expert insights.`,
      url: `https://example.com/${category}/article-${i}`,
      urlToImage: images[imageIndex],
      publishedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      content: `Full article content would appear here. This is mock data for demonstration purposes.`
    })
  }

  return mockArticles
}

// To use real News API, uncomment and configure:
// const NEWS_API_KEY = 'YOUR_API_KEY_HERE'
// const NEWS_API_BASE = 'https://newsapi.org/v2'

export const getTopHeadlines = async () => {
  try {
    const today = new Date()
    const date = today.toISOString().split('T')[0]
    
    console.log('Fetching latest news for:', date)
    
    // First try: Use alternative API which has more recent news
    try {
      const altResponse = await fetch(
        `https://saurav.tech/NewsAPI/top-headlines/category/general/in.json`
      )
      
      if (altResponse.ok) {
        const altData = await altResponse.json()
        if (altData.articles && altData.articles.length > 0) {
          // Filter out old articles (before 2024)
          const recentArticles = altData.articles.filter(article => {
            const articleDate = new Date(article.publishedAt)
            const year = articleDate.getFullYear()
            return year >= 2024 // Only articles from 2024 onwards
          })
          
          if (recentArticles.length > 0) {
            console.log('Using alternative API - fresher news, filtered:', recentArticles.length)
            return recentArticles.slice(0, 30).map((item, index) => ({
              ...item,
              urlToImage: item.urlToImage || getRelevantImage(item.title, item.description || '', 'general', index)
            }))
          }
        }
      }
    } catch (altError) {
      console.log('Alternative API failed, trying MediaStack')
    }
    
    // Fallback: Try MediaStack
    const response = await fetch(
      `${MEDIASTACK_BASE_URL}/news?access_key=${MEDIASTACK_API_KEY}&countries=in&languages=en&sort=published_desc&limit=50&offset=0`
    )
    
    if (!response.ok) {
      console.warn('MediaStack API failed, using fallback')
      return fetchIndiaNewsFromAlternative()
    }
    
    const data = await response.json()
    
    // Transform MediaStack API format to our format
    if (data.data && data.data.length > 0) {
      // Filter for South India related news
      const southIndiaNews = data.data.filter(item => {
        const text = `${item.title} ${item.description}`.toLowerCase()
        return text.includes('hyderabad') || text.includes('telangana') || 
               text.includes('andhra') || text.includes('vijayawada') || 
               text.includes('visakhapatnam') || text.includes('chennai') ||
               text.includes('bangalore') || text.includes('kerala') ||
               text.includes('india')
      })
      
      const articles = (southIndiaNews.length > 0 ? southIndiaNews : data.data).slice(0, 30).map(item => {
        const publishDate = new Date(item.published_at)
        console.log('Article date:', publishDate.toLocaleDateString())
        return {
          source: { name: item.source || 'Indian News' },
          title: item.title,
          description: item.description || 'Read the full article for more details.',
          url: item.url,
          urlToImage: item.image || getRelevantImage(item.title, item.description || '', 'general', index),
          publishedAt: item.published_at,
          content: item.description || ''
        }
      })
      
      if (articles.length > 0) return articles
    }
    
    return fetchIndiaNewsFromAlternative()
  } catch (error) {
    console.error('Error fetching top headlines:', error)
    return fetchIndiaNewsFromAlternative()
  }
}

// Fetch India-specific news from alternative API
const fetchIndiaNewsFromAlternative = async () => {
  try {
    const response = await fetch(
      `https://saurav.tech/NewsAPI/top-headlines/category/general/in.json`
    )
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    
    const data = await response.json()
    return data.articles || []
  } catch (error) {
    console.error('Alternative India API failed:', error)
    return generateMockArticles('general', 15)
  }
}

// Alternative API fallback for India news
const fetchFromAlternativeAPI = async (category) => {
  try {
    // Using News API for India-specific news
    const response = await fetch(
      `https://saurav.tech/NewsAPI/top-headlines/category/${category}/in.json`
    )
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }
    
    const data = await response.json()
    return data.articles || []
  } catch (error) {
    console.error('Alternative API also failed:', error)
    return generateMockArticles(category, 15)
  }
}

export const getNewsByCategory = async (category) => {
  try {
    const today = new Date()
    const date = today.toISOString().split('T')[0]
    
    console.log(`Fetching latest ${category} news for:`, date)
    
    // First try: Use alternative API for fresher news
    try {
      const altResponse = await fetch(
        `https://saurav.tech/NewsAPI/top-headlines/category/${category}/in.json`
      )
      
      if (altResponse.ok) {
        const altData = await altResponse.json()
        if (altData.articles && altData.articles.length > 0) {
          // Filter out old articles (before 2024)
          const recentArticles = altData.articles.filter(article => {
            const articleDate = new Date(article.publishedAt)
            const year = articleDate.getFullYear()
            return year >= 2024 // Only articles from 2024 onwards
          })
          
          if (recentArticles.length > 0) {
            console.log(`Using alternative API for ${category} - fresher news, filtered:`, recentArticles.length)
            return recentArticles.slice(0, 24).map((item, index) => ({
              ...item,
              urlToImage: item.urlToImage || getRelevantImage(item.title, item.description || '', category, index)
            }))
          }
        }
      }
    } catch (altError) {
      console.log('Alternative API failed, trying MediaStack')
    }
    
    // Fallback: Try MediaStack with category keyword
    const response = await fetch(
      `${MEDIASTACK_BASE_URL}/news?access_key=${MEDIASTACK_API_KEY}&countries=in&keywords=${category}&languages=en&sort=published_desc&limit=50`
    )
    
    if (!response.ok) {
      console.warn('MediaStack API failed for category, using fallback')
      return fetchFromAlternativeAPI(category)
    }
    
    const data = await response.json()
    
    if (data.data && data.data.length > 0) {
      // Filter out old articles
      const recentArticles = data.data.filter(item => {
        const articleDate = new Date(item.published_at)
        const year = articleDate.getFullYear()
        return year >= 2024
      })
      
      const articles = recentArticles.slice(0, 24).map((item, index) => ({
        source: { name: item.source || 'Indian News' },
        title: item.title,
        description: item.description || 'Read the full article for more details.',
        url: item.url,
        urlToImage: item.image || getRelevantImage(item.title, item.description || '', category, index),
        publishedAt: item.published_at,
        content: item.description || ''
      }))
      
      if (articles.length > 0) return articles
    }
    
    // If MediaStack has no results, use fallback
    return fetchFromAlternativeAPI(category)
  } catch (error) {
    console.error('Error fetching category news:', error)
    return fetchFromAlternativeAPI(category)
  }
}

export const searchNews = async (query) => {
  try {
    const today = new Date()
    const date = today.toISOString().split('T')[0]
    
    console.log(`Searching latest "${query}" news for:`, date)
    
    // Search India news with user query - get most recent results
    const response = await fetch(
      `${MEDIASTACK_BASE_URL}/news?access_key=${MEDIASTACK_API_KEY}&countries=in&keywords=${query}&languages=en&sort=published_desc&limit=30`
    )
    
    if (!response.ok) {
      console.warn('MediaStack API search failed, returning empty')
      return []
    }
    
    const data = await response.json()
    
    if (data.data && data.data.length > 0) {
      // Filter out old articles
      const recentArticles = data.data.filter(item => {
        const articleDate = new Date(item.published_at)
        const year = articleDate.getFullYear()
        return year >= 2024
      })
      
      return recentArticles.slice(0, 20).map((item, index) => ({
        source: { name: item.source || 'Indian News' },
        title: item.title,
        description: item.description || 'Read the full article for more details.',
        url: item.url,
        urlToImage: item.image || getCategoryImage('general'),
        publishedAt: item.published_at,
        content: item.description || ''
      }))
    }
    
    return []
  } catch (error) {
    console.error('Error searching news:', error)
    return []
  }
}
