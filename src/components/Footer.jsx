export default function Footer() {
  return (
    <footer className="border-t border-[#e8e2d9] py-10 px-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-4">
      <span
        className="text-sm tracking-widest text-[#c4bdb3]"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        Pale Grain
      </span>
      <span className="text-[10px] tracking-[0.2em] uppercase text-[#c4bdb3]">
        © {new Date().getFullYear()} — All rights reserved
      </span>
    </footer>
  )
}
