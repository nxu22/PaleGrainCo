import PageWrapper from '../components/PageWrapper'
import Footer from '../components/Footer'

const EMAIL     = 'hello@palegrain.com'
const INSTAGRAM = 'https://instagram.com/yourhandle'
const VSCO      = 'https://vsco.co/yourhandle'

export default function Contact() {
  return (
    <PageWrapper>
      <main className="min-h-[calc(100vh-6rem)] bg-[#f7f4ef] flex items-center justify-center px-6 pt-24 pb-20">
        <div className="text-center max-w-xl">
          <h2 className="fade-in text-[11px] tracking-[0.3em] uppercase text-[#9a9187] font-light mb-14">
            Contact
          </h2>

          <p
            className="fade-in-d1 font-light text-[#3a3530] mb-10 leading-snug"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            }}
          >
            Let's make something<br />
            <em>worth holding onto.</em>
          </p>

          <p className="fade-in-d1 text-sm text-[#9a9187] font-light mb-10 leading-relaxed max-w-sm mx-auto">
            For bookings, editorial enquiries, or to simply say hello — reach out directly.
            Response time is usually within 48 hours.
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="fade-in-d2 inline-block text-[11px] tracking-[0.3em] uppercase text-[#3a3530] border-b border-[#c4bdb3] pb-0.5 hover:border-[#3a3530] transition-colors duration-300"
          >
            {EMAIL}
          </a>

          <div className="fade-in-d3 mt-12 flex justify-center gap-10 text-[10px] tracking-[0.28em] uppercase text-[#c4bdb3]">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-[#9a9187] transition-colors duration-300">Instagram</a>
            <a href={VSCO}      target="_blank" rel="noopener noreferrer" className="hover:text-[#9a9187] transition-colors duration-300">VSCO</a>
          </div>
        </div>
      </main>
      <Footer />
    </PageWrapper>
  )
}
