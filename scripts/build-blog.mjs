// Generates the static blog pages from Markdown drafts.
//   node scripts/build-blog.mjs [drafts-dir]
// Reads every <drafts-dir>/*.md (default: blog-borradores/) with a front matter block
// (slug, title, meta_title, meta_description, fecha, autor, categoria) and writes, at the repo root:
//   blog-<slug>.html  -> served at /blog/<slug> (see public/.htaccess)
//   blog.html         -> served at /blog (list of articles, newest first)
//   digitalizacion.html (home): the "From the blog" strip between the blog:latest markers
// Only drafts with "estado: publicado" in their front matter are published; anything else in the folder
// (drafts pending review, notes such as TEMAS.md) is skipped with a message.
// The generated HTML is committed; the drafts folder is not.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DRAFTS = resolve(ROOT, process.argv[2] || "blog-borradores");
const SITE = "https://cauce-ia.es";
const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmtDate = iso => { const [y, m, d] = iso.split("-").map(Number); return `${d} de ${MONTHS[m - 1]} de ${y}`; };

function parseFrontMatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error("missing front matter");
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].replace(/^"(.*)"$/, "$1");
  }
  return { meta, body: m[2] };
}

// Inline Markdown: **bold** and [text](url). Site-relative and cauce-ia.es links stay in the tab.
function inline(text) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
      const external = /^https?:\/\//.test(url) && !url.startsWith(SITE);
      return `<a href="${url}"${external ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
    });
}

// Block Markdown subset used by the drafts: #/## headings, paragraphs, ordered and unordered lists, ---.
// A paragraph whose first line is entirely bold and has more lines is a question + answer (FAQ).
function markdown(body) {
  const blocks = body.trim().split(/\r?\n\s*\r?\n/);
  const out = [];
  let h1 = null;
  for (const block of blocks) {
    const lines = block.split(/\r?\n/);
    if (/^# /.test(block)) { h1 = block.slice(2).trim(); continue; }
    if (/^## /.test(block)) { out.push(`<h2>${inline(block.slice(3).trim())}</h2>`); continue; }
    if (/^---\s*$/.test(block)) { out.push("<hr>"); continue; }
    if (lines.every(l => /^\d+\.\s/.test(l))) {
      out.push("<ol>\n" + lines.map(l => `  <li>${inline(l.replace(/^\d+\.\s+/, ""))}</li>`).join("\n") + "\n</ol>");
      continue;
    }
    if (lines.every(l => /^[-*]\s/.test(l))) {
      out.push("<ul>\n" + lines.map(l => `  <li>${inline(l.replace(/^[-*]\s+/, ""))}</li>`).join("\n") + "\n</ul>");
      continue;
    }
    const q = lines[0].match(/^\*\*(.+)\*\*$/);
    if (q && lines.length > 1) {
      out.push(`<h3>${inline(q[1])}</h3>\n<p>${inline(lines.slice(1).join(" "))}</p>`);
      continue;
    }
    out.push(`<p>${inline(lines.join(" "))}</p>`);
  }
  return { h1, html: out.join("\n") };
}

const LOGO = `<svg viewBox="0 0 88 64" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="6"><path d="M6 10 C30 10 30 32 54 32" stroke="#0F766E"/><path d="M6 32 L54 32" stroke="#0F766E"/><path d="M6 54 C30 54 30 32 54 32" stroke="#0F766E"/><path d="M54 32 L70 32" stroke="#B45309"/></g><circle cx="76" cy="32" r="7" fill="#B45309"/></svg>`;

const STYLE = `<style>
  .blog-hero{background:var(--brand-deep);color:var(--on-brand);padding:64px 0 56px;}
  .blog-hero .wrap{max-width:820px;}
  .blog-hero .kicker{display:inline-block;text-transform:uppercase;font-size:12.5px;font-weight:600;letter-spacing:1.2px;color:var(--brand-light);margin-bottom:12px;text-decoration:none;}
  .blog-hero h1{font-size:clamp(30px,4.4vw,46px);line-height:1.12;margin:0 0 16px;letter-spacing:-0.8px;font-weight:600;}
  .blog-hero p{color:var(--on-brand-muted);font-size:17px;margin:0;}
  .byline{display:flex;flex-wrap:wrap;gap:6px 14px;color:var(--on-brand-muted);font-size:14.5px;}
  .byline a{color:var(--on-brand);font-weight:600;}
  .article{max-width:820px;margin:0 auto;padding:48px 24px 64px;font-size:17px;line-height:1.7;}
  .article h2{font-size:clamp(22px,2.6vw,28px);line-height:1.25;margin:44px 0 12px;font-weight:600;letter-spacing:-0.3px;}
  .article h3{font-size:18px;margin:26px 0 6px;font-weight:600;}
  .article p{margin:0 0 16px;}
  .article h3 + p{margin-top:0;}
  .article ol,.article ul{margin:0 0 18px;padding-left:24px;}
  .article li{margin-bottom:8px;}
  .article a{color:var(--brand);font-weight:600;}
  .article strong{color:var(--ink);}
  .article hr{border:none;border-top:1px solid var(--border);margin:40px 0 28px;}
  .related{margin-top:40px;background:var(--surface-alt);border:1px solid var(--border);border-radius:var(--r-lg);padding:20px 24px;font-size:15.5px;}
  .related a{color:var(--brand);font-weight:600;}
  .post-list{max-width:820px;margin:0 auto;padding:48px 24px 72px;display:flex;flex-direction:column;gap:18px;}
  .post-card{display:block;background:var(--white);border:1px solid var(--border);border-radius:var(--r-lg);padding:26px 24px;text-decoration:none;color:var(--ink);transition:border-color .15s;}
  .post-card:hover{border-color:var(--brand);}
  .post-card .meta{font-size:13.5px;color:var(--ink-muted);margin-bottom:6px;}
  .post-card .meta b{color:var(--brand);font-weight:600;}
  .post-card h2{font-size:21px;line-height:1.3;margin:0 0 8px;font-weight:600;}
  .post-card p{margin:0 0 12px;color:var(--ink-muted);font-size:15.5px;}
  .post-card .more{color:var(--brand);font-weight:600;font-size:15px;}
  @media (max-width:600px){
    .blog-hero{padding:48px 0 40px;}
    .byline .sep{display:none;}
    .byline{flex-direction:column;gap:2px;}
    .article{padding:36px 16px 48px;font-size:16.5px;}
    .post-list{padding:36px 16px 56px;}
  }
</style>`;

function page({ title, description, canonical, ogImage, ogType, jsonld, main }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<!-- Generated by scripts/build-blog.mjs from the Markdown draft; edit the draft and regenerate. -->
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="es" href="${canonical}">
<link rel="alternate" hreflang="x-default" href="${canonical}">
<link rel="alternate" type="application/rss+xml" title="Blog de Cauce IA" href="${SITE}/blog/feed.xml">
<link rel="icon" type="image/svg+xml" href="/brand/cauce-ia-simbolo.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/brand/favicon-32.png">
<link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">
<meta name="theme-color" content="#134E4A">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Cauce IA">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="es_ES">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${JSON.stringify(jsonld, null, 2)}
</script>
<link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/space-grotesk-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/cauce.css?v=20261227">
<script defer src="/js/cauce-site.js?v=20261228"></script>
${STYLE}
</head>
<body>

<header class="nav">
  <div class="nav-inner">
    <a class="brand" href="/" aria-label="Cauce IA, inicio">
      ${LOGO}
      <span class="wordmark">cauce <b>IA</b></span>
    </a>
    <nav class="links">
      <div class="nav-drop">
        <button type="button" aria-haspopup="true">Servicios</button>
        <div class="nav-drop-menu"><div class="inner">
          <a href="/">Consultoría de procesos e IA</a>
          <a href="/agentes-ia">Agentes de IA</a>
          <a href="/business-central">Business Central</a>
          <a href="/gestion-documental-iso">Gestión documental ISO</a>
        </div></div>
      </div>
      <a href="/blog">Blog</a>
      <a href="/#contacto">Contacto</a>
    </nav>
    <div class="nav-right">
      <a class="pill-link" href="/equipo">Equipo</a>
    </div>
  </div>
</header>

<main>
${main}
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="footer-brand">
      <a class="brand" href="/" aria-label="Cauce IA, inicio">
        ${LOGO}
        <span class="wordmark">cauce <b>IA</b></span>
      </a>
    </div>
    <div>Procesos que fluyen. IA con criterio.</div>
    <div class="footer-links">
      <a href="/">Inicio</a>
      <a href="/agentes-ia">Agentes de IA</a>
      <a href="/business-central">Business Central</a>
      <a href="/gestion-documental-iso">Gestión documental ISO</a>
      <a href="/blog">Blog</a>
      <a href="/equipo">Equipo</a>
      <a href="mailto:ramiro.santamaria.alvarez@gmail.com">ramiro.santamaria.alvarez@gmail.com</a>
      <a href="/aviso-legal">Aviso legal</a>
      <a href="/privacidad">Privacidad</a>
    </div>
    <div class="legal-owner">© 2026 Cauce IA, nombre comercial de Ramiro Santamaría Álvarez.</div>
  </div>
</footer>

</body>
</html>
`;
}

const PUBLISHER = {
  "@type": "Organization",
  name: "Cauce IA",
  url: `${SITE}/`,
  logo: { "@type": "ImageObject", url: `${SITE}/brand/apple-touch-icon.png` },
};
// Authors with a team page on the site.
const AUTHORS = { "Ramiro Santamaría": { url: `${SITE}/equipo`, path: "/equipo" } };
// Related service page per category, linked from the end of each article.
const RELATED = {
  "Business Central": { path: "/business-central", text: "Desarrollo AL y agentes de IA para Business Central" },
};

const posts = readdirSync(DRAFTS).filter(f => f.endsWith(".md")).map(f => {
  const src = readFileSync(join(DRAFTS, f), "utf8");
  if (!/^---\r?\n/.test(src)) { console.log("skip", f, "(no front matter)"); return null; }
  const { meta, body } = parseFrontMatter(src);
  if (meta.estado !== "publicado") { console.log("skip", f, "(estado: " + (meta.estado || "sin estado") + ")"); return null; }
  for (const k of ["slug", "title", "meta_title", "meta_description", "fecha", "autor"]) {
    if (!meta[k]) throw new Error(`${f}: missing ${k}`);
  }
  return { ...meta, ...markdown(body) };
}).filter(Boolean).sort((a, b) => b.fecha.localeCompare(a.fecha));

for (const p of posts) {
  const url = `${SITE}/blog/${p.slug}`;
  const author = AUTHORS[p.autor];
  const related = RELATED[p.categoria];
  const ogImage = `${SITE}/brand/og-blog-${p.slug}.png`;
  const jsonld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.meta_description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: ogImage,
    datePublished: p.fecha,
    dateModified: p.fecha,
    inLanguage: "es",
    ...(p.categoria ? { articleSection: p.categoria } : {}),
    author: { "@type": "Person", name: p.autor, ...(author ? { url: author.url } : {}) },
    publisher: PUBLISHER,
    isPartOf: { "@type": "Blog", name: "Blog de Cauce IA", url: `${SITE}/blog` },
  };
  const main = `<section class="blog-hero on-dark">
  <div class="wrap">
    <a class="kicker" href="/blog">Blog${p.categoria ? ` · ${esc(p.categoria)}` : ""}</a>
    <h1>${inline(p.h1 || p.title)}</h1>
    <div class="byline">
      <span>Por ${author ? `<a href="${author.path}">${esc(p.autor)}</a>` : esc(p.autor)}</span>
      <span class="sep" aria-hidden="true">·</span>
      <time datetime="${p.fecha}">${fmtDate(p.fecha)}</time>
    </div>
  </div>
</section>

<article class="article">
${p.html}
${related ? `<p class="related">Más sobre este tema: <a href="${related.path}">${related.text} →</a></p>` : ""}
</article>`;
  writeFileSync(join(ROOT, `blog-${p.slug}.html`), page({
    title: p.meta_title, description: p.meta_description, canonical: url, ogImage, ogType: "article", jsonld, main,
  }));
  console.log("wrote", `blog-${p.slug}.html`, "->", `/blog/${p.slug}`);
}

const listJsonld = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Blog de Cauce IA",
  url: `${SITE}/blog`,
  inLanguage: "es",
  publisher: PUBLISHER,
  blogPost: posts.map(p => ({
    "@type": "BlogPosting",
    headline: p.title,
    url: `${SITE}/blog/${p.slug}`,
    datePublished: p.fecha,
    author: { "@type": "Person", name: p.autor },
  })),
};
const listMain = `<section class="blog-hero on-dark">
  <div class="wrap">
    <div class="kicker">Blog</div>
    <h1>Blog de Cauce IA</h1>
    <p>Automatización de procesos, agentes de IA y Business Central contados con casos reales.</p>
  </div>
</section>

<div class="post-list">
${posts.map(p => `  <a class="post-card" href="/blog/${p.slug}">
    <div class="meta"><time datetime="${p.fecha}">${fmtDate(p.fecha)}</time>${p.categoria ? ` · <b>${esc(p.categoria)}</b>` : ""}</div>
    <h2>${esc(p.title)}</h2>
    <p>${esc(p.meta_description)}</p>
    <span class="more">Leer artículo →</span>
  </a>`).join("\n")}
</div>`;
writeFileSync(join(ROOT, "blog.html"), page({
  title: "Blog sobre IA, automatización y Business Central | Cauce IA",
  description: "Artículos sobre automatización de procesos, agentes de IA y Microsoft Dynamics 365 Business Central para pymes en España, con casos reales y sin humo.",
  canonical: `${SITE}/blog`,
  ogImage: `${SITE}/brand/og-blog.png`,
  ogType: "website",
  jsonld: listJsonld,
  main: listMain,
}));
console.log("wrote blog.html ->", "/blog", `(${posts.length} posts)`);

// RSS feed, so readers and aggregators can follow the blog.
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Blog de Cauce IA</title>
  <link>${SITE}/blog</link>
  <atom:link href="${SITE}/blog/feed.xml" rel="self" type="application/rss+xml"/>
  <description>Automatización de procesos, agentes de IA y Business Central para pymes.</description>
  <language>es</language>
${posts.map(p => `  <item>
    <title>${esc(p.title)}</title>
    <link>${SITE}/blog/${p.slug}</link>
    <guid>${SITE}/blog/${p.slug}</guid>
    <pubDate>${new Date(p.fecha + "T09:00:00Z").toUTCString()}</pubDate>
    <description>${esc(p.meta_description)}</description>
  </item>`).join("\n")}
</channel>
</rss>
`;
writeFileSync(join(ROOT, "public", "blog-feed.xml"), rss);
console.log("wrote public/blog-feed.xml -> /blog/feed.xml");

// "From the blog" strip on the home page (digitalizacion.html), between the blog:latest markers, so new
// articles are linked from the home page and crawlers find them without the sitemap.
const HOME = join(ROOT, "digitalizacion.html");
const START = "<!-- blog:latest:start -->";
const END = "<!-- blog:latest:end -->";
const homeRaw = readFileSync(HOME, "utf8");
const crlf = homeRaw.includes("\r\n");
const home = homeRaw.replace(/\r\n/g, "\n");
const from = home.indexOf(START);
const to = home.indexOf(END);
if (from === -1 || to < from) throw new Error("digitalizacion.html: blog:latest markers not found");
const latest = posts.slice(0, 3);
const strip = `${START}
<section class="blog-section" id="blog">
  <div class="wrap">
    <div class="section-head">
      <div class="kicker" data-i18n="blog.kicker">Del blog</div>
      <h2 data-i18n="blog.h2">Casos y guías prácticas</h2>
    </div>
    <div class="blog-grid">
${latest.map(p => `      <a class="blog-card" href="/blog/${p.slug}">
        <div class="meta"><time datetime="${p.fecha}">${fmtDate(p.fecha)}</time>${p.categoria ? ` · ${esc(p.categoria)}` : ""}</div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.meta_description)}</p>
        <span class="go">Leer artículo →</span>
      </a>`).join("\n")}
    </div>
    <p class="blog-more"><a href="/blog" data-i18n="blog.more">Ver todos los artículos →</a></p>
  </div>
</section>
${END}`;
const updated = home.slice(0, from) + strip + home.slice(to + END.length);
writeFileSync(HOME, crlf ? updated.replace(/\n/g, "\r\n") : updated);
console.log("updated digitalizacion.html: latest", latest.length, "post(s)");
