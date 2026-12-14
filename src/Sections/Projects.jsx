import { useState, useEffect } from 'react'
import { useTheme } from '../context/useTheme'
import { usePortfolioContent } from '../context/usePortfolioContent'

function Projects() {
  const { isDark } = useTheme()
  const { content } = usePortfolioContent()
  const projects = content.projects
  const [animatedIndices, setAnimatedIndices] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const newlyVisible = []
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          newlyVisible.push(parseInt(entry.target.dataset.index, 10))
          observer.unobserve(entry.target)
        }
      })
      if (newlyVisible.length > 0) {
        setAnimatedIndices((prev) => [...new Set([...prev, ...newlyVisible])])
      }
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.project-card');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [projects.length]);

  return (
    <div id='projects' className={`${isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'} py-12 sm:py-20 px-4 sm:px-8 transition-colors duration-300`}>
      <div className='max-w-7xl mx-auto'>
        <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-2 sm:mb-4 animate-fadeInDown ${isDark ? 'text-white' : 'text-slate-900'}`}>Projects</h2>
        <p className={`text-center text-sm sm:text-base mb-12 sm:mb-16 animate-fadeInDown ${isDark ? 'text-gray-400' : 'text-slate-600'}`} style={{animationDelay: '0.08s'}}>A selection of things I've built.</p>
        
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8'>
          {projects.map((project, index) => (
            <div 
            key={`${project.title}-${index}`}
              data-index={index}
              className={`project-card border rounded-lg overflow-hidden group flex flex-col hover-lift ${
                isDark ? 'border-slate-700 hover:border-blue-500' : 'border-slate-200 hover:border-blue-600'
              } ${
                animatedIndices.includes(index)
                  ? 'animate-bounceIn'
                  : 'opacity-0'
              }`}
              style={{animationDelay: `${index * 0.06}s`}}
            >
              <div className='bg-linear-to-br from-blue-600 to-blue-900 h-32 sm:h-40 lg:h-48 group-hover:from-blue-700 group-hover:to-blue-950 transition-colors overflow-hidden relative flex items-center justify-center'>
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    loading='lazy'
                    decoding='async'
                    className='object-cover h-full w-full group-hover:scale-110 transition-transform duration-300' 
                  />
                ) : (
                  <span className='px-4 text-center text-lg sm:text-xl font-bold text-white/90 tracking-tight'>
                    {project.title}
                  </span>
                )}
              </div>
              
              <div className={`p-4 sm:p-5 lg:p-6 flex flex-col grow ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
                <h3 className={`text-base sm:text-lg lg:text-xl font-bold mb-2 sm:mb-3 transition-colors ${isDark ? 'group-hover:text-blue-400' : 'group-hover:text-blue-600'}`}>{project.title}</h3>
                <p className={`text-xs sm:text-sm mb-3 sm:mb-4 grow transition-colors ${isDark ? 'text-gray-400 group-hover:text-gray-300' : 'text-slate-600 group-hover:text-slate-700'}`}>{project.description}</p>
                
                <div className='flex flex-wrap gap-2 mb-3 sm:mb-4'>
                  {(project.tags ?? []).map((tag, i) => (
                    <span 
                      key={i} 
                      className='bg-slate-800 text-blue-400 text-xs px-2 sm:px-3 py-1 rounded-full hover:bg-blue-600 hover:text-white transition-all group-hover:scale-105'
                      style={{animationDelay: `${i * 0.05}s`}}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.href && <a
                  href={project.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-blue-500 hover:text-blue-400 font-semibold flex items-center gap-2 text-sm sm:text-base group/link'
                >
                  View Project <span className='group-hover/link:translate-x-1 transition-transform'>→</span>
                </a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects
