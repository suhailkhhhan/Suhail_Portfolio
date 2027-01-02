import { DEFAULT_PORTFOLIO_CONFIG } from "../src/data/defaultConfig";

export const site = "https://suhailkhhhan.github.io/Suhail_Portfolio";

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export type SeoPage = {
  path: string;
  title: string;
  description: string;
  updated: string;
  html: string;
  jsonLd?: object;
};

const cfg = DEFAULT_PORTFOLIO_CONFIG;

const experienceHtml = cfg.experience
  .map((exp) => {
    const pillarsHtml = exp.pillars.length
      ? `<ul>${exp.pillars
          .map(
            (p) =>
              `<li><strong>${esc(p.title)}</strong> (${esc(p.tag)}): ${esc(p.description)}</li>`
          )
          .join("")}</ul>`
      : "";
    const bulletsHtml = exp.highlights.length
      ? `<ul>${exp.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>`
      : "";
    return `<article><h3>${esc(exp.organization)} — ${esc(exp.role)} (${esc(exp.period)})</h3><p>${esc(exp.summary)}</p>${pillarsHtml}${bulletsHtml}</article>`;
  })
  .join("\n");

const projectsHtml = cfg.projects
  .map(
    (proj) =>
      `<article><h3>${esc(proj.title)}</h3><p>${esc(proj.summary)}</p><p>Stack: ${esc(proj.techStack.join(", "))}</p><p>Impact: ${esc(proj.impactOutcome)}</p><p><a href="${esc(proj.codeUrl)}">Repository</a></p></article>`
  )
  .join("\n");

const skillsHtml = cfg.skillGroups
  .map(
    (g) =>
      `<div><h3>${esc(g.title)}</h3><p>${esc(g.items.join(", "))}</p></div>`
  )
  .join("\n");

export const pages: SeoPage[] = [
  {
    path: "/",
    title: cfg.site.pageTitle,
    description:
      "Suhail Khan is a Data Analyst & Software Engineer building Python + Playwright OTA scraping pipelines, SQL & Power BI analytics dashboards, and Java / Spring Boot systems.",
    updated: "2027-01-02",
    html: `
      <h1>Suhail Khan — Data Analyst &amp; Software Engineer</h1>
      <p>${esc(cfg.hero.summary)}</p>
      <section>
        <h2>Experience</h2>
        ${experienceHtml}
      </section>
      <section>
        <h2>Projects</h2>
        ${projectsHtml}
      </section>
      <section>
        <h2>Technical Skills</h2>
        ${skillsHtml}
      </section>
      <section>
        <h2>Contact Suhail Khan</h2>
        <p>Email: <a href="mailto:${esc(cfg.contact.email)}">${esc(cfg.contact.email)}</a></p>
        <p>LinkedIn: <a href="${esc(cfg.contact.linkedinUrl)}">${esc(cfg.contact.linkedinUrl)}</a></p>
        <p>GitHub: <a href="${esc(cfg.contact.githubUrl)}">${esc(cfg.contact.githubUrl)}</a></p>
      </section>
    `,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Suhail Khan",
      jobTitle: "Data Analyst & Software Engineer",
      url: `${site}/`,
      email: `mailto:${cfg.contact.email}`,
      image: `${site}/${cfg.hero.portraitUrl}`,
      sameAs: [cfg.contact.linkedinUrl, cfg.contact.githubUrl],
      knowsAbout: [
        "Data Analysis",
        "Python",
        "SQL",
        "MySQL",
        "PostgreSQL",
        "Power BI",
        "DAX",
        "Playwright",
        "Web Scraping",
        "Java",
        "Spring Boot",
      ],
    },
  },
];
