import LikeButton from './LikeButton.jsx'

export default function QuoteCard({
  quote,
  author,
  loading,
  onNewQuote,
  onToggleLike,
  isLiked,
  likedCount,
}) {
  return (
    <section className="quote-panel panel">
      <div className="quote-meta">
        <p>Quote of the moment</p>
        <p className="muted">Liked quotes: {likedCount}</p>
      </div>

      <div className="quote-content">
        {loading ? 'Loading...' : quote}
      </div>

      <p className="quote-author">— {author}</p>

      <div className="action-row">
        <button
          type="button"
          className="button"
          onClick={onNewQuote}
          disabled={loading}
        >
          {loading ? 'Please wait…' : 'New Quote'}
        </button>
        <LikeButton
          liked={isLiked}
          onClick={onToggleLike}
          disabled={loading || !quote}
        />
      </div>
    </section>
  )
}
