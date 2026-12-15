import { FEATURED } from "./projects";
import { SITE_URL, homePath, pagePath, projectPath, type Route } from "./routes";
import type { Lang } from "./pathLang";

/**
 * JSON-LD of each page: who the site is about and which profiles are the same
 * person. Every statement is also written on the site; nothing is added for
 * machines only. Read at build time only (entry-server.tsx).
 */
const PERSON_ID = `${SITE_URL}/#loic-bouxirot`;
const SITE_ID = `${SITE_URL}/#website`;

const school = (name: string) => ({ "@type": "CollegeOrUniversity", name });

const person = (fr: boolean) => ({
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Loïc Bouxirot",
  givenName: "Loïc",
  familyName: "Bouxirot",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/portfolio/portrait-960.webp`,
  jobTitle: fr ? "Ingénieur IA" : "AI engineer",
  description: fr
    ? "Ingénieur IA de formation, aujourd'hui à HEC Paris en product management, à la recherche d'un poste de Forward Deployed Engineer."
    : "An AI engineer by training, now at HEC Paris in product management, looking for a Forward Deployed Engineer role.",
  affiliation: school("HEC Paris"),
  alumniOf: [school("Imperial College London"), school("IMT Nord Europe")],
  sameAs: [
    "https://www.linkedin.com/in/loic-bouxirot",
    "https://github.com/loic-123",
    "https://www.strava.com/athletes/lbouxirot",
  ],
});

interface Page {
  route: Route;
  lang: Lang;
  url: string;
  /** Name of the page, without the site's. */
  name: string;
  description: string;
  image: string;
}

export function structuredData({ route, lang, url, name, description, image }: Page): object | null {
  if (route.view === "notfound") return null;
  const fr = lang === "fr";
  const abs = (path: string) => `${SITE_URL}${path}`;
  const page = {
    "@id": url,
    url,
    name,
    description,
    inLanguage: lang,
    isPartOf: { "@id": SITE_ID },
  };
  const graph: object[] = [
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: `${SITE_URL}/`,
      name: "Loïc Bouxirot",
      inLanguage: ["fr", "en"],
      publisher: { "@id": PERSON_ID },
    },
    person(fr),
  ];

  // Home > section > page. The last item is the page itself.
  const trail: [string, string][] = [[fr ? "Accueil" : "Home", abs(homePath(lang))]];
  const projects: [string, string] = [fr ? "Projets" : "Projects", abs(pagePath("projects", lang))];

  if (route.view === "home") {
    graph.push({ "@type": "WebPage", ...page, about: { "@id": PERSON_ID } });
  } else if (route.view === "about") {
    graph.push({ "@type": "ProfilePage", ...page, mainEntity: { "@id": PERSON_ID } });
  } else if (route.view === "projects") {
    graph.push({
      "@type": "CollectionPage",
      ...page,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: FEATURED.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: fr ? p.title : (p.titleEn ?? p.title),
          url: abs(projectPath(p.slug, undefined, lang)),
        })),
      },
    });
  } else if (route.view === "project") {
    trail.push(projects);
    if (route.sub) {
      const parent = FEATURED.find((p) => p.slug === route.slug)!;
      trail.push([fr ? parent.title : (parent.titleEn ?? parent.title), abs(projectPath(route.slug, undefined, lang))]);
    }
    graph.push({
      "@type": "WebPage",
      ...page,
      mainEntity: { "@type": "CreativeWork", name, description, image: abs(image), creator: { "@id": PERSON_ID } },
    });
  } else {
    if (route.view === "experience") trail.push([fr ? "Parcours" : "Background", abs(pagePath("journey", lang))]);
    graph.push({ "@type": "WebPage", ...page, about: { "@id": PERSON_ID } });
  }

  if (route.view !== "home") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [...trail, [name, url]].map(([label, item], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: label,
        item,
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
