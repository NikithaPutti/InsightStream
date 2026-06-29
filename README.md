# 📰 InsightStream India - Your Source for Indian News

A modern, full-stack news aggregator application focused on Indian news, built with React, Tailwind CSS, and JSON-Server.

## ✨ Features

- 🔥 Browse latest headlines from India
- 📂 Filter news by 7 categories (Politics, Technology, Sports, Entertainment, Business, Health, Science)
- 🔍 Search functionality on all pages
- ❤️ Save articles to favourites (offline access)
- 📤 Share articles via social media
- 📱 Fully responsive design
- 🎨 Beautiful UI with Tailwind CSS
- ⚡ Fast and smooth user experience
- 🇮🇳 India-focused news content

## 🛠 Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- Axios
- React Router DOM
- React Icons

### Backend
- JSON-Server (for local data storage)

### News API
- MediaStack API (real-time Indian news)
- Alternative API fallback

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Install Backend Dependencies**
```bash
cd backend
npm install
```

2. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

## 🚀 Running the Application

### 1. Start the Backend (JSON-Server)
```bash
cd backend
npm start
```
Backend runs on `http://localhost:5000`

### 2. Start the Frontend (React App)
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:3000`

## 📁 Project Structure

```
InsightStream/
├── backend/
│   ├── db.json              # JSON database for favourites
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── App.css
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── NewsCard.jsx
│       │   ├── CategoryMenu.jsx
│       │   ├── Loader.jsx
│       │   └── Footer.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Headlines.jsx
│       │   ├── Category.jsx
│       │   ├── Favorites.jsx
│       │   └── ArticleView.jsx
│       └── services/
│           ├── api.js
│           └── newsApi.js
└── README.md
```

## 🎯 Pages & Features

### Home Page (/)
- Latest news from India
- Search bar for finding specific news
- Category navigation menu
- Grid of news articles with images
- Date: Shows most recent news (2024-2025)

### Headlines (/headlines)
- Top 5 breaking news from 2025
- Numbered list format (#1 to #5)
- External links to read full articles
- Source and publication time
- Thumbnail images

### Category Pages
- 7 categories: Politics, Technology, Sports, Entertainment, Business, Health, Science
- Search within category
- 24 articles per category
- Only shows 2024-2025 news
- Unique images for each article

### Favourites Page
- View all saved articles
- Remove articles from favourites
- Persistent storage using JSON-Server
- Beautiful card layout

### Article View
- Complete article details
- Large hero image
- Full article content
- Save and share options
- Source attribution
- Professional reading layout

## 🔑 API Configuration

The app uses MediaStack API for real-time Indian news:
- **API Key**: Configured in `frontend/src/services/newsApi.js`
- **Country Filter**: India (in)
- **Language**: English
- **Fallback**: Alternative free API for better coverage

## 🎨 UI Highlights

- Clean, modern design with Tailwind CSS
- Smooth hover effects and transitions
- Responsive layout for all devices
- Loading states with animated spinners
- Empty states with helpful messages
- Professional footer with links
- India-focused branding

## 📝 Key Features

### Smart Image Selection
- Topic-relevant images based on article content
- Unique images for each article (no duplicates)
- India-specific imagery
- High-quality Unsplash images

### Date Filtering
- Only shows news from 2024-2025
- Filters out old articles automatically
- Console logs for debugging

### Search Functionality
- Available on home page
- Available on all category pages
- Real-time search results
- Clear button to reset

### Favourites System
- Save articles for later
- Offline access
- Remove articles anytime
- Synced with JSON-Server

## 🚀 Quick Start

1. Clone the repository
2. Install dependencies (backend & frontend)
3. Start backend: `cd backend && npm start`
4. Start frontend: `cd frontend && npm run dev`
5. Open http://localhost:3000

## 📱 Responsive Design

Works perfectly on:
- Desktop computers
- Tablets
- Mobile phones
- All screen sizes

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 📄 License

MIT License - feel free to use this project for learning or personal use!

---

**Built with ❤️ in India using React and Tailwind CSS**
