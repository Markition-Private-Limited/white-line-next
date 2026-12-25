'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '../context/LanguageContext'
import aboutImg from '../assets/about_us/about_whiteline.jpg'

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

export default function AboutWhitlineSection() {
  const { trans } = useLanguage()
  const { whiteline: wl } = trans.about
  const { ref, inView } = useInView(0.1)

  const imgContainerRef = useRef<HTMLDivElement>(null)
  const [imgOffset, setImgOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = imgContainerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const center = rect.top + rect.height / 2 - window.innerHeight / 2
      setImgOffset(center * 0.15)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const fadeUp = (delay = 0): React.CSSProperties => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(36px)',
    transition: `opacity 0.85s ease ${delay}s, transform 0.85s ease ${delay}s`,
  })

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="w-full bg-white"
      style={{ paddingTop: 'clamp(48px, 6vw, 96px)', paddingBottom: 'clamp(40px, 5vw, 80px)' }}
    >
      <div className="px-6 sm:px-12 lg:px-20 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
        {/* Text */}
        <div className="flex-1 max-w-xl" style={fadeUp(0)}>
          <h2
            className="text-[#111118] leading-tight mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 'clamp(28px, 4vw, 46px)' }}
          >
            <span style={{ fontWeight: 300 }}>{wl.h1}</span>
            <br />
            <span style={{ fontWeight: 800, fontStyle: 'italic' }}>{wl.h2}</span>
          </h2>
          <p
            className="leading-relaxed"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(13px, 1.4vw, 15px)', color: '#828282' }}
          >
            {wl.sub}
          </p>
        </div>

        {/* Image */}
        <div
          ref={imgContainerRef}
          className="flex-shrink-0 w-full lg:w-[45%]"
          style={{
            ...fadeUp(0.2),
            borderRadius: 'clamp(12px, 1.5vw, 20px)',
            overflow: 'hidden',
            position: 'relative',
            height: 'clamp(280px, 38vw, 460px)',
          }}
        >
          <Image
            src={aboutImg}
            alt="White Line chauffeur in vehicle"
            fill
            placeholder="blur"
            sizes="(max-width: 1024px) 100vw, 45vw"
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
              transform: `translateY(${imgOffset}px)`,
              transition: 'transform 0.1s linear',
              willChange: 'transform',
            }}
          />
        </div>
      </div>
    </section>
  )
}
