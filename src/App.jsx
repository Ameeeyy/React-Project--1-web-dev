import { useEffect, useState } from 'react'
import QuoteCard from './components/QuoteCard.jsx'
import StreakDisplay from './components/StreakDisplay.jsx'
import Home from './pages/Home.jsx'
import Favorites from './pages/Favorites.jsx'

const STORAGE_KEYS = {
  likedQuotes: 'dmtd-liked-quotes',
  streak: 'dmtd-streak',
  lastVisit: 'dmtd-last-visit',
}

const FALLBACK_QUOTES = [
  {
    content: 'The magic is in the doing, not just the dreaming.',
    author: 'Unknown',
  },
  {
    content: 'Small steps every day lead to big changes over time.',
    author: 'Daily Motivation Tracker',
  },
  {
    content: 'When you feel like stopping, remember why you started.',
    author: 'Motivation',
  },
  {
    content: 'Believe you can and you\'re halfway there.',
    author: 'Theodore Roosevelt',
  },
  {
    content: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
  },
  {
    content: 'Don\'t watch the clock; do what it does. Keep going.',
    author: 'Sam Levenson',
  },
  {
    content: 'Your limitation—it\'s only your imagination.',
    author: 'Unknown',
  },
  {
    content: 'Great things never come from comfort zones.',
    author: 'Unknown',
  },
  {
    content: 'Success doesn\'t just find you. You have to go out and get it.',
    author: 'Unknown',
  },
  {
    content: 'The harder you work for something, the greater you\'ll feel when you achieve it.',
    author: 'Unknown',
  },
  {
    content: 'Dream bigger. Do bigger.',
    author: 'Unknown',
  },
  {
    content: 'Don\'t stop when you\'re tired. Stop when you\'re done.',
    author: 'Unknown',
  },
  {
    content: 'Wake up with determination. Go to bed with satisfaction.',
    author: 'Unknown',
  },
  {
    content: 'Do something today that your future self will thank you for.',
    author: 'Sean Patrick Flanery',
  },
  {
    content: 'Little things make big days.',
    author: 'Unknown',
  },
  {
    content: 'It\'s going to be hard, but hard does not mean impossible.',
    author: 'Unknown',
  },
  {
    content: 'Don\'t wait for opportunity. Create it.',
    author: 'Unknown',
  },
  {
    content: 'Sometimes we\'re tested not to show our weaknesses, but to discover our strengths.',
    author: 'Unknown',
  },
  {
    content: 'The key to success is to focus on goals, not obstacles.',
    author: 'Unknown',
  },
  {
    content: 'Dream it. Believe it. Build it.',
    author: 'Unknown',
  },
  {
    content: 'The future depends on what you do today.',
    author: 'Mahatma Gandhi',
  },
  {
    content: 'Don\'t compare yourself with others. Compare yourself with who you were yesterday.',
    author: 'Unknown',
  },
  {
    content: 'Success is not final, failure is not fatal.',
    author: 'Winston Churchill',
  },
  {
    content: 'Push yourself, because no one else is going to do it for you.',
    author: 'Unknown',
  },
  {
    content: 'Sometimes we\'re tested not to show our weaknesses, but to discover our strengths.',
    author: 'Unknown',
  },
  {
    content: 'Your limitation—it\'s only your imagination.',
    author: 'Unknown',
  },
  {
    content: 'I am not afraid of storms, for I am learning how to sail my ship.',
    author: 'Louisa May Alcott',
  },
  {
    content: 'It is during our darkest moments that we must focus to see the light.',
    author: 'Aristotle',
  },
  {
    content: 'The only impossible journey is the one you never begin.',
    author: 'Tony Robbins',
  },
  {
    content: 'Success is not how high you have climbed, but how you make those around you feel when standing next to you.',
    author: 'Unknown',
  },
  {
    content: 'Don\'t be afraid to give up the good to go for the great.',
    author: 'John D. Rockefeller',
  },
  {
    content: 'I find that the harder I work, the more luck I seem to have.',
    author: 'Thomas Jefferson',
  },
  {
    content: 'The future is created by what you do, not by what you think about.',
    author: 'Peter Drucker',
  },
  {
    content: 'Great minds discuss ideas; average minds discuss events; small minds discuss people.',
    author: 'Eleanor Roosevelt',
  },
  {
    content: 'You don\'t have to be great to start, but you have to start to be great.',
    author: 'Zig Ziglar',
  },
  {
    content: 'The only limit to our realization of tomorrow will be our doubts of today.',
    author: 'Franklin D. Roosevelt',
  },
  {
    content: 'What lies behind us and what lies before us are tiny matters compared to what lies within us.',
    author: 'Ralph Waldo Emerson',
  },
  {
    content: 'Courage is resistance to fear, mastery of fear—not absence of fear.',
    author: 'Mark Twain',
  },
  {
    content: 'The greatest glory in living lies not in never falling, but in rising every time we fall.',
    author: 'Nelson Mandela',
  },
  {
    content: 'To live is the rarest thing in the world. Most people exist, that is all.',
    author: 'Oscar Wilde',
  },
  {
    content: 'The way to get started is to quit talking and begin doing.',
    author: 'Walt Disney',
  },
  {
    content: 'Your time is limited, so don\'t waste it living someone else\'s life.',
    author: 'Steve Jobs',
  },
  {
    content: 'The only person you are destined to become is the person you decide to be.',
    author: 'Ralph Waldo Emerson',
  },
]

const formatDate = (value) =>
  new Date(value).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

const toIsoDate = (date = new Date()) => date.toISOString().slice(0, 10)

const previousIsoDate = () => {
  const date = new Date()
  date.setDate(date.getDate() - 1)
  return toIsoDate(date)
}

export default function App() {
  const [quote, setQuote] = useState('')
  const [author, setAuthor] = useState('')
  const [loading, setLoading] = useState(false)
  const [likedQuotes, setLikedQuotes] = useState([])
  const [streak, setStreak] = useState(0)
  const [lastVisitDate, setLastVisitDate] = useState('')
  const [activePage, setActivePage] = useState('home')

  const currentQuoteId = `${quote}||${author}`
  const isLiked = likedQuotes.some((item) => item.id === currentQuoteId)

  useEffect(() => {
    const savedLiked = JSON.parse(localStorage.getItem(STORAGE_KEYS.likedQuotes) || '[]')
    if (Array.isArray(savedLiked)) {
      setLikedQuotes(savedLiked)
    }

    const savedStreak = Number(localStorage.getItem(STORAGE_KEYS.streak)) || 0
    const savedLastVisit = localStorage.getItem(STORAGE_KEYS.lastVisit)
    const today = toIsoDate()

    let nextStreak = 1
    if (savedLastVisit === today) {
      nextStreak = savedStreak || 1
    } else if (savedLastVisit === previousIsoDate()) {
      nextStreak = Math.max(savedStreak, 0) + 1
    } else {
      nextStreak = 1
    }

    setStreak(nextStreak)
    setLastVisitDate(today)
    localStorage.setItem(STORAGE_KEYS.lastVisit, today)
    localStorage.setItem(STORAGE_KEYS.streak, String(nextStreak))
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.likedQuotes, JSON.stringify(likedQuotes))
  }, [likedQuotes])

  useEffect(() => {
    if (lastVisitDate) {
      localStorage.setItem(STORAGE_KEYS.lastVisit, lastVisitDate)
      localStorage.setItem(STORAGE_KEYS.streak, String(streak))
    }
  }, [streak, lastVisitDate])

  useEffect(() => {
    fetchNewQuote()
  }, [])

  async function fetchNewQuote() {
    setLoading(true)
    try {
      const response = await fetch('https://api.quotable.io/random')
      if (!response.ok) {
        throw new Error('Failed to fetch quote')
      }
      const data = await response.json()
      setQuote(data.content || 'Keep going — a new quote will appear soon.')
      setAuthor(data.author || 'Unknown')
    } catch (error) {
      const fallback = FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)]
      setQuote(fallback.content)
      setAuthor(fallback.author)
      console.error('Quote API failed, using fallback quote:', error)
    } finally {
      setLoading(false)
    }
  }

  function toggleLike() {
    if (!quote) {
      return
    }

    setLikedQuotes((current) => {
      const exists = current.some((item) => item.id === currentQuoteId)
      if (exists) {
        return current.filter((item) => item.id !== currentQuoteId)
      }
      return [...current, { id: currentQuoteId, quote, author }]
    })
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Daily Motivation Tracker Dashboard</p>
          <h1>Build your daily streak with fresh quotes</h1>
        </div>
        <div className="tabs">
          <button
            type="button"
            className={activePage === 'home' ? 'tab active' : 'tab'}
            onClick={() => setActivePage('home')}
          >
            Home
          </button>
          <button
            type="button"
            className={activePage === 'favorites' ? 'tab active' : 'tab'}
            onClick={() => setActivePage('favorites')}
          >
            Favorites
          </button>
        </div>
      </header>

      {activePage === 'home' ? (
        <Home
          quote={quote}
          author={author}
          loading={loading}
          onNewQuote={fetchNewQuote}
          onToggleLike={toggleLike}
          isLiked={isLiked}
          likedCount={likedQuotes.length}
          streak={streak}
          lastVisitDate={formatDate(lastVisitDate)}
        />
      ) : (
        <Favorites likedQuotes={likedQuotes} />
      )}

      <footer className="footer">
        <p>Quote source: quotable.io • Built with React fundamentals</p>
      </footer>
    </div>
  )
}
