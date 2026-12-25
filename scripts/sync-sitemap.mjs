import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const OFFICIAL_SITE_URL = 'https://www.unitvportal.com.br';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const MAIN_STATIC_ROUTES = [
  { path: '/', defaultLastmod: '2026-11-04', changefreq: 'weekly', priority: '1.0' },
  { path: '/teste-gratis', defaultLastmod: '2026-11-04', changefreq: 'weekly', priority: '0.9' },
  { path: '/planos', defaultLastmod: '2026-12-25', changefreq: 'weekly', priority: '0.9' },
  { path: '/planos/mensal', defaultLastmod: '2026-12-25', changefreq: 'weekly', priority: '0.9' },
  { path: '/planos/trimestral', defaultLastmod: '2026-12-25', changefreq: 'weekly', priority: '0.9' },
  { path: '/planos/semestral', defaultLastmod: '2026-12-25', changefreq: 'weekly', priority: '0.9' },
  { path: '/planos/anual', defaultLastmod: '2026-12-25', changefreq: 'weekly', priority: '0.9' },
  { path: '/avaliacoes', defaultLastmod: '2026-11-04', changefreq: 'weekly', priority: '0.8' },
  { path: '/como-funciona', defaultLastmod: '2026-11-04', changefreq: 'monthly', priority: '0.8' },
  { path: '/como-instalar', defaultLastmod: '2026-11-04', changefreq: 'monthly', priority: '0.9' },
  { path: '/dispositivos-compativeis', defaultLastmod: '2026-11-04', changefreq: 'monthly', priority: '0.8' },
  { path: '/duvidas-frequentes', defaultLastmod: '2026-11-04', changefreq: 'monthly', priority: '0.8' },
  { path: '/blog', defaultLastmod: '2026-11-04', changefreq: 'weekly', priority: '0.8' },
];

const LEGAL_STATIC_ROUTES = [
  { path: '/contato', defaultLastmod: '2026-11-04', changefreq: 'yearly', priority: '0.5' },
  { path: '/politica-de-privacidade', defaultLastmod: '2026-11-04', changefreq: 'yearly', priority: '0.4' },
  { path: '/termos-de-uso', defaultLastmod: '2026-11-04', changefreq: 'yearly', priority: '0.4' },
];

/**
 * Escapes characters reserved in XML text nodes.
 * @param {string} value
 * @returns {string}
 */
function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Skips comments and returns the next non-comment index, or -1 if not at a comment.
 * @param {string} source
 * @param {number} index
 * @returns {number}
 */
function skipComment(source, index) {
  if (source[index] === '/' && source[index + 1] === '/') {
    const nl = source.indexOf('\n', index + 2);
    return nl === -1 ? source.length : nl + 1;
  }
  if (source[index] === '/' && source[index + 1] === '*') {
    const end = source.indexOf('*/', index + 2);
    return end === -1 ? source.length : end + 2;
  }
  return -1;
}

/**
 * Reads a single-quoted, double-quoted, or backtick string literal starting at `index`.
 * @param {string} source
 * @param {number} index
 * @returns {{ value: string, end: number }}
 */
function readStringLiteral(source, index) {
  const quote = source[index];
  let i = index + 1;
  let value = '';
  while (i < source.length) {
    const ch = source[i];
    if (ch === '\\') {
      if (i + 1 < source.length) {
        value += source[i + 1];
        i += 2;
        continue;
      }
      i += 1;
      break;
    }
    if (ch === quote) {
      return { value, end: i + 1 };
    }
    value += ch;
    i += 1;
  }
  return { value, end: i };
}

/**
 * Extracts top-level string fields from a single BlogPost object literal string.
 * Ignores nested objects/arrays (like `sections` or `faqSnippet`) and comments.
 * @param {string} objSource
 * @param {Set<string>} targetKeys
 * @returns {Record<string, string>}
 */
function extractTopLevelStringFields(objSource, targetKeys) {
  /** @type {Record<string, string>} */
  const fields = {};
  let braceDepth = 0;
  let bracketDepth = 0;
  let i = 0;

  while (i < objSource.length) {
    const commentEnd = skipComment(objSource, i);
    if (commentEnd !== -1) {
      i = commentEnd;
      continue;
    }

    const ch = objSource[i];

    if (ch === "'" || ch === '"' || ch === '`') {
      const str = readStringLiteral(objSource, i);
      i = str.end;
      continue;
    }

    if (ch === '{') {
      braceDepth += 1;
      i += 1;
      continue;
    }
    if (ch === '}') {
      braceDepth -= 1;
      i += 1;
      continue;
    }
    if (ch === '[') {
      bracketDepth += 1;
      i += 1;
      continue;
    }
    if (ch === ']') {
      bracketDepth -= 1;
      i += 1;
      continue;
    }

    if (braceDepth === 1 && bracketDepth === 0 && /[A-Za-z_$]/.test(ch)) {
      let keyEnd = i + 1;
      while (keyEnd < objSource.length && /[A-Za-z0-9_$]/.test(objSource[keyEnd])) {
        keyEnd += 1;
      }
      const key = objSource.slice(i, keyEnd);

      let cursor = keyEnd;
      while (cursor < objSource.length) {
        const wsComment = skipComment(objSource, cursor);
        if (wsComment !== -1) {
          cursor = wsComment;
          continue;
        }
        if (/\s/.test(objSource[cursor])) {
          cursor += 1;
          continue;
        }
        break;
      }

      if (targetKeys.has(key) && objSource[cursor] === ':') {
        cursor += 1;
        while (cursor < objSource.length) {
          const valComment = skipComment(objSource, cursor);
          if (valComment !== -1) {
            cursor = valComment;
            continue;
          }
          if (/\s/.test(objSource[cursor])) {
            cursor += 1;
            continue;
          }
          break;
        }
        if (objSource[cursor] === "'" || objSource[cursor] === '"' || objSource[cursor] === '`') {
          const lit = readStringLiteral(objSource, cursor);
          fields[key] = lit.value.trim();
          i = lit.end;
          continue;
        }
      }

      i = keyEnd;
      continue;
    }

    i += 1;
  }

  return fields;
}

/**
 * Extracts all blog post slugs and dates directly from `src/data/blogPosts.ts`.
 * @param {string} source
 * @returns {Array<{ id: string, slug: string, lastmod: string, order: number }>}
 */
export function extractBlogPostsFromSource(source) {
  const declMatch = /export\s+const\s+BLOG_POSTS\b[^=]*=\s*\[/.exec(source);
  if (!declMatch) {
    throw new Error('Nao foi possivel localizar "export const BLOG_POSTS = [" em src/data/blogPosts.ts.');
  }

  const arrayStart = declMatch.index + declMatch[0].length - 1;
  const targetKeys = new Set(['id', 'slug', 'publishedAt', 'updatedAt']);
  const today = new Date().toISOString().slice(0, 10);

  let bracketDepth = 0;
  let braceDepth = 0;
  let currentObjStart = -1;
  let i = arrayStart;
  const rawObjects = [];

  while (i < source.length) {
    const commentEnd = skipComment(source, i);
    if (commentEnd !== -1) {
      i = commentEnd;
      continue;
    }

    const ch = source[i];
    if (ch === "'" || ch === '"' || ch === '`') {
      const str = readStringLiteral(source, i);
      i = str.end;
      continue;
    }

    if (ch === '[') {
      bracketDepth += 1;
    } else if (ch === ']') {
      bracketDepth -= 1;
      if (bracketDepth === 0) {
        break;
      }
    } else if (ch === '{') {
      if (bracketDepth === 1 && braceDepth === 0) {
        currentObjStart = i;
      }
      braceDepth += 1;
    } else if (ch === '}') {
      braceDepth -= 1;
      if (bracketDepth === 1 && braceDepth === 0 && currentObjStart !== -1) {
        rawObjects.push(source.slice(currentObjStart, i + 1));
        currentObjStart = -1;
      }
    }

    i += 1;
  }

  const seenSlugs = new Set();
  const posts = [];

  for (let idx = 0; idx < rawObjects.length; idx += 1) {
    const fields = extractTopLevelStringFields(rawObjects[idx], targetKeys);
    const slug = (fields.slug || '').replace(/^\/+|\/+$/g, '');
    if (!slug || seenSlugs.has(slug)) {
      continue;
    }
    seenSlugs.add(slug);

    const lastmod = DATE_RE.test(fields.updatedAt || '')
      ? fields.updatedAt
      : DATE_RE.test(fields.publishedAt || '')
        ? fields.publishedAt
        : today;

    posts.push({
      id: fields.id || String(idx + 1),
      slug,
      lastmod,
      order: idx,
    });
  }

  // Organize blog entries by most recently updated first (tie-breaking by newest entry first)
  posts.sort((a, b) => {
    if (b.lastmod !== a.lastmod) {
      return b.lastmod.localeCompare(a.lastmod);
    }
    const idA = Number.parseInt(a.id, 10);
    const idB = Number.parseInt(b.id, 10);
    if (Number.isFinite(idA) && Number.isFinite(idB) && idA !== idB) {
      return idB - idA;
    }
    return b.order - a.order;
  });

  return posts;
}

/**
 * Reads existing static route lastmod values from public/sitemap.xml so manual updates are preserved.
 * @param {string} xml
 * @returns {Map<string, string>}
 */
function readExistingLastmods(xml) {
  const map = new Map();
  const re = /<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g;
  let match;
  while ((match = re.exec(xml)) !== null) {
    const loc = match[1].trim();
    const lastmod = match[2].trim();
    if (DATE_RE.test(lastmod)) {
      map.set(loc, lastmod);
    }
  }
  return map;
}

/**
 * Formats a single XML `<url>` entry.
 * @param {{ loc: string, lastmod: string, changefreq: string, priority: string }} entry
 * @returns {string}
 */
function formatUrlEntry({ loc, lastmod, changefreq, priority }) {
  return [
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
    `    <changefreq>${escapeXml(changefreq)}</changefreq>`,
    `    <priority>${escapeXml(priority)}</priority>`,
    '  </url>',
  ].join('\n');
}

/**
 * Synchronizes `public/sitemap.xml` with all static routes and all blog articles in `src/data/blogPosts.ts`.
 * @param {{ rootDir?: string, write?: boolean }} [options]
 * @returns {{ changed: boolean, xml: string, totalUrls: number, blogCount: number, latestBlogDate: string }}
 */
export function syncSitemap(options = {}) {
  const rootDir = options.rootDir || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const write = options.write !== false;

  const blogPostsPath = path.join(rootDir, 'src', 'data', 'blogPosts.ts');
  const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');

  const blogSource = fs.readFileSync(blogPostsPath, 'utf8');
  const blogPosts = extractBlogPostsFromSource(blogSource);

  if (blogPosts.length === 0) {
    throw new Error('Nenhum artigo encontrado em src/data/blogPosts.ts. Sitemap mantido sem alteracoes.');
  }

  const existingXml = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
  const existingLastmods = readExistingLastmods(existingXml);
  const latestBlogDate = blogPosts[0].lastmod;

  const pickStaticLastmod = (route) => {
    const fullUrl = `${OFFICIAL_SITE_URL}${route.path}`;
    const existing = existingLastmods.get(fullUrl);
    let resolved = existing && existing > route.defaultLastmod ? existing : route.defaultLastmod;
    if (route.path === '/blog' && latestBlogDate > resolved) {
      resolved = latestBlogDate;
    }
    return resolved;
  };

  const mainEntries = MAIN_STATIC_ROUTES.map((route) =>
    formatUrlEntry({
      loc: `${OFFICIAL_SITE_URL}${route.path}`,
      lastmod: pickStaticLastmod(route),
      changefreq: route.changefreq,
      priority: route.priority,
    })
  );

  const blogEntries = blogPosts.map((post) =>
    formatUrlEntry({
      loc: `${OFFICIAL_SITE_URL}/blog/${encodeURIComponent(post.slug)}`,
      lastmod: post.lastmod,
      changefreq: 'monthly',
      priority: '0.7',
    })
  );

  const legalEntries = LEGAL_STATIC_ROUTES.map((route) =>
    formatUrlEntry({
      loc: `${OFFICIAL_SITE_URL}${route.path}`,
      lastmod: pickStaticLastmod(route),
      changefreq: route.changefreq,
      priority: route.priority,
    })
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <!-- Páginas Principais e Comerciais -->',
    ...mainEntries,
    '',
    '  <!-- Artigos Estratégicos do Blog (Cauda Longa SEO - Mais recentes primeiro) -->',
    ...blogEntries,
    '',
    '  <!-- Páginas Institucionais e Legais (LGPD) -->',
    ...legalEntries,
    '</urlset>',
    '',
  ].join('\n');

  const changed = existingXml !== xml;
  if (write && changed) {
    fs.mkdirSync(path.dirname(sitemapPath), { recursive: true });
    fs.writeFileSync(sitemapPath, xml, 'utf8');
  }

  return {
    changed,
    xml,
    totalUrls: mainEntries.length + blogEntries.length + legalEntries.length,
    blogCount: blogEntries.length,
    latestBlogDate,
  };
}

const isCli =
  typeof process.argv[1] === 'string' &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCli) {
  const result = syncSitemap();
  const status = result.changed ? 'atualizado' : 'ja estava sincronizado';
  console.log(
    `[sitemap] public/sitemap.xml ${status} (${result.totalUrls} URLs no total, ${result.blogCount} artigos do blog, mais recente: ${result.latestBlogDate}).`
  );
}
