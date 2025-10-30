export default function Footer(){
  return (
    <footer className="border-t border-white/5 bg-black py-8">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-28 h-10 bg-gradient-to-r from-gold to-gold-dark rounded-md"></div>
          <div>
            <div className="font-semibold">Offistable</div>
            <div className="text-sm text-white/70">Luxury Coworking</div>
          </div>
        </div>
        <div className="text-sm text-white/60">© {new Date().getFullYear()} Offistable — All rights reserved</div>
      </div>
    </footer>
  )
}
