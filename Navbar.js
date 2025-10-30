import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="fixed w-full top-0 left-0 z-40 bg-black/70 backdrop-blur">
      <div className="container flex items-center justify-between py-4">
        <Link href="/"><a className="font-serif text-gold text-2xl">OFFISTABLE</a></Link>
        <nav className="space-x-4 hidden md:flex items-center">
          <Link href="/"><a>Home</a></Link>
          <Link href="/workspaces"><a>Workspaces</a></Link>
          <Link href="/amenities"><a>Amenities</a></Link>
          <Link href="/pricing"><a>Pricing</a></Link>
          <Link href="/gallery"><a>Gallery</a></Link>
          <Link href="/contact"><a>Contact</a></Link>
        </nav>
      </div>
    </header>
  )
}
