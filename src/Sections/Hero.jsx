import React, { useEffect, useRef } from 'react'
import { useTheme } from '../context/useTheme'
import { usePortfolioContent } from '../context/usePortfolioContent'
import '../styles/hero.css'

const FLOATING_BADGES = [
  {
    label: 'React & Angular',
    icon: 'fas fa-layer-group',
    iconColor: 'text-cyan-400',
    position: '-left-2 sm:-left-10 top-2 sm:top-6',
    burst: 'badge-burst-left',
    float: 'badge-float-slow',
    delay: '0.24s',
  },
  {
    label: 'TypeScript',
    icon: 'fas fa-code',
    iconColor: 'text-blue-400',
    position: '-right-2 sm:-right-10 top-6 sm:top-12',
    burst: 'badge-burst-right',
    float: 'badge-float-alt',
    delay: '0.3s',
  },
  {
    label: 'Laravel PHP & Node.js',
    icon: 'fas fa-bolt',
    iconColor: 'text-amber-400',
    position: '-left-2 sm:-left-9 bottom-8 sm:bottom-12',
    burst: 'badge-burst-left',
    float: 'badge-float-alt',
    delay: '0.36s',
  },
]

const HERO_HIGHLIGHTS = [
  { icon: 'fas fa-cubes', text: 'Full-Stack Architecture' },
  { icon: 'fas fa-shield-halved', text: 'Secure REST & RBAC' },
  { icon: 'fas fa-gauge-high', text: 'High-Performance UI' },
]

function Hero() {
  const { isDark } = useTheme()
  const { content } = usePortfolioContent()
  const hero = content.hero
  const heroRef = useRef(null)
  const boundsRef = useRef(null)
  const rafRef = useRef(0)

  useEffect(() => {
    const clearBounds = () => {
      boundsRef.current = null
    }
    window.addEventListener('resize', clearBounds, { passive: true })
    return () => {
      window.removeEventListener('resize', clearBounds)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handleMouseEnter = () => {
    if (heroRef.current) {
      boundsRef.current = heroRef.current.getBoundingClientRect()
    }
  }

  const handleMouseMove = (event) => {
    if (!heroRef.current) return
    const clientX = event.clientX
    const clientY = event.clientY
    if (rafRef.current) return

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0
      const el = heroRef.current
      if (!el) return
      const rect = boundsRef.current || (boundsRef.current = el.getBoundingClientRect())
      const mx = (clientX - rect.left) / rect.width - 0.5
      const my = (clientY - rect.top) / rect.height - 0.5
      el.style.setProperty('--mx', mx.toFixed(3))
      el.style.setProperty('--my', my.toFixed(3))
    })
  }

  const handleMouseLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    boundsRef.current = null
    if (!heroRef.current) return
    heroRef.current.style.setProperty('--mx', '0')
    heroRef.current.style.setProperty('--my', '0')
  }

  const pillSurface = isDark
    ? 'bg-slate-900/95 border-blue-500/35 text-slate-100 shadow-lg shadow-blue-950/40'
    : 'bg-white/95 border-blue-200 text-slate-800 shadow-md shadow-blue-500/10'

  return (
    <div
      id='hero'
      ref={heroRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${
        isDark
          ? 'bg-linear-to-t from-slate-950 via-slate-900 to-slate-950 text-white'
          : 'bg-linear-to-t from-slate-50 via-white to-slate-50 text-slate-900'
      } relative overflow-hidden min-h-screen flex items-center justify-center px-4 sm:px-8 lg:px-16 py-14 sm:py-20 transition-colors duration-300`}
    >
      {/* Subtle perspective dot grid */}
      <div
        aria-hidden='true'
        className={`pointer-events-none absolute inset-0 ${
          isDark ? 'hero-dot-grid-dark' : 'hero-dot-grid-light'
        }`}
      />

      {/* Ambient aurora orbs gliding in from left and right edges (radial-gradient, zero blur filter) */}
      <div
        aria-hidden='true'
        className='hero-orb-left pointer-events-none absolute -left-32 top-8 h-80 w-80 sm:h-112 sm:w-112 rounded-full'
      />
      <div
        aria-hidden='true'
        className='hero-orb-right pointer-events-none absolute -right-32 bottom-6 h-80 w-80 sm:h-112 sm:w-112 rounded-full'
      />

      {/* Opening diagonal light beam sweeping from the side */}
      <div
        aria-hidden='true'
        className='hero-opening-streak pointer-events-none absolute top-1/3 left-0 h-0.5 w-80 sm:w-md opacity-0'
      />

      <div className='relative z-10 max-w-7xl w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-14'>
        {/* LEFT STAGE: Portrait & Orbiting Rings + Side-Bursting Badges */}
        <div
          className='left-side hero-enter-left flex-1 flex justify-center'
          style={{ animationDelay: '0.02s' }}
        >
          <div className='hero-parallax-slow relative group p-4 sm:p-6'>
            {/* Outer rotating dashed cyber ring */}
            <div
              aria-hidden='true'
              className={`hero-orbit-ring pointer-events-none absolute inset-0 rounded-full border-2 border-dashed ${
                isDark ? 'border-blue-500/35' : 'border-blue-500/30'
              }`}
            >
              <span className='absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]' />
              <span className='absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]' />
            </div>

            {/* Inner counter-rotating ring */}
            <div
              aria-hidden='true'
              className={`hero-orbit-ring-reverse pointer-events-none absolute inset-3 sm:inset-4 rounded-full border ${
                isDark ? 'border-cyan-400/25' : 'border-cyan-500/25'
              }`}
            />

            {/* Glowing pulse halo (radial-gradient, zero filter:blur) */}
            <div
              aria-hidden='true'
              className='hero-portrait-halo pointer-events-none absolute inset-0 rounded-full opacity-75 group-hover:opacity-100 transition-opacity duration-300 animate-pulse'
            />

            {/* Portrait frame */}
            <div className='image relative w-52 h-52 sm:w-68 sm:h-68 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl transition-transform duration-300 group-hover:scale-105'>
              <img
                src={hero.image}
                alt={hero.name}
                fetchPriority='high'
                decoding='async'
                className='w-full h-full object-cover'
              />
            </div>

            {/* Tech badges popping out to the sides (decoupled parallax & float layers, no moving backdrop-blur) */}
            {FLOATING_BADGES.map((badge) => (
              <div
                key={badge.label}
                className={`${badge.burst} absolute ${badge.position} z-20`}
                style={{ animationDelay: badge.delay }}
              >
                <div className='hero-parallax-fast'>
                  <div
                    className={`${badge.float} flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs sm:text-sm font-semibold transition-transform duration-200 hover:scale-110 ${pillSurface}`}
                  >
                    <i className={`${badge.icon} ${badge.iconColor}`} />
                    <span>{badge.label}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Live availability badge bursting to bottom-right */}
            <div
              className='badge-burst-right absolute -right-2 sm:-right-8 bottom-2 sm:bottom-5 z-20'
              style={{ animationDelay: '0.42s' }}
            >
              <div className='hero-parallax-fast'>
                <a
                  href='#contact'
                  className={`badge-float-slow flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs sm:text-sm font-semibold transition-transform duration-200 hover:scale-110 ${pillSurface}`}
                >
                  <span className='relative flex h-2.5 w-2.5'>
                    <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75' />
                    <span className='relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500' />
                  </span>
                  <span>Available for Work</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT STAGE: Fast Staggered Side-Cascade Content */}
        <div className='right-side flex-1 text-center lg:text-left'>
          {/* 1. Welcome pill with sheen sweep */}
          <div className='hero-enter-right' style={{ animationDelay: '0.05s' }}>
            <div
              className={`hero-sheen inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full border text-sm font-semibold ${
                isDark
                  ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                  : 'bg-blue-100 border-blue-300 text-blue-700'
              }`}
            >
              <i className='fas fa-terminal text-xs' />
              <span>{hero.welcome}</span>
            </div>
          </div>

          {/* 2. Name + self-drawing glowing underline */}
          <div className='hero-enter-right' style={{ animationDelay: '0.1s' }}>
            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-2 tracking-tight'>
              <span className={isDark ? 'hero-name-gradient-dark' : 'hero-name-gradient-light'}>
                {hero.name}
              </span>
            </h1>
            <div className='hero-accent-line mx-auto lg:mx-0 mb-4 h-1 w-32 sm:w-44 rounded-full' />
          </div>

          {/* 3. Role with accent badge */}
          <p
            className={`hero-enter-right text-base sm:text-xl font-bold mb-4 sm:mb-5 tracking-widest uppercase ${
              isDark ? 'text-cyan-400' : 'text-blue-600'
            }`}
            style={{ animationDelay: '0.15s' }}
          >
            <span className='opacity-70 mr-2'>&lt;/&gt;</span>
            {hero.role}
          </p>

          {/* 4. Headline */}
          <h2
            className={`hero-enter-right text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-5 leading-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
            style={{ animationDelay: '0.2s' }}
          >
            {hero.headline}
          </h2>

          {/* 5. Description */}
          <p
            className={`hero-enter-right text-base sm:text-lg mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-slate-700'
            }`}
            style={{ animationDelay: '0.25s' }}
          >
            {hero.description}
          </p>

          {/* 6. CTA Buttons */}
          <div className='hero-enter-right' style={{ animationDelay: '0.3s' }}>
            <div className='flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4'>
              <a
                href='#projects'
                style={{ background: 'linear-gradient(90deg, #2563eb, #0891b2)' }}
                className='hero-sheen group relative text-white font-semibold py-3.5 sm:py-4 px-8 sm:px-10 rounded-xl flex items-center justify-center gap-2.5 shadow-lg shadow-blue-600/30 hover:shadow-cyan-500/40 hover:scale-105 overflow-hidden w-full sm:w-auto'
              >
                <span className='relative z-10'>View My Work</span>
                <span className='relative z-10 transition-transform duration-200 group-hover:translate-y-0.5'>↓</span>
              </a>

              <a
                href={hero.cvUrl}
                target='_blank'
                rel='noopener noreferrer'
                download='Youssef_Ragheb_FullStack_CV.pdf'
                className={`inline-flex items-center justify-center gap-2.5 font-semibold py-3.5 sm:py-4 px-8 sm:px-10 rounded-xl border hover:scale-105 w-full sm:w-auto ${
                  isDark
                    ? 'border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-cyan-400/50'
                    : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50 hover:border-blue-400'
                }`}
              >
                <i className='fas fa-download text-blue-400' />
                <span>Download My CV</span>
              </a>
            </div>
          </div>

          {/* 7. Quick Engineering Highlights Strip sliding in from the right */}
          <div
            className='hero-enter-right mt-7 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3'
            style={{ animationDelay: '0.35s' }}
          >
            {HERO_HIGHLIGHTS.map((item) => (
              <span
                key={item.text}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs sm:text-sm font-medium ${
                  isDark
                    ? 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-blue-500/40'
                    : 'border-slate-200 bg-slate-100/90 text-slate-700 hover:border-blue-300'
                }`}
              >
                <i className={`${item.icon} text-blue-400`} />
                {item.text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Scroll-Down Mouse Cue */}
      <a
        href='#about'
        aria-label='Scroll to About section'
        className={`animate-fadeInDown hidden sm:flex flex-col items-center gap-1.5 absolute bottom-5 left-1/2 -translate-x-1/2 text-xs font-medium tracking-wider uppercase ${
          isDark ? 'text-slate-400 hover:text-cyan-400' : 'text-slate-500 hover:text-blue-600'
        }`}
        style={{ animationDelay: '0.45s' }}
      >
        <span
          className={`flex h-8 w-5 items-start justify-center rounded-full border-2 p-1 ${
            isDark ? 'border-slate-600' : 'border-slate-400'
          }`}
        >
          <span className='scroll-wheel-dot h-1.5 w-1 rounded-full bg-blue-500' />
        </span>
      </a>
    </div>
  )
}

export default Hero
