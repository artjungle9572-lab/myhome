import { PHOTOS } from './photos.js'

// TourAPI areacode → 지역 이름
export const REGIONS = [
  { code: '1', name: '서울' },
  { code: '6', name: '부산' },
  { code: '32', name: '강원' },
  { code: '38', name: '전남' },
  { code: '39', name: '제주' },
]

// TourAPI contenttypeid → 분류 이름과 색
export const TYPES = [
  { id: '12', name: '관광지', color: '#1B7F4F', bg: 'linear-gradient(160deg,#D6EBDF,#8FC7A8)' },
  { id: '14', name: '문화시설', color: '#6B46B0', bg: 'linear-gradient(160deg,#E2D9F2,#B3A1DA)' },
  { id: '15', name: '축제공연행사', color: '#1F6FB5', bg: 'linear-gradient(160deg,#D3E7F5,#8FBCE0)' },
  { id: '39', name: '음식점', color: '#B5501A', bg: 'linear-gradient(160deg,#F8DEC9,#EBA97D)' },
]

const regionByCode = Object.fromEntries(REGIONS.map((r) => [r.code, r.name]))
const typeById = Object.fromEntries(TYPES.map((t) => [t.id, t]))

// 개요에 섞여 올 수 있는 HTML 태그를 걷어낸다.
export function cleanOverview(text) {
  return String(text ?? '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .trim()
}

// "서울특별시 종로구 ..." → "종로". 큰 글자로 보여 줄 짧은 지역 이름.
function cityFromAddress(addr1) {
  const word = String(addr1 ?? '').split(' ')[1] ?? ''
  return word.length > 2 ? word.replace(/[시군구]$/, '') : word
}

// TourAPI 항목 → 화면에서 쓰는 모양
export function normalizeTour(raw) {
  const type = typeById[raw.contenttypeid]
  const photo = PHOTOS[raw.contentid]
  const firstimage = String(raw.firstimage ?? '').trim()
  return {
    id: raw.contentid,
    title: raw.title,
    areacode: raw.areacode,
    region: regionByCode[raw.areacode] ?? '기타',
    typeId: raw.contenttypeid,
    typeName: type?.name ?? '기타',
    color: type?.color ?? '#46605A',
    bg: type?.bg ?? 'linear-gradient(160deg,#E3E9E6,#B9C7C1)',
    city: cityFromAddress(raw.addr1),
    addr: raw.addr1,
    tel: String(raw.tel ?? '').trim(),
    overview: cleanOverview(raw.overview),
    image: firstimage || photo?.src || '',
    credit: firstimage ? '' : (photo?.credit ?? ''),
  }
}

export function matchesQuery(tour, query) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return [tour.title, tour.addr, tour.overview, tour.region, tour.typeName]
    .join(' ')
    .toLowerCase()
    .includes(q)
}
