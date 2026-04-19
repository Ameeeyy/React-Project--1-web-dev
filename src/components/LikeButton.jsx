export default function LikeButton({ liked, onClick, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`like-button ${liked ? 'liked' : ''}`}
    >
      {liked ? 'Unlike ❤️' : 'Like ❤️'}
    </button>
  )
}
