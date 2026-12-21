import { useState } from 'react'

// 사진이 있으면 사진, 없거나 불러오지 못하면 분류 색 블록 + 지역 글자를 보여 준다.
export default function Thumb({ tour, large = false }) {
  const [failedSrc, setFailedSrc] = useState('')
  const showPhoto = tour.image && failedSrc !== tour.image

  return (
    <div className={large ? 'thumb thumb-large' : 'thumb'} style={{ background: tour.bg }}>
      {showPhoto ? (
        <>
          <img
            src={tour.image}
            alt={`${tour.title} 전경`}
            loading="lazy"
            onError={() => setFailedSrc(tour.image)}
          />
          {tour.credit && <div className="credit">{tour.credit}</div>}
        </>
      ) : (
        <>
          <div className="sun" />
          <div className="city">{tour.city}</div>
        </>
      )}
    </div>
  )
}
