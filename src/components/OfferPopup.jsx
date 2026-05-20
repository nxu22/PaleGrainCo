import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const SESSION_KEY = 'pg_offer_seen'

export default function OfferPopup() {
  const [visible, setVisible] = useState(false)
  const [show, setShow]       = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return

    const onScroll = () => {
      if (window.scrollY > 180) {
        setVisible(true)
        window.removeEventListener('scroll', onScroll)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setShow(true), 50)
      return () => clearTimeout(t)
    }
  }, [visible])

  const dismiss = () => {
    setShow(false)
    setTimeout(() => setVisible(false), 400)
    sessionStorage.setItem(SESSION_KEY, '1')
  }

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      style={{
        backgroundColor: `rgba(247,244,239,${show ? '0.85' : '0'})`,
        backdropFilter: show ? 'blur(4px)' : 'none',
        transition: 'background-color 0.4s ease, backdrop-filter 0.4s ease',
      }}
      onClick={dismiss}
    >
      <div
        className="bg-[#f7f4ef] border border-[#e8e2d9] max-w-md w-full px-10 py-12 text-center"
        style={{
          opacity: show ? 1 : 0,
          transform: show ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.4s ease, transform 0.4s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Film-grain texture */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10 rounded" xmlns="http://www.w3.org/2000/svg">
          <filter id="pg">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#pg)" />
        </svg>

        <p className="text-[10px] tracking-[0.35em] uppercase text-[#c4bdb3] mb-6 font-light">
          A quiet offer
        </p>

        <p
          className="text-[1.9rem] font-light leading-snug text-[#3a3530] mb-6"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Want your own moment<br />
          <em>in nature, soft and still?</em>
        </p>

        <p className="text-sm text-[#9a9187] font-light leading-relaxed mb-8">
          If you've ever wanted photos of yourself or someone you love — unhurried, outdoors,
          with that warm and faded light — let's talk. Your first session comes with a{' '}
          <span className="text-[#3a3530]">$50 discount</span>, no strings.
        </p>

        <Link
          to="/contact"
          onClick={dismiss}
          className="inline-block text-[10px] tracking-[0.3em] uppercase text-[#3a3530] border-b border-[#c4bdb3] pb-0.5 hover:border-[#3a3530] transition-colors duration-300 mb-8"
        >
          Get in touch
        </Link>

        <div>
          <button
            onClick={dismiss}
            className="text-[9px] tracking-[0.25em] uppercase text-[#c4bdb3] hover:text-[#9a9187] transition-colors duration-300"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  )
}
