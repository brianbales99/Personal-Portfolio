import { site } from "../content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const contact = site.publications.contact;
  const items: { label: string; href: string; external: boolean }[] = [
    { label: "GitHub", href: site.links.github, external: true },
    { label: "LinkedIn", href: site.links.linkedin, external: true },
    ...(site.links.twitter
      ? [{ label: "Twitter", href: site.links.twitter, external: true }]
      : []),
    { label: "Email", href: site.links.email, external: false },
  ];

  return (
    <footer className="border-t border-rule bg-card">
      <div className="wrap py-14 md:py-20">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label text-green">~/contact</p>
            <h2 className="display mt-3 text-[clamp(2.2rem,5vw,3.6rem)] text-ink">
              {contact.title}
            </h2>
            <p className="mt-4 max-w-[52ch] text-[1.0625rem] leading-relaxed text-muted">
              {contact.body}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-6 lg:justify-end">
            <a href={site.links.email} className="btn btn-primary">
              <span className="material-symbols-outlined" aria-hidden="true">
                mail
              </span>
              Email me
            </a>
            <a href={site.resume.onePage.publicPath} download className="btn btn-secondary">
              <span className="material-symbols-outlined" aria-hidden="true">
                download
              </span>
              {site.resume.onePage.buttonLabel}
            </a>
            <a href={site.resume.twoPage.publicPath} download className="btn btn-secondary">
              <span className="material-symbols-outlined" aria-hidden="true">
                download
              </span>
              {site.resume.twoPage.buttonLabel}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-rule pt-6 text-sm md:flex-row md:items-center md:justify-between">
          <span className="font-bold">{site.name}</span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {items.map((l) => (
              <li key={l.label}>
                <a
                  className="link inline-flex min-h-[44px] items-center md:min-h-0"
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="font-mono text-muted">
            © {year} {site.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
