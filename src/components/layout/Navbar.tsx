import { useState } from 'react'

interface NavSubItem {
  label: string
  caption: string
}

interface NavItem {
  label: string
  badge?: string
  subItems?: NavSubItem[]
}

const navItems: NavItem[] = [
  {
    label: 'Shop',
    subItems: [
      { label: 'Eyeglasses', caption: 'Classic and contemporary optical frames' },
      { label: 'Sunglasses', caption: 'UV protected statement styles' },
      { label: 'Computer Glasses', caption: 'Blue light comfort for long screen hours' },
      { label: 'Contact Lenses', caption: 'Daily and monthly lens collections' },
    ],
  },
  {
    label: 'Brands',
    subItems: [
      { label: 'Ray-Ban', caption: 'Timeless premium silhouettes' },
      { label: 'Maui Jim', caption: 'Polarized clarity and comfort' },
      { label: 'Vogue', caption: 'Refined fashion-forward eyewear' },
      { label: 'Sahani Signature', caption: 'In-house curated designs' },
    ],
  },
  {
    label: 'Sale',
    badge: 'Ends Soon',
    subItems: [
      { label: 'Limited Offers', caption: 'Exclusive festival pricing' },
      { label: 'Buy 1 Get 1', caption: 'Selected frame collections' },
      { label: 'Lens Upgrades', caption: 'Premium coating bundles' },
    ],
  },
  {
    label: "Collector's Edition",
    subItems: [
      { label: 'Artisan Metal', caption: 'Hand-finished lightweight alloys' },
      { label: 'Heritage Acetate', caption: 'Rich textures and warm tones' },
      { label: 'Seasonal Capsule', caption: 'Small-batch premium releases' },
    ],
  },
  { label: 'Our Story' },
  { label: 'Our Boutiques' },
]

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
)

const UserIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c1.8-3.3 4.2-5 7-5s5.2 1.7 7 5" />
  </svg>
)

const CartIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M3 5h2l2.2 10.4h10.9l1.6-7.2H8.1" />
    <circle cx="10" cy="19" r="1.5" />
    <circle cx="17" cy="19" r="1.5" />
  </svg>
)

const ChevronIcon = () => (
  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
    <path d="M5.8 7.3a1 1 0 0 1 1.4 0L10 10l2.8-2.7a1 1 0 1 1 1.4 1.4l-3.5 3.4a1 1 0 0 1-1.4 0L5.8 8.7a1 1 0 0 1 0-1.4Z" />
  </svg>
)

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-brand-border bg-brand-background/95 backdrop-blur-md">
      <div className="mx-auto hidden w-full max-w-7xl items-center justify-between px-6 py-4 md:flex lg:px-10">
        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center text-brand-text transition-all duration-200 ease-out hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
          aria-label="Search"
        >
          <SearchIcon />
        </button>

        <a
          href="#"
          className="text-center font-display text-[1.75rem] tracking-[0.04em] text-brand-text transition-all duration-200 ease-out hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
        >
          <span className="block leading-none">Sahani</span>
          <span className="mt-1 block font-mono text-[0.68rem] uppercase tracking-[0.34em] text-brand-mutedText">
            Opticals
          </span>
        </a>

        <div className="flex items-center gap-5 text-brand-text">
          <button
            type="button"
            className="inline-flex min-h-[44px] items-center gap-2 px-2 text-sm tracking-[0.05em] transition-all duration-200 ease-out hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
          >
            <span className="text-base">INR</span>
            <ChevronIcon />
          </button>
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center transition-all duration-200 ease-out hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
            aria-label="Account"
          >
            <UserIcon />
          </button>
          <button
            type="button"
            className="relative inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center transition-all duration-200 ease-out hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
            aria-label="Cart"
          >
            <CartIcon />
            <span className="absolute right-[2px] top-[3px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-text text-xs text-white">
              1
            </span>
          </button>
        </div>
      </div>

      <nav aria-label="Primary navigation" className="hidden border-t border-brand-border md:block">
        <ul className="mx-auto flex w-full max-w-7xl items-center justify-center gap-2 px-5 py-2.5 lg:gap-4 lg:px-10">
          {navItems.map((item) => (
            <li key={item.label} className="group relative">
              <a
                href="#"
                className="inline-flex min-h-[40px] items-center gap-1.5 px-3 py-1.5 text-[0.95rem] font-medium uppercase tracking-[0.05em] text-brand-text transition-all duration-200 ease-out hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
              >
                {item.label}
                {item.subItems ? <ChevronIcon /> : null}
                {item.badge ? (
                  <span className="ml-1 rounded-md bg-[#ef2f2f] px-2 py-1 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-white">
                    {item.badge}
                  </span>
                ) : null}
              </a>

              {item.subItems ? (
                <div className="pointer-events-none invisible absolute left-1/2 top-full z-30 w-[25rem] -translate-x-1/2 translate-y-2 rounded-xl border border-brand-border/90 bg-brand-background/95 p-3 opacity-0 shadow-large backdrop-blur-md transition-all duration-200 ease-out group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <div className="mb-2 h-[2px] w-full rounded-full bg-gradient-to-r from-brand-accent/25 via-brand-accent to-brand-accent/25" />
                  <ul className="space-y-1">
                    {item.subItems.map((subItem, index) => (
                      <li
                        key={subItem.label}
                        style={{ transitionDelay: `${index * 35}ms` }}
                        className="translate-y-1 opacity-0 transition-all duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                      >
                        <a
                          href="#"
                          className="block rounded-lg border border-transparent px-4 py-3 transition-all duration-200 ease-out hover:border-brand-border hover:bg-brand-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
                        >
                          <span className="block font-display text-xl text-brand-text">
                            {subItem.label}
                          </span>
                          <span className="mt-1 block text-sm leading-relaxed text-brand-mutedText">
                            {subItem.caption}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-3 py-2 md:hidden">
        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center text-brand-text"
          aria-label="Search"
        >
          <SearchIcon />
        </button>

        <a href="#" className="max-w-[68vw] truncate font-display text-lg tracking-[0.03em] text-brand-text">
          Sahani Opticals
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center text-brand-text transition-all duration-200 ease-out hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className="sr-only">Toggle menu</span>
          <div className="flex w-5 flex-col gap-1.5" aria-hidden="true">
            <span
              className={`h-px w-5 bg-current transition-all duration-200 ease-out ${
                menuOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`h-px w-5 bg-current transition-all duration-200 ease-out ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`h-px w-5 bg-current transition-all duration-200 ease-out ${
                menuOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        className={`overflow-hidden border-t border-brand-border transition-all duration-300 ease-out md:hidden ${
          menuOpen ? 'max-h-[22rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="mx-auto w-full max-w-7xl space-y-1 px-4 py-3">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href="#"
                className="flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm font-medium uppercase tracking-[0.08em] text-brand-text transition-all duration-200 ease-out hover:bg-brand-muted hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2"
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="rounded-md bg-[#ef2f2f] px-2 py-1 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-white">
                    {item.badge}
                  </span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
