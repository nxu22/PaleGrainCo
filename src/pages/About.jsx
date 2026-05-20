import PageWrapper from '../components/PageWrapper'
import Footer from '../components/Footer'

export default function About() {
  return (
    <PageWrapper>
      <main className="min-h-screen bg-[#f7f4ef] pt-28 pb-4 px-6 md:px-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="fade-in text-[11px] tracking-[0.3em] uppercase text-[#9a9187] font-light mb-14">
            About
          </h2>

          <div className="fade-in-d1 space-y-8">
            <p
              className="text-[2.6rem] md:text-[3rem] font-light leading-[1.15] text-[#3a3530]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Photographs made<br />
              <em>in quiet light.</em>
            </p>

            <p className="text-[11px] tracking-[0.25em] uppercase text-[#c4bdb3] font-light">
              Nan — Winnipeg, Canada
            </p>

            <div className="space-y-5 pt-2">
              <p className="text-sm leading-relaxed text-[#9a9187] font-light">
                Pale Grain is about a particular quality of light — warm, soft, a little faded.
                I find it on open roads and quiet lakeshores, in the ordinary places most people
                pass through without a second look. That's what draws me to photograph them.
              </p>
              <p className="text-sm leading-relaxed text-[#9a9187] font-light">
                And it's the same quality I try to bring to portrait work. Whether it's you,
                someone you love, or a moment worth keeping — I want the photos to feel
                unhurried, real, and a little timeless.
              </p>
              <p className="text-sm leading-relaxed text-[#9a9187] font-light">
                Sessions are held outdoors at Assiniboine Park or Forest in Winnipeg,
                where the light tends to do most of the work.
              </p>
            </div>
          </div>
        </div>
      </main>

      <section className="px-6 md:px-16 pb-24 text-center">
        <div className="max-w-2xl mx-auto fade-in-d3">
          <div className="pt-14">
            <div className="border border-[#3a3530] px-10 py-10 max-w-xs mx-auto">
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#9a9187] font-light mb-10">Sessions</p>

              <div className="space-y-6">
                {[
                  { name: 'Mini',     price: '$150', detail: '45 min  ·  15 photos' },
                  { name: 'Portrait', price: '$275', detail: '1.5 hrs  ·  30 photos' },
                  { name: 'Extended', price: '$425', detail: '3 hrs  ·  50 photos'  },
                ].map(({ name, price, detail }) => (
                  <div key={name} className="flex flex-col items-center gap-1">
                    <span
                      className="text-xl font-light text-[#3a3530]"
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                    >
                      {name} — {price}
                    </span>
                    <span className="text-[11px] tracking-[0.15em] text-[#c4bdb3] font-light">{detail}</span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] tracking-[0.2em] text-[#9a9187] font-light mt-10">
                First session — <span className="text-[#3a3530]">$50 off</span>
              </p>
              <p className="text-[11px] tracking-[0.15em] text-[#c4bdb3] font-light mt-2">
                Assiniboine Park or Forest, Winnipeg · Outdoors · Natural light
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PageWrapper>
  )
}
