import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SiteNav } from "../components/SiteNav";
import { SiteFooter } from "../components/SiteFooter";
import { GitHubIcon } from "../components/GitHubIcon";
import { site } from "../content/site";

type Project = (typeof site.projects.items)[number];

const PIXLOO_MODAL_HREF = "__MODAL_PIXLOO_DOWNLOAD__";
const PIXLOO_APP_STORE_URL = "https://apps.apple.com/us/app/pixloo-ai/id6759696920";

/** Feature rows: apps that are live on the App Store, plus the research entry. */
const FEATURE_SLUGS = new Set(["dreamcatcher", "ai-flutter", "ga-sfs-machine-learning"]);

/** Thumbnail presentation per project, matched to each source image. */
const media: Record<
  string,
  {
    fit: "cover" | "contain";
    bg: string;
    position?: string;
    pad?: boolean;
    featureAspect?: string;
    rowAspect?: string;
  }
> = {
  dreamcatcher: {
    fit: "contain",
    bg: "#102135",
    pad: true,
    featureAspect: "aspect-[4/3]",
    rowAspect: "aspect-[4/3]",
  },
  "ai-flutter": {
    fit: "contain",
    bg: "#8fd4c4",
    featureAspect: "aspect-[3/2]",
    rowAspect: "aspect-[3/2]",
  },
  "personal-portfolio-repo": {
    fit: "cover",
    bg: "#0a0e14",
    position: "top",
    featureAspect: "aspect-[1575/916]",
    rowAspect: "aspect-[1575/916]",
  },
  "trading-card-generator": {
    fit: "cover",
    bg: "#1b2433",
    featureAspect: "aspect-square",
    rowAspect: "aspect-square",
  },
  "ga-sfs-machine-learning": {
    fit: "contain",
    bg: "#14252f",
    pad: true,
    featureAspect: "aspect-[16/7]",
    rowAspect: "aspect-[16/7]",
  },
  "cocktail-webapp": {
    fit: "cover",
    bg: "#ffffff",
    rowAspect: "aspect-[1024/741]",
  },
  careconnect: { fit: "cover", bg: "#0b1220", rowAspect: "aspect-[3/2]" },
  "university-map-quiz": {
    fit: "contain",
    bg: "#ffffff",
    rowAspect: "aspect-[830/375]",
  },
  "todo-list-app": {
    fit: "contain",
    bg: "#111111",
    pad: true,
    rowAspect: "aspect-[410/855]",
  },
  "news-to-you": { fit: "cover", bg: "#0b1220", rowAspect: "aspect-[3/2]" },
};

const appIcons: Record<string, { src: string; bg: string }> = {
  dreamcatcher: { src: "/dreamcatcher-thumb.png", bg: "#102135" },
  "ai-flutter": { src: "/pixloo-thumb.png", bg: "#000000" },
};

function ProjectMedia({ project, feature }: { project: Project; feature?: boolean }) {
  const m = media[project.slug] ?? { fit: "cover", bg: "#E3E9E2" };
  const usePreview = feature && project.slug === "ai-flutter" && project.previewImage;
  const src = usePreview ? project.previewImage : project.image;
  const alt = usePreview ? project.previewImageAlt : project.imageAlt;

  const aspect = feature
    ? (m.featureAspect ?? "aspect-[3/2]")
    : (m.rowAspect ?? "aspect-[16/10]");

  return (
    <div
      className={`zoom relative flex items-center justify-center overflow-hidden ${aspect}`}
      style={{ backgroundColor: m.bg }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full ${m.fit === "cover" ? "object-cover" : "object-contain"} ${
          m.pad ? "p-4" : ""
        }`}
        style={m.position ? { objectPosition: m.position } : undefined}
      />
    </div>
  );
}

function ProjectActions({
  project,
  onOpenPixloo,
}: {
  project: Project;
  onOpenPixloo: (trigger: HTMLElement) => void;
}) {
  const extra = project.extraButtonUrl;
  const label = project.extraButtonLabel;
  const isModal = extra === PIXLOO_MODAL_HREF;
  const isInternal = extra.startsWith("/");

  return (
    <div className="flex flex-wrap gap-3">
      {extra && label ? (
        isModal ? (
          <button
            type="button"
            className="btn btn-primary btn-sm flex-1 sm:flex-none"
            onClick={(e) => onOpenPixloo(e.currentTarget)}
            aria-haspopup="dialog"
          >
            {label}
            <span className="material-symbols-outlined" aria-hidden="true">
              download
            </span>
          </button>
        ) : isInternal ? (
          <Link to={extra} className="btn btn-primary btn-sm flex-1 sm:flex-none">
            {label}
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        ) : (
          <a
            href={extra}
            target={project.extraButtonTarget}
            rel={project.extraButtonTarget === "_blank" ? "noopener noreferrer" : undefined}
            className="btn btn-primary btn-sm flex-1 sm:flex-none"
          >
            {label}
            <span className="material-symbols-outlined" aria-hidden="true">
              north_east
            </span>
          </a>
        )
      ) : null}
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-secondary btn-sm flex-1 sm:flex-none"
      >
        <GitHubIcon className="h-4 w-4" />
        {project.demoLabel}
      </a>
    </div>
  );
}

function Tags({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
      {tags.map((t) => (
        <li key={t} className="chip border-rule text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function FeatureRow({
  project,
  flip,
  onOpenPixloo,
}: {
  project: Project;
  flip: boolean;
  onOpenPixloo: (trigger: HTMLElement) => void;
}) {
  const icon = appIcons[project.slug];
  return (
    <article className="grid gap-6 border-b border-rule py-10 md:py-14 lg:grid-cols-12 lg:gap-12">
      <div className={`self-start border border-green lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <ProjectMedia project={project} feature />
      </div>
      <div className="flex flex-col justify-center lg:col-span-5">
        <div className="flex items-center gap-4">
          {icon ? (
            <img
              src={icon.src}
              alt=""
              className="h-14 w-14 shrink-0 rounded-[22%] border border-rule object-contain p-1"
              style={{ backgroundColor: icon.bg }}
            />
          ) : null}
          <h3 className="text-2xl font-bold leading-tight text-ink md:text-[1.875rem]">
            {project.title}
          </h3>
        </div>
        <p className="mt-5 max-w-[60ch] text-[1.0625rem] leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="mt-5">
          <Tags tags={project.tags} />
        </div>
        <div className="mt-7">
          <ProjectActions project={project} onOpenPixloo={onOpenPixloo} />
        </div>
      </div>
    </article>
  );
}

function ProjectRow({
  project,
  onOpenPixloo,
}: {
  project: Project;
  onOpenPixloo: (trigger: HTMLElement) => void;
}) {
  return (
    <article className="grid gap-5 border-b border-rule py-8 md:grid-cols-12 md:gap-8 md:py-10">
      <div className="self-start border border-rule md:col-span-4 lg:col-span-3">
        <ProjectMedia project={project} />
      </div>
      <div className="flex flex-col md:col-span-8 lg:col-span-9">
        <h3 className="text-xl font-bold leading-snug text-ink md:text-2xl">{project.title}</h3>
        <p className="mt-3 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted md:text-base">
          {project.description}
        </p>
        <div className="mt-5">
          <Tags tags={project.tags} />
        </div>
        <div className="mt-6">
          <ProjectActions project={project} onOpenPixloo={onOpenPixloo} />
        </div>
      </div>
    </article>
  );
}

function PixlooModal({ project, onClose }: { project: Project | undefined; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4 sm:p-6">
      <div className="modal-backdrop absolute inset-0 bg-black/70" onMouseDown={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pixloo-dialog-title"
        className="modal-panel relative max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-y-auto border border-rule bg-card shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-rule bg-paper px-5 py-4 text-ink md:px-6">
          <div className="flex min-w-0 items-center gap-4">
            <img
              src="/pixloo-thumb.png"
              alt=""
              className="h-12 w-12 shrink-0 rounded-[22%] bg-black object-contain"
            />
            <div className="min-w-0">
              <h2 id="pixloo-dialog-title" className="text-xl font-bold leading-tight md:text-2xl">
                {project?.title ?? "Pixloo.AI"}
              </h2>
              <p className="mt-1 text-sm text-muted">
                Get the iOS version now. Android is coming soon.
              </p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="-mr-2 grid h-11 w-11 shrink-0 place-items-center transition-colors duration-150 hover:bg-green-wash hover:text-green active:scale-[0.97]"
            onClick={onClose}
            aria-label="Close"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="grid md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="flex items-center justify-center border-b border-rule bg-[#8fd4c4] p-3 md:border-b-0 md:border-r">
            <img
              src={project?.previewImage || "/pixloo-preview.png"}
              alt={project?.previewImageAlt || "Pixloo.AI app preview"}
              width={1175}
              height={783}
              className="h-auto max-h-[520px] w-full object-contain"
            />
          </div>
          <div className="flex flex-col gap-3 p-5 md:p-6">
            <a
              href={PIXLOO_APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full justify-between"
            >
              <span className="flex flex-col items-start gap-1 text-left">
                <span>App Store</span>
                <span className="text-xs font-normal text-on-green/80">Download now</span>
              </span>
              <span className="material-symbols-outlined" aria-hidden="true">
                north_east
              </span>
            </a>
            <button type="button" disabled className="btn btn-secondary w-full justify-between">
              <span className="flex flex-col items-start gap-1 text-left">
                <span>Google Play</span>
                <span className="text-xs font-normal text-muted">Coming soon</span>
              </span>
              <span className="material-symbols-outlined" aria-hidden="true">
                android
              </span>
            </button>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Google Play will be linked here when the Android release is live.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsPage() {
  useEffect(() => {
    document.title = `Projects | ${site.name}`;
  }, []);

  const [pixlooModalOpen, setPixlooModalOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openPixloo = useCallback((trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setPixlooModalOpen(true);
  }, []);

  const closePixloo = useCallback(() => {
    setPixlooModalOpen(false);
    triggerRef.current?.focus();
  }, []);

  const p = site.projects;
  const pixlooProject = p.items.find((it) => it.slug === "ai-flutter");

  const projectSections: Array<{ key: Project["category"]; title: string }> = [
    { key: "featured", title: "Featured Apps" },
    { key: "research", title: "Master Research" },
    { key: "school", title: "School Projects" },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteNav />
      <main>
        <section className="wrap pb-10 pt-12 md:pb-14 md:pt-20">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
            <h1 className="display enter text-[clamp(2.6rem,6vw,4.8rem)] uppercase text-ink lg:col-span-7">
              {p.titleLine} {p.titleAccent}
            </h1>
            <p
              className="enter max-w-[48ch] text-lg leading-relaxed text-muted lg:col-span-5"
              style={{ animationDelay: "120ms" }}
            >
              {p.blurb}
            </p>
          </div>
        </section>

        {projectSections.map((sec) => {
          const items = p.items.filter((it) => it.category === sec.key);
          if (items.length === 0) return null;
          const features = items.filter((it) => FEATURE_SLUGS.has(it.slug));
          const rest = items.filter((it) => !FEATURE_SLUGS.has(it.slug));

          return (
            <section key={sec.key} className="wrap pb-16 md:pb-24" aria-labelledby={`sec-${sec.key}`}>
              <div className="flex items-baseline justify-between gap-4 border-b-2 border-green pb-4">
                <h2 id={`sec-${sec.key}`} className="section-title text-green">
                  {sec.title}
                </h2>
                <span className="label tabular text-muted">
                  {items.length} {items.length === 1 ? "project" : "projects"}
                </span>
              </div>

              {features.map((proj, i) => (
                <FeatureRow
                  key={proj.slug}
                  project={proj}
                  flip={i % 2 === 1}
                  onOpenPixloo={openPixloo}
                />
              ))}

              {rest.map((proj) => (
                <ProjectRow key={proj.slug} project={proj} onOpenPixloo={openPixloo} />
              ))}
            </section>
          );
        })}
      </main>
      <SiteFooter />

      {pixlooModalOpen ? <PixlooModal project={pixlooProject} onClose={closePixloo} /> : null}
    </div>
  );
}
