import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { site } from "../content/site";
import { GitHubIcon } from "./GitHubIcon";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Projects", end: false },
  { to: "/publications", label: "Publications", end: false },
  { to: "/about", label: "About Me", end: false },
];

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative py-2 font-mono text-[0.8rem] uppercase tracking-[0.08em] transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:transition-colors after:duration-150 ${
    isActive
      ? "text-green after:bg-green"
      : "text-muted after:bg-transparent hover:text-green hover:after:bg-rule"
  }`;

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-[52px] items-center justify-between border-b border-rule text-lg font-semibold ${
    isActive ? "text-green" : "text-ink"
  }`;

export function SiteNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-rule bg-paper/95 backdrop-blur-sm">
      <nav className="wrap flex h-16 items-center justify-between gap-6" aria-label="Main">
        <Link to="/" className="group flex min-h-[44px] items-center gap-3" aria-label={`${site.name}, home`}>
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center border border-green bg-green-wash font-mono text-[0.85rem] font-semibold text-green"
          >
            BB
          </span>
          <span className="leading-tight">
            <span className="block font-bold text-ink">{site.navBrand}</span>
            <span className="block font-mono text-xs text-muted">{site.role}</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} className={desktopLinkClass}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-11 w-11 place-items-center text-muted transition-colors duration-150 hover:bg-green-wash hover:text-green"
            aria-label="GitHub profile"
          >
            <GitHubIcon />
          </a>
          <a href={site.resume.publicPath} download className="btn btn-primary btn-sm">
            <span className="material-symbols-outlined" aria-hidden="true">
              download
            </span>
            Resume
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center text-green md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>
      </nav>

      {mobileOpen ? (
        <div id="mobile-menu" className="border-t border-rule bg-paper md:hidden">
          <div className="wrap pb-6 pt-2">
            <ul>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} className={mobileLinkClass}>
                    {item.label}
                    <span className="material-symbols-outlined text-muted" aria-hidden="true">
                      arrow_forward
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a href={site.resume.onePage.publicPath} download className="btn btn-primary btn-sm">
                {site.resume.onePage.buttonLabel}
              </a>
              <a href={site.resume.twoPage.publicPath} download className="btn btn-secondary btn-sm">
                {site.resume.twoPage.buttonLabel}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
