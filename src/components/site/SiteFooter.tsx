import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, Phone } from "lucide-react";

import { categories } from "@/data/menu";
import { directionsUrl, site } from "@/data/site";

import { Logo } from "./Logo";
import { navLinks } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link to="/" aria-label="HUGGIES home" className="inline-block rounded-xl">
              <Logo tone="light" />
            </Link>
            <p className="mt-6 max-w-xs leading-relaxed text-cream/70">
              Artisan coffee, handcrafted donuts and freshly prepared bites in a warm little corner
              of Surrey. {site.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="HUGGIES on Instagram"
                className="grid size-11 place-items-center rounded-full border border-cream/25 transition-colors hover:bg-caramel hover:text-espresso"
              >
                <Instagram className="size-5" />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="HUGGIES on Facebook"
                className="grid size-11 place-items-center rounded-full border border-cream/25 transition-colors hover:bg-caramel hover:text-espresso"
              >
                <Facebook className="size-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="eyebrow font-sans text-caramel">Explore</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-cream/75 transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/order" className="text-cream/75 transition-colors hover:text-cream">
                  Order Now
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Menu categories">
            <h3 className="eyebrow font-sans text-caramel">Menu</h3>
            <ul className="mt-5 space-y-3">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    to="/menu"
                    search={{ category: c.id }}
                    className="text-cream/75 transition-colors hover:text-cream"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow font-sans text-caramel">Visit</h3>
            <address className="mt-5 space-y-4 not-italic text-cream/75">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex gap-3 transition-colors hover:text-cream"
              >
                <MapPin className="mt-1 size-4 shrink-0 text-caramel" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.country}
                </span>
              </a>
              <a href={site.phoneHref} className="flex gap-3 transition-colors hover:text-cream">
                <Phone className="mt-1 size-4 shrink-0 text-caramel" />
                {site.phoneDisplay}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/15 pt-8 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 HUGGIES. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-cream">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-cream">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
