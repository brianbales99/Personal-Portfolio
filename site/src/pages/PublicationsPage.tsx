import { useEffect } from "react";
import { SiteNav } from "../components/SiteNav";
import { SiteFooter } from "../components/SiteFooter";
import { site } from "../content/site";

const formatTag = (t: string) => t.replace(/_/g, " ");

export function PublicationsPage() {
  useEffect(() => {
    document.title = `Publications | ${site.name}`;
  }, []);

  const pub = site.publications;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteNav />
      <main>
        <section className="wrap pb-10 pt-12 md:pb-14 md:pt-20">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
            <h1 className="display enter text-[clamp(2.4rem,5.5vw,4.4rem)] uppercase text-ink lg:col-span-8">
              {pub.title}
            </h1>
            <p
              className="enter label tabular text-muted lg:col-span-4 lg:text-right"
              style={{ animationDelay: "120ms" }}
            >
              {pub.totalEntries} entries · Updated {pub.lastUpdate.replace("_", " ")}
            </p>
          </div>
        </section>

        <section className="wrap pb-16 md:pb-24" aria-label={pub.archiveLabel}>
          <div className="border-t-2 border-green">
            {pub.items.map((item) => (
              <article
                key={item.id}
                className="grid gap-6 border-b border-rule py-10 md:py-12 lg:grid-cols-12 lg:gap-12"
              >
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 self-start sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1">
                  <div>
                    <dt className="label text-muted">Type</dt>
                    <dd className="mt-1 font-semibold text-ink">{item.kindLabel}</dd>
                  </div>
                  <div>
                    <dt className="label text-muted">Date</dt>
                    <dd className="tabular mt-1 font-semibold text-ink">{item.date}</dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="label text-muted">{item.side.label}</dt>
                    <dd className="tabular mt-1 font-semibold text-ink">
                      {item.side.value}
                    </dd>
                  </div>
                </dl>

                <div className="lg:col-span-9">
                  <h2 className="max-w-[28ch] text-2xl font-bold leading-tight text-ink md:text-[2rem]">
                    {item.title}
                  </h2>
                  <p className="mt-5 max-w-[68ch] text-[1.0625rem] leading-relaxed text-muted">
                    {item.abstract}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Topics">
                    {item.tags.map((t) => (
                      <li key={t} className="chip label border-rule text-muted">
                        {formatTag(t)}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      className="btn btn-primary"
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.pdfLabel}
                      <span className="material-symbols-outlined" aria-hidden="true">
                        north_east
                      </span>
                    </a>
                    <a className="btn btn-secondary" href={item.instantPdfUrl} download>
                      <span className="material-symbols-outlined" aria-hidden="true">
                        download
                      </span>
                      Download PDF
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
