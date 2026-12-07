
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-black/10">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="MHK Jewellery home"
          >
            {/* Temporary logo placeholder */}
            <div className="flex h-10 w-10 items-center justify-center border border-black/20 text-sm font-semibold tracking-widest">
              M
            </div>

            <span className="text-xl font-semibold tracking-[0.25em]">
              MHK
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 text-sm tracking-wide md:flex">
          <Link
            href="/"
            className="transition-opacity hover:opacity-60"
          >
            Home
          </Link>

          <Link
            href="/collections"
            className="transition-opacity hover:opacity-60"
          >
            Collections
          </Link>

          <Link
            href="/products"
            className="transition-opacity hover:opacity-60"
          >
            Jewellery
          </Link>

          <Link
            href="/#story"
            className="transition-opacity hover:opacity-60"
          >
            Our Story
          </Link>

          <Link
            href="/#contact"
            className="transition-opacity hover:opacity-60"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          aria-label="Open menu"
          className="md:hidden"
        >
          <span className="block h-px w-6 bg-black" />
          <span className="mt-1.5 block h-px w-6 bg-black" />
          <span className="mt-1.5 block h-px w-6 bg-black" />
        </button>
      </div>
    </header>
  );
}
