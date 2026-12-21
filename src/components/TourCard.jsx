import Thumb from './Thumb.jsx'
import FavButton from './FavButton.jsx'

export default function TourCard({ tour, onOpen, isFav, onToggleFav }) {
  return (
    <div className="card-wrap">
      <button type="button" className="card" onClick={() => onOpen(tour.id)}>
        <Thumb tour={tour} />
        <div className="card-body">
          <div className="meta">
            <span className="badge" style={{ background: tour.color }}>{tour.typeName}</span>
            <span>{tour.region}</span>
          </div>
          <div className="card-title">{tour.title}</div>
          <div className="card-text">{tour.overview}</div>
        </div>
      </button>
      <FavButton className="fav-card" active={isFav} title={tour.title} onToggle={() => onToggleFav(tour.id)} />
    </div>
  )
}
