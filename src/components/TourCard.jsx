import Thumb from './Thumb.jsx'

export default function TourCard({ tour, onOpen }) {
  return (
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
  )
}
