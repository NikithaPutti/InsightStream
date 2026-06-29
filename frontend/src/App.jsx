import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Headlines from './pages/Headlines'
import Category from './pages/Category'
import Favorites from './pages/Favorites'
import ArticleView from './pages/ArticleView'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/headlines" element={<Headlines />} />
            <Route path="/category/:categoryName" element={<Category />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/article/:id" element={<ArticleView />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
