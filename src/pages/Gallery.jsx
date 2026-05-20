import { useState } from 'react'
import PageWrapper from '../components/PageWrapper'
import Footer from '../components/Footer'
import Lightbox from '../components/Lightbox'

// ─── Your photos ─────────────────────────────────────────────────────────────
// Files live in /public/photos/ — add captions as you like.
// Display aspect ratios are chosen for masonry variety; images are object-cover cropped.
const PHOTOS = [
  { id:  1, file: 'IMG_5755.jpg', caption: '',  aspect: 'aspect-[3/2]', position: 'object-right' },
  { id:  2, file: 'DSC00902.jpg', caption: '',  aspect: 'aspect-[3/2]'  },
  { id:  3, file: 'DSC00931.jpg', caption: '',  aspect: 'aspect-[4/3]'  },
  { id:  4, file: 'DSC01022.jpg', caption: '',  aspect: 'aspect-[16/10]' },
  { id:  5, file: 'DSC01029.jpg', caption: '',  aspect: 'aspect-[3/2]'  },
  { id:  6, file: 'DSC01038.jpg', caption: '',  aspect: 'aspect-[16/10]' },
  { id:  7, file: 'DSC01057.jpg', caption: '',  aspect: 'aspect-[4/3]'  },
  { id:  8, file: 'DSC01088.jpg', caption: '',  aspect: 'aspect-[3/2]'  },
  { id:  9, file: 'DSC01089.jpg', caption: '',  aspect: 'aspect-[16/10]' },
  { id: 10, file: 'DSC01123.jpg', caption: '',  aspect: 'aspect-[4/3]'  },
  { id: 11, file: 'DSC01137.jpg', caption: '',  aspect: 'aspect-[3/2]'  },
]
// ─────────────────────────────────────────────────────────────────────────────


function PhotoSlot({ photo, index, onClick }) {
  return (
    <button
      className="w-full block group cursor-pointer focus:outline-none bg-[#f7f4ef] p-4"
      style={{ opacity: 0, animation: `fadeIn 0.7s ease ${index * 0.05}s forwards` }}
      onClick={() => onClick(photo)}
    >
      <div className={`${photo.aspect} w-full overflow-hidden`}>
        <img
          src={`/photos/${photo.file}`}
          alt={photo.caption || ''}
          loading="lazy"
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.03] group-hover:brightness-95 ${photo.position ?? 'object-center'}`}
        />
      </div>
    </button>
  )
}

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  const open  = (photo) => setActiveIndex(PHOTOS.findIndex(p => p.id === photo.id))
  const close = () => setActiveIndex(null)
  const prev  = () => setActiveIndex(i => (i - 1 + PHOTOS.length) % PHOTOS.length)
  const next  = () => setActiveIndex(i => (i + 1) % PHOTOS.length)

  return (
    <PageWrapper>
      <main className="min-h-screen bg-[#f7f4ef] pt-24 pb-4 px-6 md:px-16">
        <h2 className="fade-in text-[11px] tracking-[0.3em] uppercase text-[#9a9187] font-light mb-10">
          Gallery
        </h2>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {PHOTOS.map((photo, i) => (
            <div key={photo.id} className="break-inside-avoid">
              <PhotoSlot photo={photo} index={i} onClick={open} />
            </div>
          ))}
        </div>
      </main>

      <Footer />

      {activeIndex !== null && (
        <Lightbox
          photos={PHOTOS}
          activeIndex={activeIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </PageWrapper>
  )
}
