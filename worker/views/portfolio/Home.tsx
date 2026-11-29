// worker/views/portfolio/Home.tsx
//
// The home page is the portfolio, ordered for someone deciding in under a
// minute whether to interview: who Jared is and what role he wants, the
// résumé and email, then the evidence, then the detail. The name is still set
// big and expanded, but it no longer fills the first screen on its own.
//
// Below the opening, a sticky index on the left and the sections on the
// right. Featured projects carry a case study in a <details>, so the page
// stays scannable and the depth is one click away, with no script.

import { raw } from "hono/html";
import type { FC } from "hono/jsx";

import { filenameToSlug, type BlogListItem } from "@server/schema/blog.schema";
import { formatPostDate } from "@views/blog/BlogViews";
import {
  experience,
  featuredProjects,
  highlights,
  isExternal,
  otherProjects,
  person,
  skillGroups,
  socials,
  type CaseStudy,
  type Project,
  type Role,
} from "./content";

const sections = [
  { id: "about", name: "About" },
  { id: "skills", name: "Skills" },
  { id: "projects", name: "Projects" },
  { id: "experience", name: "Experience" },
  { id: "writing", name: "Writing" },
  { id: "contact", name: "Contact" },
];

const newTab = { target: "_blank", rel: "noreferrer noopener" };

/** Out to another site, or a same-site link that should stay in this tab. */
const linkProps = (href: string) => (isExternal(href) ? newTab : {});

const linkedIn = socials.find((s) => s.name === "LinkedIn");
const github = socials.find((s) => s.name === "GitHub");

/** A small up-right arrow, only on links that leave the site. */
const OutArrow = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    class="ml-1 inline-block h-3.5 w-3.5 translate-y-px transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
    aria-hidden="true"
  >
    <path
      fill-rule="evenodd"
      d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
      clip-rule="evenodd"
    />
  </svg>
);

const primaryButton =
  "inline-flex h-11 items-center rounded-full bg-primary px-5 font-medium text-primary-foreground no-underline hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const secondaryButton =
  "inline-flex h-11 items-center rounded-full bg-card px-5 font-medium text-card-foreground no-underline shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const textLink =
  "group/link inline-flex h-11 items-center font-medium text-foreground no-underline hover:text-primary";

// ==========================================
// OPENING
// ==========================================

/** One span per letter, so each can open on its own beat as the page loads. */
const Letters: FC<{ word: string; offset: number }> = ({ word, offset }) => (
  <span class="block whitespace-nowrap lg:inline" aria-hidden="true">
    {[...word].map((ch, i) => (
      <span class="hero-letter" style={`--k:${offset + i}`}>
        {ch}
      </span>
    ))}
  </span>
);

const Hero: FC = () => {
  const [first, last] = person.name.split(" ");
  return (
    <header class="mx-auto max-w-6xl px-4 pb-14 pt-24 sm:px-6 sm:pt-28 lg:px-8">
      <h1
        aria-label={person.name}
        class="hero-name w-fit text-[clamp(3rem,11vw,6.5rem)] leading-[0.9] text-foreground"
      >
        <Letters word={first} offset={0} />
        <span class="hidden lg:inline" aria-hidden="true">
          {" "}
        </span>
        <Letters word={last} offset={first.length} />
      </h1>

      <p class="mt-6 text-2xl font-semibold leading-tight text-foreground [font-stretch:112%] sm:text-3xl">
        {person.headline}
      </p>
      <p class="mt-4 max-w-2xl text-lg leading-relaxed text-foreground sm:text-xl">
        {person.summary}
      </p>

      <ul
        class="mt-5 flex flex-col gap-1 text-[0.95rem] text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6"
        aria-label="At a glance"
      >
        <li>
          {person.role}, {person.employer}
        </li>
        <li>{person.location}</li>
        <li>{person.degree}</li>
      </ul>

      <ul class="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3" aria-label="Résumé and contact">
        <li>
          <a href={person.resume} {...newTab} class={primaryButton}>
            Download résumé (PDF)
          </a>
        </li>
        <li>
          <a href={`mailto:${person.email}`} class={secondaryButton}>
            Email me
          </a>
        </li>
        {[linkedIn, github].map(
          (s) =>
            s && (
              <li>
                <a href={s.href} {...newTab} class={`${textLink} px-1`}>
                  {s.name}
                  <OutArrow />
                </a>
              </li>
            ),
        )}
      </ul>
      <p class="mt-4 text-sm text-muted-foreground">{person.lookingFor}</p>
    </header>
  );
};

/** The evidence, before any paragraph has to be read. */
const Highlights: FC = () => (
  <section
    aria-labelledby="highlights-heading"
    class="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8"
  >
    <h2 id="highlights-heading" class="sr-only">
      Highlights
    </h2>
    <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {highlights.map((h) => (
        <li>
          <a
            href={h.href}
            class="group flex h-full flex-col rounded-2xl bg-card p-5 text-card-foreground no-underline shadow-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
          >
            <span class="text-4xl font-bold tabular-nums leading-none [font-stretch:112%]">
              {h.figure}
            </span>
            <span class="mt-3 font-medium leading-snug">{h.label}</span>
            {h.note && (
              <span class="mt-2 text-sm leading-snug text-muted-foreground">{h.note}</span>
            )}
            <span class="mt-auto pt-4 text-sm font-medium text-primary group-hover:underline">
              See the evidence
            </span>
          </a>
        </li>
      ))}
    </ul>
  </section>
);

// ==========================================
// INDEX RAIL
// ==========================================

/** Marks the section in view, so the rail doubles as a "you are here". */
const railScript = raw(`<script>
(function () {
  var links = document.querySelectorAll("[data-rail-link]");
  if (!links.length || !("IntersectionObserver" in window)) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.removeAttribute("aria-current"); });
      var a = byId[e.target.id];
      if (a) a.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
})();
</script>`);

const railLink =
  "group flex h-11 items-center text-sm font-medium text-muted-foreground no-underline hover:text-foreground aria-[current]:text-foreground";
const railMark =
  "mr-4 h-0.5 w-8 rounded-full bg-muted-foreground/50 transition-all group-hover:w-14 group-hover:bg-foreground group-aria-[current]:w-14 group-aria-[current]:bg-signal motion-reduce:transition-none";

const Rail: FC = () => (
  // Sticky on the nav, not the list: the nav is only as tall as the list, so
  // a sticky list inside it has nowhere to stick.
  <nav class="sticky top-24 hidden lg:block" aria-label="On this page">
    <ul class="w-max">
      {sections.map((s) => (
        <li>
          <a data-rail-link href={`#${s.id}`} class={railLink}>
            <span class={railMark} aria-hidden="true"></span>
            {s.name}
          </a>
        </li>
      ))}
      <li class="mt-4">
        <a href={person.resume} {...newTab} class={railLink}>
          <span class={railMark} aria-hidden="true"></span>
          Résumé (PDF)
        </a>
      </li>
    </ul>
  </nav>
);

// ==========================================
// SECTIONS
// ==========================================

const SectionHeading: FC<{ id: string; children: unknown }> = ({ id, children }) => (
  <h2 id={`${id}-heading`} class="mb-10 text-3xl text-foreground sm:text-4xl">
    {children}
  </h2>
);

const Section: FC<{ id: string; title: string; children: unknown }> = ({ id, title, children }) => (
  <section id={id} aria-labelledby={`${id}-heading`} class="scroll-mt-24">
    <SectionHeading id={id}>{title}</SectionHeading>
    {children}
  </section>
);

const ProjectTitle: FC<{ project: Project }> = ({ project: p }) =>
  p.href ? (
    <a
      href={p.href}
      {...linkProps(p.href)}
      class="group/link text-foreground no-underline hover:text-primary"
    >
      {p.title}
      {isExternal(p.href) && <OutArrow />}
    </a>
  ) : (
    <>{p.title}</>
  );

const caseStudyRows = (c: CaseStudy) => [
  ["Problem", c.problem],
  ["Context", c.context],
  ["My contribution", c.contribution],
  ["Technical approach", c.approach],
  ["Outcome", c.outcome],
  ["Evidence", c.evidence],
];

const CaseStudyDetails: FC<{ project: Project; caseStudy: CaseStudy }> = ({
  project: p,
  caseStudy: c,
}) => (
  <details class="group/case mt-5">
    <summary class="-mx-3 inline-flex h-11 cursor-pointer items-center rounded-full px-3 font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <span class="group-open/case:hidden">Read the case study</span>
      <span class="hidden group-open/case:inline">Hide the case study</span>
      <span class="sr-only">: {p.title}</span>
    </summary>
    <dl class="mt-4 grid gap-4 sm:grid-cols-[11rem_1fr] sm:gap-x-6">
      {caseStudyRows(c).map(([term, text]) => (
        <>
          <dt class="text-sm font-semibold text-foreground">{term}</dt>
          <dd class="leading-relaxed text-muted-foreground">
            {text}
            {term === "Evidence" && c.links && (
              <span class="mt-1 flex flex-wrap gap-x-5">
                {c.links.map((l) => (
                  <a href={l.href} {...linkProps(l.href)} class={`${textLink} text-primary`}>
                    {l.text}
                    {isExternal(l.href) && <OutArrow />}
                  </a>
                ))}
              </span>
            )}
          </dd>
        </>
      ))}
    </dl>
  </details>
);

/** A featured project: the summary and result up front, the case study folded. */
const FeaturedProject: FC<{ project: Project }> = ({ project: p }) => (
  <li>
    <article
      id={`project-${p.id}`}
      aria-labelledby={`project-${p.id}-title`}
      class="scroll-mt-24 rounded-2xl bg-card p-6 text-card-foreground shadow-sm sm:p-8"
    >
      <div class={p.image ? "grid gap-6 sm:grid-cols-8 sm:gap-8" : ""}>
        <div class={p.image ? "sm:col-span-5" : ""}>
          <h3 id={`project-${p.id}-title`} class="text-2xl leading-tight">
            <ProjectTitle project={p} />
          </h3>
          <p class="mt-1 text-sm font-medium text-primary">{p.kind}</p>
          <p class="mt-4 leading-relaxed text-muted-foreground">{p.body}</p>
          {p.result && (
            <p class="mt-4 rounded-xl bg-muted px-4 py-3 font-medium leading-snug text-foreground">
              {p.result}
            </p>
          )}
          <p class="mt-4 text-sm text-muted-foreground">
            <span class="font-medium text-foreground">Built with:</span> {p.stack.join(", ")}
          </p>
        </div>
        {p.image && (
          <div class="self-start overflow-hidden rounded-xl bg-muted sm:col-span-3">
            <img
              src={p.image}
              alt={p.imageAlt ?? `Screenshot of ${p.title}`}
              loading="lazy"
              decoding="async"
              width="400"
              height="250"
              class="aspect-[16/10] h-auto w-full object-cover object-top"
              // Some previews live on another host. If one is gone, drop its
              // empty frame rather than leave a blank tile.
              onerror="this.parentElement.remove()"
            />
          </div>
        )}
      </div>
      {p.caseStudy && <CaseStudyDetails project={p} caseStudy={p.caseStudy} />}
    </article>
  </li>
);

const OtherProject: FC<{ project: Project }> = ({ project: p }) => (
  <li id={`project-${p.id}`} class="scroll-mt-24">
    <h4 class="text-lg leading-tight">
      <ProjectTitle project={p} />
    </h4>
    <p class="mt-1 text-sm text-primary">{p.kind}</p>
    <p class="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
    <p class="mt-2 text-sm text-muted-foreground">{p.stack.join(", ")}</p>
  </li>
);

const RoleRow: FC<{ role: Role }> = ({ role: r }) => (
  <li class="grid gap-2 sm:grid-cols-8 sm:gap-8">
    <div class="pt-1 text-sm text-muted-foreground sm:col-span-2">
      <p class="tabular-nums">{r.period}</p>
      <p>{r.type}</p>
    </div>
    <div class="sm:col-span-6">
      <h3 class="text-xl leading-tight">
        {r.title}
        {r.org && (
          <>
            <span class="font-normal text-muted-foreground [font-stretch:100%]"> at </span>
            {r.href ? (
              <a
                href={r.href}
                {...linkProps(r.href)}
                class="group/link text-primary no-underline hover:underline"
              >
                {r.org}
                {isExternal(r.href) && <OutArrow />}
              </a>
            ) : (
              r.org
            )}
          </>
        )}
      </h3>
      <ul class="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted-foreground marker:text-muted-foreground/60">
        {r.bullets.map((b) => (
          <li>{b}</li>
        ))}
      </ul>
      <p class="mt-3 text-sm text-foreground/80">{r.skills.join(", ")}</p>
    </div>
  </li>
);

const WritingRow: FC<{ post: BlogListItem; locale: string; timeZone: string }> = ({
  post,
  locale,
  timeZone,
}) => (
  <li>
    <a
      href={`/blog/${filenameToSlug(post.filename)}`}
      class="group grid gap-1 rounded-xl py-4 no-underline sm:grid-cols-8 sm:gap-8"
    >
      <time
        datetime={post.createdAt}
        class="pt-1 text-sm tabular-nums text-muted-foreground sm:col-span-2"
      >
        {formatPostDate(post.createdAt, locale, timeZone)}
      </time>
      <span class="sm:col-span-6">
        <span class="block text-xl font-semibold leading-tight text-foreground [font-stretch:112%] group-hover:text-primary">
          {post.title}
        </span>
        <span class="mt-1 block text-sm text-muted-foreground">
          {post.subject}, {post.readTime} min read
        </span>
      </span>
    </a>
  </li>
);

export const HomePage: FC<{ posts: BlogListItem[]; locale: string; timeZone: string }> = ({
  posts,
  locale,
  timeZone,
}) => (
  <>
    <Hero />
    <Highlights />

    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-8 lg:px-8">
      <div class="lg:col-span-3">
        <Rail />
      </div>

      <div class="space-y-28 lg:col-span-9">
        <Section id="about" title="About">
          <div class="max-w-prose space-y-4 text-[1.0625rem] leading-relaxed text-muted-foreground">
            {person.about.map((p) => (
              <p>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl class="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {skillGroups.map((g) => (
              <div>
                <dt class="font-semibold text-foreground">{g.label}</dt>
                <dd class="mt-1 leading-relaxed text-muted-foreground">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
          <p class="mt-6 text-sm text-muted-foreground">
            Certified: Microsoft SC-900 (Security, Compliance, and Identity Fundamentals).{" "}
            <a href="/it-help-desk" class="text-primary">
              See badges
            </a>
          </p>
        </Section>

        <Section id="projects" title="Selected projects">
          <ul class="space-y-8">
            {featuredProjects.map((p) => (
              <FeaturedProject project={p} />
            ))}
          </ul>

          <h3 class="mb-6 mt-16 text-2xl text-foreground">More projects</h3>
          <ul class="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {otherProjects.map((p) => (
              <OtherProject project={p} />
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <ol class="space-y-14">
            {experience.map((r) => (
              <RoleRow role={r} />
            ))}
          </ol>
          <a href={person.resume} {...newTab} class={`${primaryButton} mt-10`}>
            Download résumé (PDF)
          </a>
        </Section>

        <Section id="writing" title="Writing">
          {posts.length === 0 ? (
            <p class="text-muted-foreground">Nothing published yet.</p>
          ) : (
            <ul>
              {posts.map((post) => (
                <WritingRow post={post} locale={locale} timeZone={timeZone} />
              ))}
            </ul>
          )}
          <a
            href="/blog"
            class="mt-6 inline-flex h-11 items-center font-medium text-primary no-underline hover:underline"
          >
            All writing
          </a>
        </Section>

        <Section id="contact" title="Contact">
          <p class="max-w-prose text-lg leading-relaxed text-muted-foreground">
            Email is the best way to reach me. I'm in {person.location}.
          </p>
          <a
            href={`mailto:${person.email}`}
            class="contact-link mt-6 inline-block break-all text-[clamp(1.5rem,5vw,3rem)] font-bold leading-tight text-foreground no-underline [font-stretch:118%]"
          >
            {person.email}
          </a>
          <ul class="mt-6 flex flex-wrap gap-x-6" aria-label="Elsewhere">
            <li>
              <a href={person.resume} {...newTab} class={textLink}>
                Résumé (PDF)
                <OutArrow />
              </a>
            </li>
            {socials.map((s) => (
              <li>
                <a href={s.href} {...newTab} class={textLink}>
                  {s.name}
                  <OutArrow />
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
    {railScript}
  </>
);
