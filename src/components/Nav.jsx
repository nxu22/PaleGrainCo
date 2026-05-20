import { NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#f7f4ef]/90 backdrop-blur-sm border-b border-[#e8e2d9]' : ''
      }`}
    >
      <nav className="flex items-center justify-between px-8 py-5 md:px-16">
        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          className="font-serif text-xl tracking-widest text-[#3a3530] hover:opacity-60 transition-opacity duration-300"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Pale Grain
        </NavLink>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-10 list-none m-0 p-0">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `text-[11px] tracking-[0.22em] uppercase font-light transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-45 hover:opacity-75'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 opacity-60 hover:opacity-100 transition-opacity"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-px bg-[#3a3530] transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-[6px]' : ''}`} />
          <span className={`block w-5 h-px bg-[#3a3530] transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-[#3a3530] transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-[6px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          open ? 'max-h-48' : 'max-h-0'
        } bg-[#f7f4ef]/95 backdrop-blur-sm border-b border-[#e8e2d9]`}
      >
        <ul className="flex flex-col px-8 pb-6 gap-5 list-none m-0 p-0 pt-2">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-[11px] tracking-[0.22em] uppercase font-light transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-45'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

const NAV_LINKS = [
  { to: '/gallery', label: 'Gallery' },
  { to: '/about',   label: 'About'   },
  { to: '/contact', label: 'Contact' },
]
