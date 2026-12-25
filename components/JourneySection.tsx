'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'

import bannerImg from '../assets/home_unknown_section/banner.jpg'

const BG = '#0d3535'

export default function JourneySection() {
  const { trans, dir } = useLanguage()
  const isRtl = dir === 'rtl'
  const { journey: jrn } = trans
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
    transition: { duration: 0.85, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
  })

  return (
    <section
      ref={ref}
      className="w-full"
      style={{
        background: BG,
        padding: 'clamp(40px, 5vw, 72px) clamp(20px, 5vw, 72px)',
      }}
    >
      {/* ── Header ── */}
      <div className="text-center mb-10 sm:mb-12">
        <motion.div {...fadeUp(0)} className="flex items-center justify-center gap-3 mb-4">
          <span className="block h-px w-8" style={{ background: '#4fa8a8' }} />
          <span
            className="text-xs tracking-[0.22em] uppercase font-medium"
            style={{ fontFamily: 'Inter, sans-serif', color: '#4fa8a8' }}
          >
            {jrn.label}
          </span>
        </motion.div>

        <motion.h2
          {...fadeUp(0.1)}
          className="text-white leading-tight mb-4"
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 400,
            fontSize: 'clamp(26px, 4vw, 44px)',
          }}
        >
          {jrn.h1}
          <br />
          <span style={{ fontWeight: 700, fontStyle: 'italic' }}>{jrn.h2}</span>
        </motion.h2>

        <motion.p
          {...fadeUp(0.18)}
          className="text-white/50 mx-auto leading-relaxed"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(13px, 1.3vw, 15px)',
            maxWidth: 600,
          }}
        >
          {jrn.sub}
        </motion.p>
      </div>

      {/* ── Banner ── */}
      <motion.div
        className="relative overflow-hidden w-full"
        style={{
          borderRadius: 15,
          aspectRatio: '843 / 300',
        }}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.95, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <img
          src={(bannerImg as any).src ?? bannerImg}
          alt="Passenger in luxury vehicle"
          className="w-full h-full object-cover object-center"
          style={{ transform: isRtl ? 'scaleX(-1)' : undefined }}
        />
      </motion.div>
    </section>
  )
}


