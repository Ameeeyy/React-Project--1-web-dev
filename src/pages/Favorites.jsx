export default function Favorites({ likedQuotes }) {
  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <h2>Your liked quotes</h2>
        <p>Save your favorite motivation and revisit it any time.</p>
      </div>

      {likedQuotes.length === 0 ? (
        <div className="empty-state">
          <p>No liked quotes yet.</p>
          <p>Tap the heart icon on a quote to save it here.</p>
        </div>
      ) : (
        <ul className="quote-list">
          {likedQuotes.map((item) => (
            <li key={item.id} className="quote-item">
              <blockquote>{item.quote}</blockquote>
              <cite>— {item.author}</cite>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
