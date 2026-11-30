'use client'
import { useEffect, useRef, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { useFleet } from '../context/FleetContext'
import type { VehicleClass } from '../context/FleetContext'

// ── Fallback images kept for rollback / empty-vehicle scenarios ──────────────
import img1  from '../assets/fleet/fleet_cars/mercedes-benz-s-class.png'
import img2  from '../assets/fleet/fleet_cars/bmw-7-series.png'
import img4  from '../assets/fleet/fleet_cars/bmw-5-series.png'
import img5  from '../assets/fleet/fleet_cars/chevrolet-suburban.png'
import img6  from '../assets/fleet/fleet_cars/chevrolet-tahoe.png'
import img7  from '../assets/fleet/fleet_cars/gmc-yukon-xl.png'
import img8  from '../assets/fleet/fleet_cars/gmc-yukon.png'
import img9  from '../assets/fleet/fleet_cars/lexus-350-2026.png'
import img10 from '../assets/fleet/fleet_cars/ford-taurus.png'
import img11 from '../assets/fleet/fleet_cars/hyundai-staria.png'
import img12 from '../assets/fleet/fleet_cars/mercedes-sprinter-14-seater.png'

const _src = (i: unknown): string => (i as { src?: string }).src ?? (i as string)

// HARDCODED_DATA — kept for rollback, not used while live data loads
const _HARDCODED_CARS = [
  { name: 'Mercedes-Benz S-Class', luggages: 3, persons: 3, category: 'First Class',      img: _src(img1),  descIdx: 0 },
  { name: 'BMW 7 Series',          luggages: 3, persons: 3, category: 'First Class',      img: _src(img2),  descIdx: 1 },
  { name: 'BMW 5 Series',          luggages: 3, persons: 3, category: 'Business Premium', img: _src(img4),  descIdx: 2 },
  { name: 'Chevrolet Suburban',    luggages: 6, persons: 7, category: 'SUV',              img: _src(img5),  descIdx: 3 },
  { name: 'Chevrolet Tahoe',       luggages: 6, persons: 7, category: 'SUV',              img: _src(img6),  descIdx: 4 },
  { name: 'GMC Yukon XL',          luggages: 6, persons: 7, category: 'SUV',              img: _src(img7),  descIdx: 5 },
  { name: 'GMC Yukon',             luggages: 6, persons: 7, category: 'SUV',              img: _src(img8),  descIdx: 6 },
  { name: 'Lexus ES350',           luggages: 3, persons: 3, category: 'Business Sedan',   img: _src(img9),  descIdx: 7 },
  { name: 'Ford Taurus',           luggages: 3, persons: 3, category: 'Economy Sedan',    img: _src(img10), descIdx: 8 },
  { name: 'Hyundai Staria',        luggages: 7, persons: 7, category: 'Van',              img: _src(img11), descIdx: 9 },
  { name: 'Mercedes Sprinter',     luggages: 10, persons: 14, category: 'Van',            img: _src(img12), descIdx: 10 },
]

// ── Live data helpers ────────────────────────────────────────────────────────
// English class names as defined in i18n — used as a lookup key
const EN_BASE_CLASSES = ['First Class', 'Business Premium', 'SUV', 'Business Sedan', 'Economy Sedan', 'Van']

// Per-class representative fallback image (used when vehicle has no photo_url)
const FALLBACK_BY_CLASS: Record<string, string> = {
  'First Class':      _src(img1),
  'Business Premium': _src(img4),
  'SUV':              _src(img5),
  'Business Sedan':   _src(img9),
  'Economy Sedan':    _src(img10),
  'Van':              _src(img11),
}

// ── Icons ────────────────────────────────────────────────────────────────────
function LuggageIcon() {
  return (
    <svg width="14" height="15" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.8125 7.21875V15.0938C7.8125 15.1808 7.77958 15.2642 7.72097 15.3258C7.66237 15.3873 7.58288 15.4219 7.5 15.4219C7.41712 15.4219 7.33763 15.3873 7.27903 15.3258C7.22042 15.2642 7.1875 15.1808 7.1875 15.0938V7.21875C7.1875 7.13173 7.22042 7.04827 7.27903 6.98673C7.33763 6.92519 7.41712 6.89062 7.5 6.89062C7.58288 6.89062 7.66237 6.92519 7.72097 6.98673C7.77958 7.04827 7.8125 7.13173 7.8125 7.21875ZM10 6.89062C9.91712 6.89062 9.83763 6.92519 9.77903 6.98673C9.72042 7.04827 9.6875 7.13173 9.6875 7.21875V15.0938C9.6875 15.1808 9.72042 15.2642 9.77903 15.3258C9.83763 15.3873 9.91712 15.4219 10 15.4219C10.0829 15.4219 10.1624 15.3873 10.221 15.3258C10.2796 15.2642 10.3125 15.1808 10.3125 15.0938V7.21875C10.3125 7.13173 10.2796 7.04827 10.221 6.98673C10.1624 6.92519 10.0829 6.89062 10 6.89062ZM12.5 6.89062C12.4171 6.89062 12.3376 6.92519 12.279 6.98673C12.2204 7.04827 12.1875 7.13173 12.1875 7.21875V15.0938C12.1875 15.1808 12.2204 15.2642 12.279 15.3258C12.3376 15.3873 12.4171 15.4219 12.5 15.4219C12.5829 15.4219 12.6624 15.3873 12.721 15.3258C12.7796 15.2642 12.8125 15.1808 12.8125 15.0938V7.21875C12.8125 7.13173 12.7796 7.04827 12.721 6.98673C12.6624 6.92519 12.5829 6.89062 12.5 6.89062ZM15.9375 5.25V17.0625C15.9375 17.3236 15.8387 17.574 15.6629 17.7586C15.4871 17.9432 15.2486 18.0469 15 18.0469H13.4375V19.6875C13.4375 19.7745 13.4046 19.858 13.346 19.9195C13.2874 19.9811 13.2079 20.0156 13.125 20.0156C13.0421 20.0156 12.9626 19.9811 12.904 19.9195C12.8454 19.858 12.8125 19.7745 12.8125 19.6875V18.0469H7.1875V19.6875C7.1875 19.7745 7.15458 19.858 7.09597 19.9195C7.03737 19.9811 6.95788 20.0156 6.875 20.0156C6.79212 20.0156 6.71263 19.9811 6.65403 19.9195C6.59542 19.858 6.5625 19.7745 6.5625 19.6875V18.0469H5C4.75136 18.0469 4.5129 17.9432 4.33709 17.7586C4.16127 17.574 4.0625 17.3236 4.0625 17.0625V5.25C4.0625 4.98893 4.16127 4.73855 4.33709 4.55394C4.5129 4.36934 4.75136 4.26562 5 4.26562H7.1875V1.96875C7.1875 1.53363 7.35212 1.11633 7.64515 0.808653C7.93817 0.500976 8.3356 0.328125 8.75 0.328125H11.25C11.4552 0.328125 11.6584 0.370561 11.8479 0.45301C12.0375 0.535459 12.2098 0.656307 12.3549 0.808653C12.4999 0.960999 12.615 1.14186 12.6936 1.34091C12.7721 1.53996 12.8125 1.7533 12.8125 1.96875V4.26562ZM7.8125 4.26562H12.1875V1.96875C12.1875 1.70768 12.0887 1.4573 11.9129 1.27269C11.7371 1.08809 11.4986 0.984375 11.25 0.984375H8.75C8.50136 0.984375 8.2629 1.08809 8.08709 1.27269C7.91127 1.4573 7.8125 1.70768 7.8125 1.96875V4.26562ZM15.3125 5.25C15.3125 5.16298 15.2796 5.07952 15.221 5.01798C15.1624 4.95645 15.0829 4.92188 15 4.92188H5C4.91712 4.92188 4.83763 4.95645 4.77903 5.01798C4.72042 5.07952 4.6875 5.16298 4.6875 5.25V17.0625C4.6875 17.1495 4.72042 17.233 4.77903 17.2945C4.83763 17.3561 4.91712 17.3906 5 17.3906H15C15.0829 17.3906 15.1624 17.3561 15.221 17.2945C15.2796 17.233 15.3125 17.1495 15.3125 17.0625V5.25Z" fill="#005C66"/>
    </svg>
  )
}

function PersonIcon() {
  return (
    <svg width="11" height="13" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 0C5.93913 0 4.92172 0.421427 4.17157 1.17157C3.42143 1.92172 3 2.93913 3 4C3 5.06087 3.42143 6.07828 4.17157 6.82843C4.92172 7.57857 5.93913 8 7 8C8.06087 8 9.07828 7.57857 9.82843 6.82843C10.5786 6.07828 11 5.06087 11 4C11 2.93913 10.5786 1.92172 9.82843 1.17157C9.07828 0.421427 8.06087 0 7 0ZM4 4C4 3.20435 4.31607 2.44129 4.87868 1.87868C5.44129 1.31607 6.20435 1 7 1C7.79565 1 8.55871 1.31607 9.12132 1.87868C9.68393 2.44129 10 3.20435 10 4C10 4.79565 9.68393 5.55871 9.12132 6.12132C8.55871 6.68393 7.79565 7 7 7C6.20435 7 5.44129 6.68393 4.87868 6.12132C4.31607 5.55871 4 4.79565 4 4ZM2.009 9C1.7456 8.99881 1.48456 9.04967 1.24087 9.14965C0.997178 9.24963 0.775636 9.39676 0.588965 9.58259C0.402293 9.76843 0.254169 9.98931 0.153097 10.2325C0.0520257 10.4758 -2.66686e-06 10.7366 1.02526e-10 11C1.02527e-10 12.691 0.833 13.966 2.135 14.797C3.417 15.614 5.145 16 7 16C8.855 16 10.583 15.614 11.865 14.797C13.167 13.967 14 12.69 14 11C14 10.4696 13.7893 9.96086 13.4142 9.58579C13.0391 9.21071 12.5304 9 12 9H2.009ZM1 11C1 10.447 1.448 10 2.009 10H12C12.2652 10 12.5196 10.1054 12.7071 10.2929C12.8946 10.4804 13 10.7348 13 11C13 12.309 12.378 13.284 11.327 13.953C10.257 14.636 8.735 15 7 15C5.265 15 3.743 14.636 2.673 13.953C1.623 13.283 1 12.31 1 11Z" fill="#005C66"/>
    </svg>
  )
}

// ── CarCard (live data) ───────────────────────────────────────────────────────
function CarCard({ name, img, description, luggages, persons, luggagesLabel, personsLabel, index }: {
  name: string
  img: string
  description: string
  luggages: number
  persons: number
  luggagesLabel: string
  personsLabel: string
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-6% 0px' }}
      transition={{ duration: 0.65, delay: (index % 3) * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-col"
      style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.07)', background: '#fff' }}
    >
      <div className="relative" style={{ height: 'clamp(180px, 22vw, 260px)', background: '#0d1117' }}>
        <img src={img} alt={name} className="absolute inset-0 w-full h-full object-cover object-center" />
      </div>

      <div className="flex flex-col" style={{ padding: 'clamp(14px, 2vw, 20px) clamp(14px, 2vw, 20px) clamp(16px, 2vw, 22px)' }}>
        <p className="mb-1" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 'clamp(15px, 1.4vw, 17px)', color: '#111118' }}>
          {name}
        </p>
        <p className="mb-4" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(12px, 1vw, 13px)', color: '#9ca3af' }}>
          {description}
        </p>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1.5">
            <LuggageIcon />
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#374151', fontWeight: 500 }}>
              {luggages} {luggagesLabel}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <PersonIcon />
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#374151', fontWeight: 500 }}>
              {persons} {personsLabel}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function FleetCarsSection() {
  const { trans, dir } = useLanguage()
  const { cars: c } = trans.fleetPage
  const { classes, vehiclesByClass, loading: classesLoading, error: classesError } = useFleet()
  const searchParams = useSearchParams()
  const router = useRouter()

  // ── Build filter keys from live classes ───────────────────────────────────
  const filterKeys = ['All', ...classes.map(cls => cls.className)]

  // Localized name for a className — falls back to raw className for unknown classes
  const getLocalizedClassName = (className: string): string => {
    const idx = EN_BASE_CLASSES.indexOf(className)
    return idx !== -1 ? (c.filters[idx + 1] ?? className) : className
  }

  // Localized categoryMeta for a class (title + desc)
  const getLocalizedMeta = (cls: VehicleClass): { title: string; desc: string } => {
    const idx = EN_BASE_CLASSES.indexOf(cls.className)
    const meta = idx !== -1 ? c.categoryMeta[idx] : null
    return { title: meta?.title ?? getLocalizedClassName(cls.className), desc: meta?.desc ?? cls.description }
  }

  // ── URL sync ──────────────────────────────────────────────────────────────
  const [activeIdx, setActiveIdx] = useState(0)
  const [filterScrolledPast, setFilterScrolledPast] = useState(false)
  const [sectionVisible, setSectionVisible] = useState(false)
  const filterBarRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const raw = searchParams.get('category')
    if (!raw) { setActiveIdx(0); return }
    const idx = filterKeys.findIndex(k => k.toLowerCase() === decodeURIComponent(raw).toLowerCase())
    if (idx !== -1) setActiveIdx(idx)
  }, [searchParams, filterKeys.join(',')])

  useEffect(() => {
    const FLEET_URL_CHANGE = 'fleet:url-change'

    const syncFromUrl = () => {
      const raw = new URLSearchParams(window.location.search).get('category')
      if (!raw) { setActiveIdx(0); return }
      const idx = filterKeys.findIndex(k => k.toLowerCase() === decodeURIComponent(raw).toLowerCase())
      if (idx !== -1) setActiveIdx(idx)
    }

    const origPush = history.pushState.bind(history)
    history.pushState = function (...args: Parameters<typeof history.pushState>) {
      origPush(...args)
      setTimeout(() => window.dispatchEvent(new Event(FLEET_URL_CHANGE)), 0)
    }

    window.addEventListener(FLEET_URL_CHANGE, syncFromUrl)
    window.addEventListener('popstate', syncFromUrl)
    return () => {
      history.pushState = origPush
      window.removeEventListener(FLEET_URL_CHANGE, syncFromUrl)
      window.removeEventListener('popstate', syncFromUrl)
    }
  }, [filterKeys.join(',')])

  useEffect(() => {
    const filterEl = filterBarRef.current
    const sectionEl = sectionRef.current
    if (!filterEl || !sectionEl) return

    const filterObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setFilterScrolledPast(false)
        else setFilterScrolledPast(entry.boundingClientRect.top < 0)
      },
      { threshold: 0, rootMargin: '-10px 0px 0px 0px' }
    )
    const sectionObs = new IntersectionObserver(
      ([entry]) => setSectionVisible(entry.isIntersecting),
      { threshold: 0 }
    )
    filterObs.observe(filterEl)
    sectionObs.observe(sectionEl)
    return () => { filterObs.disconnect(); sectionObs.disconnect() }
  }, [])

  const isFloating = filterScrolledPast && sectionVisible

  const handleFilterClick = (idx: number, fromFloating = false) => {
    setActiveIdx(idx)
    const key = filterKeys[idx]
    const url = !key || key === 'All' ? '/fleet' : `/fleet?category=${encodeURIComponent(key)}`
    router.replace(url, { scroll: false })
    if (fromFloating && gridRef.current) {
      const top = gridRef.current.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  const activeKey = filterKeys[activeIdx]

  const FilterButton = ({ idx, fromFloating = false }: { idx: number; fromFloating?: boolean }) => {
    const isActive = activeIdx === idx
    const className = filterKeys[idx]
    const label = className === 'All' ? c.filters[0] : getLocalizedClassName(className)
    if (isActive) {
      return (
        <button
          onClick={() => handleFilterClick(idx, fromFloating)}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: fromFloating ? 13 : 'clamp(12px, 1vw, 13px)',
            fontWeight: 600,
            padding: fromFloating ? '7px 16px' : '8px 18px',
            borderRadius: 999,
            border: 'none',
            background: '#005C66',
            color: '#fff',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          {label}
        </button>
      )
    }
    return (
      <button
        onClick={() => handleFilterClick(idx, fromFloating)}
        className="group relative overflow-hidden"
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: fromFloating ? 13 : 'clamp(12px, 1vw, 13px)',
          fontWeight: 400,
          padding: fromFloating ? '7px 16px' : '8px 18px',
          borderRadius: 999,
          border: '1px solid #e5e7eb',
          background: '#fff',
          color: '#6b7280',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          flexShrink: 0,
          minHeight: fromFloating ? 34 : 36,
        }}
      >
        <span className="inline-flex items-center transition duration-500 group-hover:-translate-y-[150%]">{label}</span>
        <span className="absolute inset-0 inline-flex items-center justify-center translate-y-full transition duration-500 group-hover:translate-y-0">
          <span className="absolute inset-0 skew-y-12 scale-y-0 bg-[#005C66] transition duration-500 translate-y-full group-hover:translate-y-0 group-hover:scale-150" />
          <span className="relative z-10 font-semibold text-white" style={{ fontSize: fromFloating ? 13 : 'clamp(12px, 1vw, 13px)', fontFamily: 'Inter, sans-serif' }}>
            {label}
          </span>
        </span>
      </button>
    )
  }

  // ── Loading / error helpers ────────────────────────────────────────────────
  const isLoading = classesLoading
  const isError = classesError

  function GridSkeleton() {
    return (
      <div
        className="grid gap-5"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))' }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse flex flex-col"
            style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.07)', background: '#fff' }}
          >
            <div style={{ height: 'clamp(180px, 22vw, 260px)', background: '#e5e7eb' }} />
            <div style={{ padding: '20px' }}>
              <div style={{ height: 16, background: '#e5e7eb', borderRadius: 6, marginBottom: 10, width: '70%' }} />
              <div style={{ height: 12, background: '#e5e7eb', borderRadius: 6, marginBottom: 6, width: '90%' }} />
              <div style={{ height: 12, background: '#e5e7eb', borderRadius: 6, width: '60%' }} />
            </div>
          </div>
        ))}
      </div>
    )
  }

  function ErrorState() {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: 'clamp(15px, 1.4vw, 17px)', color: '#111118', marginBottom: 8 }}>
          {c.fetchError}
        </p>
      </div>
    )
  }

  // ── Build vehicle cards for a class ───────────────────────────────────────
  function ClassVehicleGrid({ cls, startIndex }: { cls: VehicleClass; startIndex: number }) {
    const vehicles = vehiclesByClass[cls.id] ?? []
    const fallback = FALLBACK_BY_CLASS[cls.className]

    if (vehicles.length === 0) return null

    return (
      <>
        {vehicles.map((v, i) => (
          <CarCard
            key={v.id}
            name={`${v.make} ${v.model}`}
            img={v.displayImage ?? fallback ?? ''}
            description={cls.description}
            luggages={v.luggageCapacity ?? cls.luggageCapacity}
            persons={v.passengerCapacity ?? cls.passengerCapacity}
            luggagesLabel={c.luggages}
            personsLabel={c.persons}
            index={startIndex + i}
          />
        ))}
      </>
    )
  }

  return (
    <section ref={sectionRef} className="w-full bg-white" style={{ padding: 'clamp(40px, 8vw, 112px) 0', scrollMarginTop: 80 }}>
      <div className="px-6 sm:px-10 lg:px-16">

        <div className="flex flex-wrap items-center justify-between gap-5 mb-10">
          <div style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 'clamp(20px, 2.5vw, 28px)', color: '#111118', marginBottom: 6 }}>
              {c.title}
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(12px, 1vw, 13px)', color: '#9ca3af', maxWidth: 480 }}>
              {c.headerDesc}
            </p>
          </div>

          <div
            ref={filterBarRef}
            className="flex items-center justify-center sm:justify-start flex-wrap sm:flex-nowrap gap-2 no-scrollbar overflow-visible sm:overflow-x-auto"
            style={{ maxWidth: '100%', scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}
          >
            {classesLoading ? (
              // Skeleton filter buttons while classes load
              Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse"
                  style={{ width: i === 0 ? 44 : 'clamp(80px, 10vw, 120px)', height: 36, borderRadius: 999, background: '#e5e7eb', flexShrink: 0 }}
                />
              ))
            ) : (
              filterKeys.map((_, i) => <FilterButton key={filterKeys[i]} idx={i} />)
            )}
          </div>
        </div>

        <div ref={gridRef}>
          {isError ? (
            <ErrorState />
          ) : isLoading ? (
            <GridSkeleton />
          ) : activeKey === 'All' ? (
            // ── All categories view ──────────────────────────────────────────
            <div className="flex flex-col" style={{ gap: 'clamp(48px, 6vw, 80px)' }}>
              {classes.map((cls) => {
                const vehicles = vehiclesByClass[cls.id] ?? []
                if (vehicles.length === 0) return null
                const meta = getLocalizedMeta(cls)
                return (
                  <div key={cls.id}>
                    <div className="mb-6" style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                      <h3 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 'clamp(18px, 2vw, 22px)', color: '#111118', marginBottom: 4 }}>
                        {meta.title}
                      </h3>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(12px, 1vw, 13px)', color: '#9ca3af' }}>
                        {meta.desc}
                      </p>
                    </div>
                    <div
                      className="grid gap-5"
                      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))' }}
                    >
                      <ClassVehicleGrid cls={cls} startIndex={0} />
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            // ── Single category view ─────────────────────────────────────────
            (() => {
              const cls = classes.find(cl => cl.className === activeKey)
              const vehicles = cls ? (vehiclesByClass[cls.id] ?? []) : []
              if (vehicles.length === 0) {
                return (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(13px, 1.1vw, 15px)', color: '#9ca3af' }}>
                      {c.fetchEmpty}
                    </p>
                  </div>
                )
              }
              return (
                <div
                  className="grid gap-5"
                  style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))' }}
                >
                  {cls && <ClassVehicleGrid cls={cls} startIndex={0} />}
                </div>
              )
            })()
          )}
        </div>

      </div>

      <AnimatePresence>
        {isFloating && (
          <motion.div
            key="floating-filters"
            initial={{ y: -72, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -72, opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed top-4 left-0 right-0 z-30 flex justify-center px-4 pointer-events-none"
          >
            <div
              className="pointer-events-auto flex items-center gap-2"
              style={{
                background: 'rgba(255,255,255,0.94)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderRadius: 999,
                padding: '6px 10px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.13), 0 1px 0 rgba(255,255,255,0.8) inset',
                border: '1px solid rgba(0,0,0,0.07)',
                overflowX: 'auto',
                maxWidth: 'calc(100vw - 32px)',
                scrollbarWidth: 'none',
              }}
            >
              {filterKeys.map((_, i) => <FilterButton key={filterKeys[i]} idx={i} fromFloating />)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
