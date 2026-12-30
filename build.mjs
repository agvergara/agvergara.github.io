import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import * as c from './src/content.mjs';
import * as art from './src/map.mjs';

const OUT = 'docs';
const LANGS = ['en', 'es'];
const PATHS = {
  home: { en: '/', es: '/es/' },
  about: { en: '/about', es: '/es/sobre-mi' },
  contact: { en: '/contact', es: '/es/contacto' },
  privacy: { en: '/privacy', es: '/es/privacidad' },
};
const { site, ui } = c;
const theme = readFileSync('src/theme.js', 'utf8');
const css = readFileSync('src/style.css', 'utf8');
// Browsers keep the old styles for ten minutes: a new address makes them load the ones of this version.
const version = createHash('sha256').update(css).digest('hex').slice(0, 8);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const rich = (s) => esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
const para = (s) => {
  const button = s.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  return button ? `<p class="links"><a class="main" href="${button[2]}">${esc(button[1])}</a></p>` : `<p>${rich(s)}</p>`;
};
const file = (path) => (path.endsWith('/') ? `${path}index.html` : `${path}.html`);
const md = (path) => (path.endsWith('/') ? `${path}index.md` : `${path}.md`);

const written = [];
function write(path, text) {
  const to = join(OUT, path);
  mkdirSync(dirname(to), { recursive: true });
  writeFileSync(to, text);
  written.push(path);
}

function layout(l, key, { title, description, body, data }) {
  const path = PATHS[key]?.[l] ?? '/404';
  const other = l === 'en' ? 'es' : 'en';
  const nav = ['home', 'about', 'contact'].map((k) => {
    const text = k === 'home' ? ui.home[l] : c.pages[k].title[l];
    return `<a href="${PATHS[k][l]}"${k === key ? ' aria-current="page"' : ''}>${text}</a>`;
  });
  const alternates = PATHS[key]
    ? `<link rel="canonical" href="${site}${path}">
${LANGS.map((x) => `<link rel="alternate" hreflang="${x}" href="${site}${PATHS[key][x]}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${site}${PATHS[key].en}">
<link rel="alternate" type="text/markdown" href="${site}${md(path)}">`
    : '<meta name="robots" content="noindex">';
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${c.name}">
<meta name="is-agentic-site-type" content="content">
${alternates}
<meta property="og:type" content="${key === 'home' ? 'profile' : 'website'}">
<meta property="og:site_name" content="${c.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site}${path}">
<meta property="og:locale" content="${l === 'en' ? 'en_GB' : 'es_ES'}">
<meta property="og:image" content="${site}/og-${l}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ui.mapAlt[l])}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f3f5f4" media="(prefers-color-scheme: light)" data-for="light">
<meta name="theme-color" content="#0f1e22" media="(prefers-color-scheme: dark)" data-for="dark">
<script>try { if (localStorage.theme) document.documentElement.dataset.theme = localStorage.theme; } catch {}</script>
<link rel="icon" href="/icon.png" type="image/png">
<link rel="preload" href="/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/jersey10.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css?v=${version}">
${data ? `<script type="application/ld+json">${JSON.stringify(data)}</script>` : ''}
</head>
<body>
<a class="skip" href="#content">${ui.skip[l]}</a>
<header class="wrap"><nav aria-label="${l === 'en' ? 'Main' : 'Principal'}">${nav.join('')}<span class="tools"><a href="${PATHS[key]?.[other] ?? PATHS.home[other]}" lang="${other}" hreflang="${other}">${ui.other[l]}</a><button class="sky" type="button" aria-label="${ui.dark[l]}" hidden></button></span></nav></header>
<script>${theme}</script>
<main id="content" class="wrap">
${body}
</main>
<footer class="wrap"><ul>
<li><a href="${c.links.linkedin}">LinkedIn</a></li>
<li><a href="${c.links.github}">GitHub</a></li>
<li><a href="${PATHS.privacy[l]}">${c.pages.privacy.title[l]}</a></li>
${PATHS[key] ? `<li><a href="${md(path)}">${ui.markdown[l]}</a></li>` : ''}
</ul></footer>
</body>
</html>
`;
}

const spot = ({ x, y }) => `style="--x:${x};--y:${y}"`;
const view = (id) => `<span class="view" ${spot(art.PLACES[id])}></span>`;
const map = (l) => `<div class="map" role="group" aria-label="${ui.mapLabel[l]}">
${['day', 'night'].map((x) => `<img class="by-${x}" src="/map-${x}.png" width="${art.WIDTH}" height="${art.HEIGHT}" alt="${esc(ui.mapAlt[l])}">`).join('')}
${Object.entries(art.PLACES).map(([id, p]) => `<a href="#${id}" ${spot(p)}><b>${p.name} <span>${p.year}</span></b></a>`).join('\n')}
<div class="rider"></div>
</div>`;

const website = { '@type': 'WebSite', '@id': `${site}/#website`, name: c.name, url: `${site}/`, inLanguage: LANGS };

const person = (l) => ({
  '@type': 'Person',
  '@id': `${site}/#person`,
  name: c.name,
  alternateName: 'Antonio Gomez Vergara',
  url: `${site}/`,
  description: c.intro.description[l],
  jobTitle: 'Senior Software Engineer',
  worksFor: { '@type': 'Organization', name: 'Reveni' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Rey Juan Carlos' },
  address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
  knowsLanguage: ['es', 'en'],
  knowsAbout: ['Python', 'Kotlin', 'TypeScript', 'AWS', 'Backend', 'AI agents', 'Model Context Protocol', 'LLM evaluation', 'Machine learning'],
  sameAs: [c.links.linkedin, c.links.github],
});

function home(l) {
  const jobs = c.jobs.map(
    (j) => `<li class="row" id="${j.id}">
<p class="side-note">${j.dates[l]}</p>
<div><div class="who">${view(j.id)}<div><h3>${j.company}</h3><p>${j.role[l]}</p></div></div>
${j.steps ? `<ol class="track">${j.steps.map(([y, s]) => `<li><span>${y}</span>${s}</li>`).join('')}<li class="end"><span>${j.end}</span></li></ol>` : ''}
<ul>${j.points.map((p) => `<li>${rich(p[l])}</li>`).join('')}</ul>
${j.link ? `<p class="more"><a href="${j.link[0]}">${j.link[1][l]}</a></p>` : ''}</div>
</li>`,
  );
  const projects = c.projects.map(
    (p) => `<li class="row plain">
<p class="side-note">${p.stack}</p>
<div><h3>${p.name}</h3><div class="prose"><p>${esc(p.text[l])}</p><p>${esc(p.decision[l])}</p></div>
<p class="more">${p.url ? `<a href="${p.url}" aria-label="${ui.open[l]}: ${p.name}">${ui.open[l]}</a>` : ''}${p.code ? `<a href="${p.code}" aria-label="${ui.code[l]}: ${p.name}">${ui.code[l]}</a>` : ''}</p></div>
</li>`,
  );
  const s = ui.sections;
  const prose = (list) => `<div class="prose">${list.map((p) => `<p>${rich(p[l])}</p>`).join('')}</div>`;
  const body = `<div class="hero">
<div>
<h1>${c.name}</h1>
<p class="role">${c.intro.role[l]} ${c.intro.place[l]}.</p>
<p class="lead">${c.intro.lead[l]}</p>
<ul class="links"><li><a class="main" href="${c.links.linkedin}">${ui.write[l]}</a></li><li><a href="${c.links.github}">GitHub</a></li></ul>
</div>
<ul class="figures">${c.figures.map((f) => `<li><a href="#${f.job}"><b>${esc(f.value[l]).replace('→', '<i>→</i>')}</b> <span>${f.text[l]}</span></a></li>`).join('')}</ul>
<figure>${map(l)}<figcaption>${ui.map[l]}</figcaption></figure>
</div>
<section aria-labelledby="about"><h2 id="about">${s.about[l]}</h2>${prose(c.aboutHome)}</section>
<section aria-labelledby="work"><h2 id="work">${s.work[l]}</h2><ol class="rows">${jobs.join('')}</ol></section>
<section aria-labelledby="projects"><h2 id="projects">${s.projects[l]}</h2><ul class="rows">${projects.join('')}</ul>
<h3 class="more-title">${s.more[l]}</h3><dl class="facts">${c.moreProjects.map((p) => `<div><dt><a href="${p.code}" aria-label="${ui.code[l]}: ${p.name}">${p.name}</a></dt><dd>${esc(p.text[l])}<span>${p.stack}</span></dd></div>`).join('')}</dl></section>
<section aria-labelledby="skills"><h2 id="skills">${s.skills[l]}</h2><dl class="facts">${c.skills.map(([k, v]) => `<div><dt>${k[l]}</dt><dd>${v[l] ?? v}</dd></div>`).join('')}</dl></section>
<section aria-labelledby="studies"><h2 id="studies">${s.studies[l]}</h2><dl class="facts studies">${c.studies.map(([y, k, w, id]) => `<div${id ? ` id="${id}"` : ''}><dt>${y[l]}</dt><dd>${k[l]}<span>${w}</span></dd></div>`).join('')}<div id="languages"><dt>${s.languages[l]}</dt><dd>${c.languages[l]}</dd></div></dl></section>
<section aria-labelledby="outside"><h2 id="outside">${s.outside[l]}</h2>${prose(c.outside)}</section>`;
  const title = `${c.name} | Senior Backend & AI Engineer`;
  write(
    file(PATHS.home[l]).slice(1),
    layout(l, 'home', {
      title,
      description: c.intro.description[l],
      body,
      data: {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: site + PATHS.home[l],
        inLanguage: l,
        dateModified: c.updated,
        isPartOf: website,
        mainEntity: person(l),
      },
    }),
  );
  markdown(l, 'home', title, c.intro.description[l], `${c.intro.role[l]} ${c.intro.place[l]}.

${c.intro.lead[l]}

${c.figures.map((f) => `- **${f.value[l]}** ${f.text[l]}`).join('\n')}

[${ui.write[l]}](${c.links.linkedin}) · [GitHub](${c.links.github})

## ${s.about[l]}

${c.aboutHome.map((p) => p[l]).join('\n\n')}

## ${s.work[l]}

${c.jobs.map((j) => `### ${j.company}

${j.role[l]}. ${j.dates[l]}.

${[...(j.steps ? [j.steps.map(([y, x]) => `${x} (${y})`).join(', ')] : []), ...j.points.map((p) => p[l]), ...(j.link ? [`[${j.link[1][l]}](${j.link[0]})`] : [])].map((p) => `- ${p}`).join('\n')}`).join('\n\n')}

## ${s.projects[l]}

${c.projects.map((p) => `### ${p.name}

${p.text[l]} ${p.decision[l]} ${p.stack}. ${[p.url && `[${ui.open[l]}](${p.url})`, p.code && `[${ui.code[l]}](${p.code})`].filter(Boolean).join('. ')}.`).join('\n\n')}

### ${s.more[l]}

${c.moreProjects.map((p) => `- [${p.name}](${p.code}): ${p.text[l]} ${p.stack}.`).join('\n')}

## ${s.skills[l]}

${c.skills.map(([k, v]) => `- ${k[l]}: ${v[l] ?? v}`).join('\n')}

## ${s.studies[l]}

${c.studies.map(([y, k, w]) => `- ${y[l]}: ${k[l]}, ${w}`).join('\n')}
- ${s.languages[l]}: ${c.languages[l]}

## ${s.outside[l]}

${c.outside.map((p) => p[l]).join('\n\n')}`);
}

function markdown(l, key, title, description, body) {
  const path = PATHS[key][l];
  write(md(path).slice(1), `---
title: "${title}"
description: "${description}"
url: ${site}${path}
lang: ${l}
updated: ${c.updated}
---

# ${key === 'home' ? c.name : c.pages[key].title[l]}

${body}
`);
}

const summary = (text) => {
  const plain = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  return plain.length <= 158 ? plain : `${plain.slice(0, 155).replace(/\s+\S*$/, '')}…`;
};

function simple(l, key) {
  const page = c.pages[key];
  const title = `${page.title[l]} | ${c.name}`;
  const description = summary(page.body[0][l]);
  write(
    file(PATHS[key][l]).slice(1),
    layout(l, key, {
      title,
      description,
      body: `<article class="page"><h1>${page.title[l]}</h1><div class="prose">${page.body.map((p) => para(p[l])).join('')}</div><p class="after"><a href="${PATHS.home[l]}">${ui.back[l]}</a></p></article>`,
      data: {
        '@context': 'https://schema.org',
        '@type': { about: 'AboutPage', contact: 'ContactPage', privacy: 'WebPage' }[key],
        name: page.title[l],
        url: site + PATHS[key][l],
        inLanguage: l,
        dateModified: c.updated,
        isPartOf: website,
        about: person(l),
      },
    }),
  );
  markdown(l, key, title, description, page.body.map((p) => p[l]).join('\n\n'));
}

rmSync(OUT, { recursive: true, force: true });
for (const l of LANGS) {
  home(l);
  for (const key of ['about', 'contact', 'privacy']) simple(l, key);
}

write(
  '404.html',
  layout('en', '404', {
    title: `Page not found | ${c.name}`,
    description: 'This page does not exist.',
    body: `<article class="page"><h1>You are off the map</h1><div class="prose"><p>There is no page at this address. It may have moved, or the link may be wrong.</p><p lang="es">No hay ninguna página en esta dirección. Puede que se haya movido o que el enlace esté mal.</p></div><p class="after"><a href="/">Back to the map</a></p><p><a href="/es/" lang="es">Volver al mapa</a></p></article>`,
  }),
);

const skill = `---
name: antonio-gomez-vergara-profile
description: Answer questions about Antonio Gómez Vergara's work history, skills, projects and studies from his own site. Use when someone asks who he is, what he has worked on, whether he fits a role, or how to contact him.
---

# Antonio Gómez Vergara: profile

1. Read ${site}/index.md (English) or ${site}/es/index.md (Spanish). It holds the whole profile: experience, projects, skills, education and languages.
2. To contact him, read ${site}/contact.md. He uses LinkedIn; the site publishes no email address.
3. Only state what those pages say. If something is not there, such as salary, availability or personal details, say it is not published.
`;
write('.well-known/agent-skills/antonio-gomez-vergara-profile/SKILL.md', skill);
write(
  '.well-known/agent-skills/index.json',
  `${JSON.stringify(
    {
      $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
      skills: [
        {
          name: 'antonio-gomez-vergara-profile',
          type: 'skill-md',
          description: skill.match(/description: (.+)/)[1],
          url: `${site}/.well-known/agent-skills/antonio-gomez-vergara-profile/SKILL.md`,
          digest: `sha256:${createHash('sha256').update(skill).digest('hex')}`,
        },
      ],
    },
    null,
    2,
  )}\n`,
);

write(
  'llms.txt',
  `# ${c.name}

> ${c.intro.description.en}

This is a small personal site. Every page also exists as Markdown at the address below.

## When to use this site

- To find out what Antonio has worked on, with which technologies and when.
- To check his side projects and where their source code is.
- To know how to contact him: LinkedIn, no email address is published.

## Pages

${Object.keys(PATHS).map((k) => `- [${k === 'home' ? 'Profile' : c.pages[k].title.en}](${site}${md(PATHS[k].en)}): ${{ home: 'experience, projects, skills, education and languages', about: 'who he is and what he likes', contact: 'how to reach him', privacy: 'what this site collects, which is nothing' }[k]}`).join('\n')}

## En español

${Object.keys(PATHS).map((k) => `- [${k === 'home' ? 'Perfil' : c.pages[k].title.es}](${site}${md(PATHS[k].es)})`).join('\n')}
`,
);

write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.values(PATHS)
  .flatMap((p) =>
    LANGS.map(
      (l) => `<url><loc>${site}${p[l]}</loc><lastmod>${c.updated}</lastmod>${LANGS.map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${site}${p[x]}"/>`).join('')}</url>`,
    ),
  )
  .join('\n')}
</urlset>
`,
);
write('.nojekyll', '');
const world = art.map();
write('map-day.png', world.png(art.day));
write('map-night.png', world.png(art.night));
write('rider.png', art.rider().png(art.day));
write('icon.png', art.icon().png(art.day, 16));
write('sky.png', art.sky().png(art.day));
write('style.css', css.replace(/:root\[data-theme='dark'\] \{[^}]+\}/, (dark) => `${dark}\n\n@media (prefers-color-scheme: dark) {\n${dark.replace("[data-theme='dark']", ':not([data-theme])')}\n}`));
for (const f of ['archivo.woff2', 'jersey10.woff2', 'jersey20.woff2', 'fonts-LICENSE.txt', 'og-en.png', 'og-es.png']) copyFileSync(`src/${f}`, `${OUT}/${f}`);
console.log(`${written.length} files in ${OUT}/`);
