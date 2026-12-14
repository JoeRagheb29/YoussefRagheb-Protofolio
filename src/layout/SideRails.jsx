import { useEffect, useState } from 'react'
import { useTheme } from '../context/useTheme'
import { usePortfolioContent } from '../context/usePortfolioContent'

const SECTION_DOTS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

function SideRails() {
  const { isDark } = useTheme()
  const { content } = usePortfolioContent()
  const [activeSection, setActiveSection] = useState('hero')
  const [showTopBtn, setShowTopBtn] = useState(false)

  const links = content.contact?.links ?? []
  const cvUrl = content.hero?.cvUrl

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    )

    SECTION_DOTS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 360)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const dockSurface = isDark
    ? 'bg-slate-900/80 border-slate-700/80 text-slate-300 shadow-2xl shadow-blue-950/50'
    : 'bg-white/85 border-slate-200 text-slate-600 shadow-xl shadow-slate-300/50'

  const tooltipSurface = isDark
    ? 'bg-slate-900 border-blue-500/40 text-cyan-300 shadow-lg'
    : 'bg-slate-900 border-slate-700 text-white shadow-lg'

  return (
    <>
      {/* LEFT EDGE RAIL: Socials & Quick CV emerging from the left side on open */}
      <aside
        aria-label='Quick social links'
        className='hidden lg:flex fixed left-3 xl:left-5 top-1/2 -translate-y-1/2 z-30'
      >
        <div className='rail-enter-left flex flex-col items-center gap-3'>
          <div className={`flex flex-col items-center gap-1.5 rounded-2xl border p-1.5 backdrop-blur-md ${dockSurface}`}>
            {links.map((link) => {
              const isExternal = !link.url.startsWith('mailto:')
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={link.label}
                  className={`group relative flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 hover:scale-110 ${
                    isDark
                      ? 'hover:bg-blue-500/20 hover:text-cyan-400'
                      : 'hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  <i className={`${link.icon} text-base`} />
                  <span
                    className={`pointer-events-none absolute left-12 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 ${tooltipSurface}`}
                  >
                    {link.label}
                  </span>
                </a>
              )
            })}

            {cvUrl && (
              <>
                <div className={`my-0.5 h-px w-5 ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`} />
                <a
                  href={cvUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  download='Youssef_Ragheb_FullStack_CV.pdf'
                  aria-label='Download CV'
                  className={`group relative flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 hover:scale-110 ${
                    isDark
                      ? 'text-blue-400 hover:bg-blue-500/20 hover:text-cyan-300'
                      : 'text-blue-600 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  <i className='fas fa-file-arrow-down text-base' />
                  <span
                    className={`pointer-events-none absolute left-12 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 ${tooltipSurface}`}
                  >
                    Download CV
                  </span>
                </a>
              </>
            )}
          </div>

          {/* Glowing vertical stem */}
          <div className='flex flex-col items-center'>
            <div
              className='h-12 w-0.5 rounded-full'
              style={{ background: 'linear-gradient(180deg, #3b82f6, rgba(6,182,212,0.1))' }}
            />
            <span className='h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]' />
          </div>
        </div>
      </aside>

      {/* RIGHT EDGE RAIL: Live Section Navigator & Back-to-Top emerging from the right side on open */}
      <aside
        aria-label='Section navigation'
        className='hidden lg:flex fixed right-3 xl:right-5 top-1/2 -translate-y-1/2 z-30'
      >
        <div className='rail-enter-right flex flex-col items-center gap-3'>
          <div className={`flex flex-col items-center gap-2.5 rounded-2xl border px-2 py-3 backdrop-blur-md ${dockSurface}`}>
            {SECTION_DOTS.map((sec) => {
              const isActive = activeSection === sec.id
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  aria-label={`Jump to ${sec.label}`}
                  className='group relative flex items-center justify-center p-1'
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? 'h-6 w-2 bg-cyan-400 shadow-[0_0_10px_#22d3ee]'
                        : isDark
                          ? 'h-2 w-2 bg-slate-600 group-hover:bg-blue-400 group-hover:scale-125'
                          : 'h-2 w-2 bg-slate-300 group-hover:bg-blue-600 group-hover:scale-125'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute right-9 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 ${tooltipSurface}`}
                  >
                    {sec.label}
                  </span>
                </a>
              )
            })}
          </div>

          {/* Smooth Back-to-Top Rocket / Arrow button */}
          <a
            href='#hero'
            aria-label='Scroll back to top'
            className={`group relative flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ${dockSurface} ${
              showTopBtn
                ? 'opacity-100 translate-y-0 scale-100 hover:scale-110 hover:border-cyan-400'
                : 'pointer-events-none opacity-0 translate-y-3 scale-75'
            }`}
          >
            <i className={`fas fa-arrow-up text-xs ${isDark ? 'text-cyan-400' : 'text-blue-600'}`} />
            <span
              className={`pointer-events-none absolute right-11 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 ${tooltipSurface}`}
            >
              Back to top
            </span>
          </a>
        </div>
      </aside>
    </>
  )
}

export default SideRails
