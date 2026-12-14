import { useEffect, useState } from 'react'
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
  const [scrollProgress, setScrollProgress] = useState(0)
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0)
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return (
    <header
      className={`${
        isDark
          ? 'bg-slate-950/90 text-white border-slate-800'
          : 'bg-white/90 text-slate-900 border-slate-200'
      } relative py-4 px-6 border-b sticky top-0 z-40 backdrop-blur-md transition-colors duration-300`}
    >
      <nav className='max-w-7xl mx-auto flex items-center'>
        <a
          href='#hero'
          onClick={() => setIsHere('Home')}
          className={`animate-slideInLeft logo text-2xl font-extrabold tracking-tight ${
            isDark ? 'text-blue-400 hover:text-cyan-400' : 'text-blue-600 hover:text-blue-800'
          } transition-colors duration-300 cursor-pointer transform hover:scale-110`}
        >
          YR<span className='text-cyan-400'>.</span>
        </a>

        {/* Desktop nav */}
        <ul className='hidden md:flex flex-1 justify-center gap-8 items-center ml-12'>
          {NAV_ITEMS.map((item, idx) => (
            <li
              key={item.label}
              className={`animate-fadeInDown nav-item cursor-pointer transition-all duration-300 relative group ${
                isHere === item.label
                  ? isDark
                    ? 'text-blue-400 font-semibold'
                    : 'text-blue-600 font-semibold'
                  : isDark
                    ? 'text-white hover:text-blue-400'
                    : 'text-slate-700 hover:text-blue-600'
              }`}
              onClick={() => setIsHere(item.label)}
              style={{ animationDelay: `${0.08 + idx * 0.05}s` }}
            >
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        {/* Theme toggle and Hamburger */}
        <div className='animate-slideInRight flex items-center gap-4 ml-auto'>
          <button
            onClick={toggleTheme}
            className={`transition-all duration-300 text-xl hover:scale-125 ${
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
            className={`md:hidden transition-colors hover:scale-125 ${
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

      {/* Glowing scroll-progress laser line along the bottom of the Navbar */}
      <div aria-hidden='true' className='pointer-events-none absolute bottom-0 left-0 h-0.5 w-full overflow-hidden'>
        <div
          className='h-full transition-[width] duration-150 ease-out'
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #3b82f6, #06b6d4)',
            boxShadow: '0 0 10px rgba(6, 182, 212, 0.7)',
          }}
        />
      </div>

      {/* Mobile sliding menu */}
      <div
        className={`md:hidden fixed top-0 right-0 h-screen w-64 transform transition-transform duration-300 z-50 ${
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
              className={`cursor-pointer transition-colors hover:scale-125 ${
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
                className={`nav-item cursor-pointer transition-all duration-300 px-3 py-2 rounded-lg ${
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
