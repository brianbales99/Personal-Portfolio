import { useEffect } from "react";
import { SiteNav } from "../components/SiteNav";
import { SiteFooter } from "../components/SiteFooter";
import { site } from "../content/site";

const frames: Record<
  string,
  { aspect: string; fit: "cover" | "contain"; position?: string; bg?: string }
> = {
  "about-basketball": { aspect: "aspect-[9/16]", fit: "cover", position: "center 35%" },
  "about-golf": {
    aspect: "aspect-[9/16]",
    fit: "cover",
    position: "center center",
  },
  "about-trading-cards": { aspect: "aspect-[594/664]", fit: "cover" },
  "about-shoes": { aspect: "aspect-[8/5]", fit: "contain", bg: "#c4a07a" },
};

export function AboutPage() {
  useEffect(() => {
    document.title = `About Me | ${site.name}`;
  }, []);

  const a = site.home.aboutSection;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteNav />
      <main>
        <section className="wrap pb-10 pt-12 md:pb-14 md:pt-20">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
            <h1 className="display enter text-[clamp(2.6rem,6vw,4.6rem)] uppercase text-ink lg:col-span-7">
              {a.title}
            </h1>
            <p
              className="enter max-w-[48ch] text-lg leading-relaxed text-muted lg:col-span-5"
              style={{ animationDelay: "120ms" }}
            >
              {a.blurb}
            </p>
          </div>
        </section>

        <section className="wrap pb-16 md:pb-24" aria-label={a.eyebrow}>
          <div className="border-t-2 border-green">
            {a.items.map((it, idx) => {
              const flip = idx % 2 === 1;
              const frame = frames[it.id] ?? { aspect: "aspect-[4/5]", fit: "contain" as const };
              return (
                <article
                  key={it.id}
                  className="grid items-center gap-6 border-b border-rule py-10 md:grid-cols-12 md:gap-10 md:py-14 lg:gap-12"
                >
                  <div className={`md:col-span-6 ${flip ? "md:order-2" : ""}`}>
                    <div
                      className={`media-frame mx-auto w-full max-w-[420px] ${frame.aspect}`}
                      style={{ backgroundColor: frame.bg ?? "#121922" }}
                    >
                      <img
                        src={it.imageSrc}
                        alt={it.imageAlt}
                        loading={idx === 0 ? "eager" : "lazy"}
                        className={`h-full w-full ${
                          frame.fit === "cover" ? "object-cover" : "object-contain"
                        }`}
                        style={frame.position ? { objectPosition: frame.position } : undefined}
                      />
                    </div>
                  </div>
                  <div className={`md:col-span-6 ${flip ? "md:order-1" : ""}`}>
                    <h2 className="text-[1.75rem] font-bold leading-tight text-ink md:text-[2.25rem]">
                      {it.title}
                    </h2>
                    <p className="mt-4 max-w-[56ch] text-[1.0625rem] leading-relaxed text-muted md:text-lg">
                      {it.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
