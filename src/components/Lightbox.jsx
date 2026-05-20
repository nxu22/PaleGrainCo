import { useEffect } from 'react'

export default function Lightbox({ photos, activeIndex, onClose, onPrev, onNext }) {
  const photo = photos[activeIndex]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape')     onClose()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft')  onPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNext, onPrev])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#f7f4ef]/96 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        className="absolute top-6 right-8 text-[11px] tracking-[0.25em] uppercase text-[#9a9187] hover:text-[#3a3530] transition-colors z-10"
        onClick={onClose}
      >
        Close
      </button>

      {photos.length > 1 && (
        <>
          <button
            className="absolute left-6 top-1/2 -translate-y-1/2 text-[11px] tracking-[0.25em] uppercase text-[#9a9187] hover:text-[#3a3530] transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); onPrev() }}
          >
            ←
          </button>
          <button
            className="absolute right-6 top-1/2 -translate-y-1/2 text-[11px] tracking-[0.25em] uppercase text-[#9a9187] hover:text-[#3a3530] transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); onNext() }}
          >
            →
          </button>
        </>
      )}

      <div
        className="flex flex-col items-center gap-4 px-16 max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={`/photos/${photo.file}`}
          alt={photo.caption || ''}
          className="max-h-[80vh] max-w-full object-contain"
        />
        {photo.caption && (
          <p
            className="text-sm tracking-widest text-[#9a9187] font-light"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {photo.caption}
          </p>
        )}
      </div>
    </div>
  )
}
