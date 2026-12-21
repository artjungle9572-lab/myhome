import { useState } from 'react'

// 사진이 있으면 사진을 보여 주고, 없거나 불러오지 못하면 이미지 칸 자체를 숨긴다.
export default function Thumb({ tour, large = false }) {
  const [failedSrc, setFailedSrc] = useState('')
  const showPhoto = tour.image && failedSrc !== tour.image
  if (!showPhoto) return null

  return (
    <div className={large ? 'thumb thumb-large' : 'thumb'} style={{ background: tour.bg }}>
      <img
        src={tour.image}
        alt={`${tour.title} 전경`}
        loading="lazy"
        onError={() => setFailedSrc(tour.image)}
      />
      {tour.credit && <div className="credit">{tour.credit}</div>}
    </div>
  )
}
