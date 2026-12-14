import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../context/useTheme'
import '../index.css'
import '@fortawesome/fontawesome-free/css/all.css'

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isOpenMenu, setIsOpenMenu] = useState(false)
  const [isHere, setIsHere] = useState('Home')
  const progressBarRef = useRef(null)
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    let rafId = 0

    const updateBar = () => {
      rafId = 0
      if (!progressBarRef.current) return
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateBar)
      }
    }

    updateBar()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <header
      className={`${
        isDark
          ? 'bg-slate-950/95 text-white border-slate-800'
          : 'bg-white/95 text-slate-900 border-slate-200'
      } relative py-4 px-6 border-b sticky top-0 z-40 backdrop-blur-sm transition-colors duration-200`}
    >
      <nav className='max-w-7xl mx-auto flex items-center'>
        <a
          href='#hero'
          onClick={() => setIsHere('Home')}
          className={`animate-slideInLeft logo text-2xl font-extrabold tracking-tight ${
            isDark ? 'text-blue-400 hover:text-cyan-400' : 'text-blue-600 hover:text-blue-800'
          } cursor-pointer transform hover:scale-110`}
        >
          YR<span className='text-cyan-400'>.</span>
        </a>

        {/* Desktop nav */}
        <ul className='hidden md:flex flex-1 justify-center gap-8 items-center ml-12'>
          {NAV_ITEMS.map((item, idx) => (
            <li
              key={item.label}
              className={`animate-fadeInDown nav-item cursor-pointer relative group ${
                isHere === item.label
                  ? isDark
                    ? 'text-blue-400 font-semibold'
                    : 'text-blue-600 font-semibold'
                  : isDark
                    ? 'text-white hover:text-blue-400'
                    : 'text-slate-700 hover:text-blue-600'
              }`}
              onClick={() => setIsHere(item.label)}
              style={{ animationDelay: `${0.02 + idx * 0.025}s` }}
            >
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        {/* Theme toggle and Hamburger */}
        <div className='animate-slideInRight flex items-center gap-4 ml-auto'>
          <button
            onClick={toggleTheme}
            className={`text-xl hover:scale-125 ${
              isDark
                ? 'text-yellow-400 hover:text-yellow-300'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            aria-label='Toggle theme'
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <i className='fas fa-sun' /> : <i className='fas fa-moon' />}
          </button>

          <button
            className={`md:hidden hover:scale-125 ${
              isDark ? 'text-white hover:text-blue-400' : 'text-slate-900 hover:text-blue-600'
            }`}
            onClick={() => setIsOpenMenu((p) => !p)}
            aria-label='Toggle menu'
          >
            {isOpenMenu ? (
              <i className='fas fa-times text-2xl animate-rotate' />
            ) : (
              <i className='fas fa-bars text-2xl' />
            )}
          </button>
        </div>
      </nav>

      {/* GPU-composited scroll-progress laser line (zero React re-renders, zero layout reflows) */}
      <div aria-hidden='true' className='pointer-events-none absolute bottom-0 left-0 h-0.5 w-full overflow-hidden'>
        <div
          ref={progressBarRef}
          className='h-full w-full origin-left'
          style={{
            transform: 'scaleX(0)',
            background: 'linear-gradient(90deg, #3b82f6, #06b6d4)',
          }}
        />
      </div>

      {/* Mobile sliding menu */}
      <div
        className={`md:hidden fixed top-0 right-0 h-screen w-64 transform transition-transform duration-200 z-50 ${
          isDark
            ? `bg-slate-900 shadow-lg shadow-blue-500/20 ${isOpenMenu ? 'translate-x-0' : 'translate-x-full'}`
            : `bg-slate-100 shadow-lg shadow-blue-300/20 ${isOpenMenu ? 'translate-x-0' : 'translate-x-full'}`
        }`}
      >
        <div className='py-6 px-6'>
          <div className='flex items-center justify-between mb-6'>
            <div className={`logo text-2xl font-extrabold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
              YR<span className='text-cyan-400'>.</span>
            </div>
            <button
              className={`cursor-pointer hover:scale-125 ${
                isDark ? 'text-white hover:text-blue-400' : 'text-slate-900 hover:text-blue-600'
              }`}
              onClick={() => setIsOpenMenu(false)}
              aria-label='Close menu'
            >
              <i className='fas fa-times text-2xl' />
            </button>
          </div>

          <ul className='flex flex-col gap-3'>
            {NAV_ITEMS.map((item) => (
              <li
                key={item.label}
                className={`nav-item cursor-pointer px-3 py-2 rounded-lg ${
                  isHere === item.label
                    ? isDark
                      ? 'bg-blue-500/20 text-blue-400 font-semibold'
                      : 'bg-blue-100 text-blue-600 font-semibold'
                    : isDark
                      ? 'text-white hover:bg-slate-800 hover:text-blue-400'
                      : 'text-slate-700 hover:bg-slate-200 hover:text-blue-600'
                }`}
                onClick={() => {
                  setIsHere(item.label)
                  setIsOpenMenu(false)
                }}
              >
                <a className='block w-full' href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}

export default Navbar
