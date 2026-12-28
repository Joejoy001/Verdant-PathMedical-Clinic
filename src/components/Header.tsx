import { useEffect, useState } from "react";
import { HeartPulse, Menu, X } from "lucide-react";

const NAV = [
  { label: "About us", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Insurance", href: "#insurance", id: "insurance" },
];

function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative h-full lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-full w-12 items-center justify-center rounded-full text-hero-foreground"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open && (
        <nav className="absolute right-0 top-[calc(100%+12px)] grid min-w-48 overflow-hidden rounded-[24px] bg-foreground/90 p-2 text-sm font-medium text-hero-foreground shadow-lg backdrop-blur-md">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setOpen(false)}
              className="whitespace-nowrap rounded-full px-5 py-3 hover:bg-hero-foreground/10"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}

export default function Header({ onBook }: { onBook: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-5 max-[360px]:px-3 sm:px-8 lg:px-0 ${
        scrolled ? "bg-background text-primary shadow-sm" : "text-hero-foreground"
      }`}
    >
      <div className="mx-auto flex min-h-(--header-height) w-full max-w-7xl items-center justify-between lg:max-w-none lg:px-[60px]">
        <a
          href="#top"
          className="flex items-center gap-2 text-sm font-semibold leading-tight"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-current/40">
            <HeartPulse className="h-4 w-4" />
          </span>
          <span>
            <span className="block whitespace-nowrap sm:inline">Verdant Path</span>
            <span className="block whitespace-nowrap sm:ml-1 sm:inline">
              Medical Clinic
            </span>
          </span>
        </a>

        <div className="flex h-12 items-center rounded-full bg-foreground/80 text-hero-foreground backdrop-blur-md">
          <nav className="hidden h-full items-center gap-8 whitespace-nowrap pl-8 pr-5 text-sm font-medium lg:flex">
            {NAV.map(({ label, href, id }) => (
              <a
                key={id}
                href={href}
                aria-current={active === id ? "location" : undefined}
                className={`relative py-2 after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:bg-hero-foreground after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  active === id
                    ? "font-semibold after:scale-x-100"
                    : "after:scale-x-0"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
          <button
            onClick={onBook}
            className={`h-full whitespace-nowrap rounded-full px-5 text-sm font-semibold max-[360px]:px-3 md:min-w-36 ${
              scrolled
                ? "bg-primary text-primary-foreground"
                : "bg-hero-foreground text-primary"
            }`}
          >
            Book a visit
          </button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
