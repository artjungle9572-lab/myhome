import Thumb from './Thumb.jsx'
import FavButton from './FavButton.jsx'

export default function TourDetail({ tour, related, onBack, onOpen, isFav, onToggleFav }) {
  return (
    <>
      <button type="button" className="back" onClick={onBack}>목록으로 돌아가기</button>
      <article className="detail">
        <Thumb tour={tour} large />
        <div className="detail-info">
          <div className="meta">
            <span className="badge" style={{ background: tour.color }}>{tour.typeName}</span>
            <span>{tour.region}</span>
          </div>
          <div className="detail-head">
            <h2 className="detail-title">{tour.title}</h2>
            <FavButton active={isFav} title={tour.title} onToggle={() => onToggleFav(tour.id)} />
          </div>
          <p className="detail-text">{tour.overview}</p>
          <dl className="facts">
            <dt>주소</dt>
            <dd>{tour.addr}</dd>
            <dt>전화</dt>
            <dd className={tour.tel ? '' : 'muted'}>{tour.tel || '전화번호 정보가 없어요.'}</dd>
            <dt>이용 정보</dt>
            <dd className="muted">이용 시간과 요금은 공공데이터 연동 후 표시돼요.</dd>
          </dl>
        </div>
      </article>

      {related.length > 0 && (
        <section className="related">
          <h3>같은 지역의 다른 여행지</h3>
          <div className="related-grid">
            {related.map((r) => (
              <button key={r.id} type="button" className="related-card" onClick={() => onOpen(r.id)}>
                <div className="meta">
                  <span className="badge" style={{ background: r.color }}>{r.typeName}</span>
                  <span>{r.region}</span>
                </div>
                <div className="card-title">{r.title}</div>
                <div className="card-text">{r.overview}</div>
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
