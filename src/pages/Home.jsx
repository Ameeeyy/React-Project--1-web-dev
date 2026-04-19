import StreakDisplay from '../components/StreakDisplay.jsx'
import QuoteCard from '../components/QuoteCard.jsx'

export default function Home({
  quote,
  author,
  loading,
  onNewQuote,
  onToggleLike,
  isLiked,
  likedCount,
  streak,
  lastVisitDate,
}) {
  return (
    <div className="content-grid">
      <div className="panel">
        <StreakDisplay streak={streak} lastVisitDate={lastVisitDate} />
        <div className="liked-summary">
          <p>Total liked quotes</p>
          <strong>{likedCount}</strong>
        </div>
      </div>

      <QuoteCard
        quote={quote}
        author={author}
        loading={loading}
        onNewQuote={onNewQuote}
        onToggleLike={onToggleLike}
        isLiked={isLiked}
        likedCount={likedCount}
      />
    </div>
  )
}
