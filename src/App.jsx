import { useEffect, useMemo, useState } from 'react'
import mockTours from './data/mockTours.json'
import { REGIONS, TYPES, matchesQuery, normalizeTour } from './data/tourUtils.js'
import FilterRow from './components/FilterRow.jsx'
import TourCard from './components/TourCard.jsx'
import TourDetail from './components/TourDetail.jsx'
import './App.css'

const ALL = 'all'
const regionOptions = [{ value: ALL, label: '전체' }, ...REGIONS.map((r) => ({ value: r.code, label: r.name }))]
const typeOptions = [{ value: ALL, label: '전체' }, ...TYPES.map((t) => ({ value: t.id, label: t.name }))]

// 내일 TourAPI로 바꿀 때는 이 목록만 API 응답(items)으로 교체하면 된다.
const FAV_KEY = 'myhome-favs'

function loadFavs() {
  try {
    const v = JSON.parse(localStorage.getItem(FAV_KEY) ?? '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

const TOURS = mockTours.items.map(normalizeTour)

function App() {
  const [region, setRegion] = useState(ALL)
  const [type, setType] = useState(ALL)
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [favs, setFavs] = useState(loadFavs)
  const [onlyFavs, setOnlyFavs] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favs))
    } catch {
      // 저장이 막힌 환경에서는 이번 방문 동안만 유지한다.
    }
  }, [favs])

  const toggleFav = (id) =>
    setFavs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const results = useMemo(
    () =>
      TOURS.filter(
        (t) =>
          (region === ALL || t.areacode === region) &&
          (type === ALL || t.typeId === type) &&
          matchesQuery(t, query) &&
          (!onlyFavs || favs.includes(t.id)),
      ),
    [region, type, query, onlyFavs, favs],
  )

  const selected = TOURS.find((t) => t.id === selectedId)
  const related = selected
    ? TOURS.filter((t) => t.areacode === selected.areacode && t.id !== selected.id).slice(0, 2)
    : []

  const open = (id) => {
    setSelectedId(id)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="page">
      <header className="top">
        <div className="top-inner">
          <div className="top-bar">
            <div className="brand">주말 어디가</div>
            <div className="tagline">정부가 제공하는 국내 여행 정보를 한곳에</div>
          </div>
          <h1 className="headline">이번 주말, 어디로 갈까요?</h1>
          <div className="board">
            <FilterRow label="지역" options={regionOptions} value={region} onChange={setRegion} />
            <FilterRow label="분류" options={typeOptions} value={type} onChange={setType} />
            <div className="filter-row">
              <label className="filter-label" htmlFor="q">검색</label>
              <input
                id="q"
                type="search"
                className="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="여행지 이름이나 키워드를 입력하세요"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        {selected ? (
          <TourDetail
            tour={selected}
            related={related}
            onBack={() => setSelectedId(null)}
            onOpen={open}
            isFav={favs.includes(selected.id)}
            onToggleFav={toggleFav}
          />
        ) : (
          <>
            <div className="count-row">
              <h2>{onlyFavs ? '찜한 여행지' : '여행지'} {results.length}곳</h2>
              <button
                type="button"
                className="fav-filter"
                aria-pressed={onlyFavs}
                onClick={() => setOnlyFavs((v) => !v)}
              >
                {onlyFavs ? '♥' : '♡'} 찜한 곳만 보기 ({favs.length})
              </button>
              <div className="note">샘플 데이터입니다. 실제 공공데이터는 API 연동 후 표시돼요.</div>
            </div>
            {results.length > 0 ? (
              <div className="grid">
                {results.map((t) => (
                  <TourCard key={t.id} tour={t} onOpen={open} isFav={favs.includes(t.id)} onToggleFav={toggleFav} />
                ))}
              </div>
            ) : (
              <div className="empty">
                <div className="empty-title">{onlyFavs ? '찜한 여행지가 없어요' : '검색 결과가 없어요'}</div>
                <div className="empty-text">
                  {onlyFavs
                    ? '카드의 하트를 눌러 마음에 드는 여행지를 찜해 보세요.'
                    : '다른 키워드를 입력하거나, 지역과 분류를 바꿔 보세요.'}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default App
