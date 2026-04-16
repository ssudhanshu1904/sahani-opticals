const shopLinks = ['Eyeglasses', 'Sunglasses', 'Computer Glasses', 'Contact Lenses']
const companyLinks = ['About Us', 'Our Boutiques', 'Book Eye Test', 'Contact']
const policyLinks = ['Privacy Policy', 'Shipping', 'Returns', 'Terms']
const socialLinks = ['Instagram', 'Pinterest', 'YouTube']

const Footer = () => {
  return (
    <footer className="mx-4 mt-10 w-auto max-w-[92rem] rounded-t-2xl border border-brand-border bg-brand-muted/45 px-4 pb-8 pt-10 sm:mx-auto sm:w-full sm:px-6 sm:pt-12 md:px-10 md:pt-14">
      <div className="grid gap-8 border-b border-brand-border pb-10 sm:gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div>
          <p className="font-display text-[1.8rem] leading-none tracking-[0.02em] text-brand-text sm:text-[2.1rem]">
            Sahani
          </p>
          <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-brand-mutedText">
            Opticals
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-mutedText">
            Curated premium eyewear for clarity, comfort, and enduring style. Precision optics,
            handcrafted fit, and boutique service across every touchpoint.
          </p>
          <button
            type="button"
            className="mt-6 min-h-[44px] rounded-md bg-brand-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-200 ease-out hover:bg-brand-accentSecondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ring focus-visible:ring-offset-2 sm:px-6 sm:tracking-[0.14em]"
          >
            Book Eye Test
          </button>
        </div>

        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-brand-accent">
            Shop
          </p>
          <ul className="mt-4 space-y-2.5">
            {shopLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-sm text-brand-text transition-all duration-200 ease-out hover:text-brand-accent"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-brand-accent">
            Company
          </p>
          <ul className="mt-4 space-y-2.5">
            {companyLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-sm text-brand-text transition-all duration-200 ease-out hover:text-brand-accent"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-brand-accent">
            Contact
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-brand-mutedText">
            <li>MG Road, Hazratganj, Lucknow</li>
            <li>+91 98765 43210</li>
            <li>care@sahaniopticals.com</li>
            <li>Mon-Sat, 10:00 AM - 8:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-5 pt-6 md:flex-row md:items-center md:justify-between">
        <p className="text-xs tracking-[0.06em] text-brand-mutedText">
          Copyright 2026 Sahani Opticals. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-5">
          {policyLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-[0.68rem] uppercase tracking-[0.1em] text-brand-mutedText transition-all duration-200 ease-out hover:text-brand-accent sm:text-xs sm:tracking-[0.12em]"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-4">
          {socialLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-[0.68rem] uppercase tracking-[0.1em] text-brand-mutedText transition-all duration-200 ease-out hover:text-brand-accent sm:text-xs sm:tracking-[0.12em]"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
