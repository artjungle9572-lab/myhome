export default function FavButton({ active, onToggle, title, className = '' }) {
  return (
    <button
      type="button"
      className={`fav ${className}`}
      aria-pressed={active}
      aria-label={`${title} ${active ? '찜 해제' : '찜하기'}`}
      onClick={onToggle}
    >
      <span aria-hidden="true">{active ? '♥' : '♡'}</span>
    </button>
  )
}
