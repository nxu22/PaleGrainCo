import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import Lightbox from '../components/Lightbox'
import OfferPopup from '../components/OfferPopup'

const FEATURED = [
  { file: 'IMG_5755.jpg',  position: 'object-right'  },
  { file: 'DSC01088.jpg',  position: 'object-center' },
  { file: 'DSC01029.jpg',  position: 'object-center' },
  { file: 'DSC01123.jpg',  position: 'object-center' },
  { file: 'DSC00902.jpg',  position: 'object-center' },
  { file: 'DSC01137.jpg',  position: 'object-center' },
]

function FadeInSection({ children }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.8s ease, transform 0.8s ease' }}
    >
      {children}
    </div>
  )
}

function Photo({ file, position, aspect, photos, onClick }) {
  const idx = photos.findIndex(p => p.file === file)
  return (
    <button
      className="w-full block group cursor-pointer focus:outline-none bg-[#f7f4ef] p-4"
      onClick={() => onClick(idx)}
    >
      <div className={`${aspect} overflow-hidden`}>
        <img
          src={`/photos/${file}`}
          alt=""
          className={`w-full h-full object-cover ${position} transition-all duration-700 group-hover:scale-[1.03] group-hover:brightness-95`}
        />
      </div>
    </button>
  )
}

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <main className="bg-[#f7f4ef]">
      {/* About — top section */}
      <section className="px-6 md:px-16 pt-36 pb-24">
        <div className="max-w-2xl fade-in mx-auto text-center">
          <p
            className="text-[2.4rem] md:text-[3rem] font-light leading-[1.15] text-[#3a3530] mb-8"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Photographs made<br />
            <em>in quiet light.</em>
          </p>
          <p className="text-sm leading-relaxed text-[#9a9187] font-light max-w-lg mb-6">
            Pale Grain is about a particular quality of light — warm, soft, a little faded.
            I find it on open roads and quiet lakeshores.
          </p>
          <p className="text-[11px] tracking-[0.25em] uppercase text-[#c4bdb3] font-light mb-10">
            Nan — Winnipeg, Canada
          </p>
          <Link
            to="/about"
            className="inline-block text-[10px] tracking-[0.3em] uppercase text-[#9a9187] border-b border-[#d4cdc3] pb-0.5 hover:text-[#3a3530] hover:border-[#9a9187] transition-all duration-300"
          >
            Read More
          </Link>
        </div>
      </section>

      {/* Featured photos */}
      <section className="px-6 md:px-16 pb-20 space-y-6 border-t border-[#e8e2d9] pt-10">
        <FadeInSection>
          <div className="grid grid-cols-2 gap-6">
            <Photo file={FEATURED[0].file} position={FEATURED[0].position} aspect="aspect-[3/2]" photos={FEATURED} onClick={setActiveIndex} />
            <Photo file={FEATURED[1].file} position={FEATURED[1].position} aspect="aspect-[3/2]" photos={FEATURED} onClick={setActiveIndex} />
          </div>
        </FadeInSection>

        <FadeInSection>
          <Photo file={FEATURED[2].file} position={FEATURED[2].position} aspect="aspect-[16/7]" photos={FEATURED} onClick={setActiveIndex} />
        </FadeInSection>

        <FadeInSection>
          <div className="grid grid-cols-3 gap-6">
            {FEATURED.slice(3).map(({ file, position }) => (
              <Photo key={file} file={file} position={position} aspect="aspect-[4/3]" photos={FEATURED} onClick={setActiveIndex} />
            ))}
          </div>
        </FadeInSection>

        <FadeInSection>
          <div className="text-center pt-8">
            <Link
              to="/gallery"
              className="inline-block text-[10px] tracking-[0.3em] uppercase text-[#9a9187] border-b border-[#d4cdc3] pb-0.5 hover:text-[#3a3530] hover:border-[#9a9187] transition-all duration-300"
            >
              View Full Gallery
            </Link>
          </div>
        </FadeInSection>
      </section>

      <OfferPopup />

      {activeIndex !== null && (
        <Lightbox
          photos={FEATURED}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onPrev={() => setActiveIndex(i => (i - 1 + FEATURED.length) % FEATURED.length)}
          onNext={() => setActiveIndex(i => (i + 1) % FEATURED.length)}
        />
      )}
    </main>
  )
}
