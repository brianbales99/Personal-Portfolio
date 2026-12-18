import { useEffect, type CSSProperties } from "react";
import { SiteNav } from "../components/SiteNav";
import { SiteFooter } from "../components/SiteFooter";
import { site } from "../content/site";

const startYear = (range: string) => range.match(/\d{4}/)?.[0] ?? "";

const experienceCols = "md:grid-cols-[5.5rem_minmax(0,1fr)_10rem_12.5rem]";

export function HomePage() {
  useEffect(() => {
    document.title = site.documentTitle;
  }, []);

  const h = site.home;
  const resume = site.resume;
  const current = h.experienceSection.items[0];
  const masters = h.educationSection.items[h.educationSection.items.length - 1];

  const facts = [
    { label: "Now", value: h.statusBadge },
    { label: "Based", value: current.location },
    { label: "Degree", value: masters.degree.split(",")[0] },
    { label: "Languages", value: "English and Spanish" },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteNav />
      <main>
        {/* Hero */}
        <section className="wrap pb-14 pt-10 md:pb-20 md:pt-14 lg:pt-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="label enter mb-4 text-green">~/brian · {site.role}</p>
              <h1 className="display enter text-[clamp(2.5rem,5.6vw,4.5rem)] text-ink">
                {h.headline.line1}{" "}
                <mark className="marker whitespace-nowrap">{h.headline.accent}</mark>{" "}
                {h.headline.line2}
              </h1>
              <p
                className="enter mt-6 max-w-[56ch] text-lg leading-relaxed text-muted md:text-xl"
                style={{ "--d": "120ms" } as CSSProperties}
              >
                {h.intro}
              </p>
              <div
                className="enter mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ "--d": "200ms" } as CSSProperties}
              >
                <a href={resume.onePage.publicPath} download className="btn btn-primary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    download
                  </span>
                  {resume.onePage.buttonLabel}
                </a>
                <a href={resume.twoPage.publicPath} download className="btn btn-secondary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    download
                  </span>
                  {resume.twoPage.buttonLabel}
                </a>
              </div>
              <div
                className="enter mt-6 flex gap-6 text-[0.95rem] font-medium text-green"
                style={{ "--d": "260ms" } as CSSProperties}
              >
                <a
                  className="link inline-flex min-h-[44px] items-center gap-1"
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    north_east
                  </span>
                </a>
                <a
                  className="link inline-flex min-h-[44px] items-center gap-1"
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    north_east
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-rule bg-card p-3 sm:p-4">
                <div className="mb-3 flex items-center justify-between border-b border-rule pb-2 font-mono text-[0.72rem] text-muted">
                  <span>portrait.png</span>
                  <span className="text-green">768×1024</span>
                </div>
                <div className="enter-photo mx-auto aspect-[3/4] w-full max-w-[420px] overflow-hidden bg-paper">
                  <img
                    alt={h.portraitAlt}
                    src={h.portraitSrc}
                    width={768}
                    height={1024}
                    className="h-full w-full object-cover object-[center_18%]"
                  />
                </div>
              </div>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-1 border-l border-t border-rule sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="border-b border-r border-rule px-4 py-4 md:px-5">
                <dt className="label text-muted">{f.label}</dt>
                <dd className="mt-1.5 font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Summary */}
        <section className="border-t border-rule">
          <div className="wrap grid gap-6 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
            <h2 className="section-title text-green lg:col-span-4">
              {h.summarySection.title}
            </h2>
            <p className="max-w-[62ch] text-xl leading-relaxed text-ink md:text-[1.375rem] md:leading-[1.6] lg:col-span-8">
              {h.summarySection.body}
            </p>
          </div>
        </section>

        {/* Experience */}
        <section className="border-t border-rule">
          <div className="wrap py-16 md:py-24">
            <h2 className="section-title text-green">{h.experienceSection.title}</h2>

            <div className="mt-10 border border-green bg-card">
              <div
                className={`label hidden bg-green text-on-green md:grid ${experienceCols}`}
                aria-hidden="true"
              >
                <div className="px-5 py-3">Year</div>
                <div className="px-5 py-3">Role and company</div>
                <div className="px-5 py-3">Where</div>
                <div className="px-5 py-3">When</div>
              </div>

              {h.experienceSection.items.map((item) => {
                const isCurrent = /present/i.test(item.range);
                return (
                  <article
                    key={item.id}
                    className={`grid grid-cols-[3.75rem_minmax(0,1fr)] border-t border-rule first-of-type:border-t-0 md:first-of-type:border-t ${experienceCols}`}
                  >
                    <div className="border-r border-rule px-3 py-5 md:px-5 md:py-6">
                      <span className="display tabular block text-[1.5rem] text-green md:text-[1.875rem]">
                        {startYear(item.range)}
                      </span>
                    </div>

                    <div className="px-4 py-5 md:px-5 md:py-6">
                      <h3 className="text-xl font-bold leading-snug text-ink md:text-[1.375rem]">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 font-semibold text-green">{item.company}</p>
                      <div className="mt-2 text-sm text-muted md:hidden">
                        <p className="flex flex-wrap items-center gap-2">
                          {isCurrent ? (
                            <span className="label bg-flag px-1.5 py-0.5 text-on-green">Now</span>
                          ) : null}
                          <span className="tabular">{item.range}</span>
                        </p>
                        <p className="mt-0.5">{item.location}</p>
                      </div>
                      <ul className="mt-4 max-w-[72ch] space-y-2.5">
                        {item.bullets.map((b) => (
                          <li
                            key={b}
                            className="relative pl-5 text-[0.9375rem] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:bg-green"
                          >
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="hidden border-l border-rule px-5 py-6 text-[0.9375rem] text-muted md:block">
                      {item.location}
                    </div>
                    <div className="hidden border-l border-rule px-5 py-6 text-[0.9375rem] md:block">
                      {isCurrent ? (
                        <span className="label mb-2 inline-block bg-flag px-1.5 py-0.5 text-on-green">
                          Now
                        </span>
                      ) : null}
                      <span className="tabular block text-ink">{item.range}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="border-t border-rule bg-card">
          <div className="wrap py-16 md:py-24">
            <h2 className="section-title text-green">Skills</h2>
            <div className="mt-10 border-t border-rule">
              {h.techSection.skills.map((cat) => (
                <div
                  key={cat.title}
                  className="grid gap-3 border-b border-rule py-5 md:grid-cols-12 md:gap-8 md:py-6"
                >
                  <h3 className="label text-green md:col-span-3 md:pt-1.5">
                    {cat.title}
                  </h3>
                  <ul className="flex flex-wrap gap-2 md:col-span-9">
                    {cat.items.map((i) => (
                      <li key={i} className="chip border-rule text-ink">
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education and certification */}
        <section>
          <div className="wrap grid gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="section-title text-green">{h.educationSection.title}</h2>
              <ul className="mt-10 border-t-2 border-green">
                {h.educationSection.items.map((ed) => (
                  <li key={ed.id} className="border-b border-rule py-5">
                    <h3 className="text-lg font-bold leading-snug text-ink">{ed.degree}</h3>
                    <p className="mt-1 text-muted">{ed.school}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <h2 className="section-title text-green">{h.certifications.eyebrow}</h2>
              {h.certifications.items.map((c) => (
                <article
                  key={c.verifyUrl}
                  className="mt-10 grid border border-green bg-card sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
                >
                  <div className="flex items-center justify-center border-b border-rule bg-[#0a1628] p-4 sm:border-b-0 sm:border-r">
                    <img
                      src={c.imageSrc}
                      alt={c.imageAlt}
                      width={1280}
                      height={720}
                      className="h-auto max-h-[280px] w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col p-5 md:p-6">
                    <h3 className="text-xl font-bold leading-snug text-ink">
                      {h.certifications.title}
                    </h3>
                    <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-[0.9375rem]">
                      <div>
                        <dt className="label text-muted">Issuer</dt>
                        <dd className="mt-1 text-ink">{c.issuer}</dd>
                      </div>
                      <div>
                        <dt className="label text-muted">Issued</dt>
                        <dd className="mt-1 text-ink">{c.issued.replace(/^Issued\s+/i, "")}</dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="label text-muted">Credential</dt>
                        <dd className="tabular mt-1 text-ink">
                          {c.credentialId.replace(/^Credential ID:\s*/i, "ID ")}
                        </dd>
                      </div>
                    </dl>
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm mt-6 self-start"
                    >
                      Verify on Trailhead
                      <span className="material-symbols-outlined" aria-hidden="true">
                        north_east
                      </span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
