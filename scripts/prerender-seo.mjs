import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(projectRoot, 'dist');
const sourceIndexPath = path.join(distRoot, 'index.html');
const routeSource = fs.readFileSync(path.join(projectRoot, 'src/components/RouteSEO.jsx'), 'utf8');
const objects = routeSource.match(/const routeSEO = (\{[\s\S]*?\});\s*\n\s*const aliases = (\{[\s\S]*?\});/);

if (!objects) throw new Error('Could not read SEO route metadata from RouteSEO.jsx');

const routeSEO = vm.runInNewContext(`(${objects[1]})`);
const aliases = vm.runInNewContext(`(${objects[2]})`);
const baseHtml = fs.readFileSync(sourceIndexPath, 'utf8');
const outputDir = path.join(distRoot, 'seo-heads');
const site = 'https://flytowardsdigitalinnovation.com';

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

const socialImageFor = (route, configuredImage) => {
    if (configuredImage) return configuredImage;
    const images = {
        '/': '/home_page_header_1772538651078.png',
        '/web-development': '/web_development_hero_cyber_1772536127131.webp',
        '/whatsapp-api': '/whatsapp_api_hero_emerald_1772536424875.webp',
        '/seo': '/Digital%20Marketing%20%26%20SEO.webp',
        '/social-media-marketing': '/Digital%20Marketing%20%26%20SEO.webp',
        '/blog': '/blog_editorial_concept_strategic_1772536568037.png',
        '/blog/how-to-grow-your-business-online': '/blog_editorial_concept_strategic_1772536568037.png',
        '/service': '/service%20market.webp',
        '/services/custom-software-development': '/custom-software-dev.jpg',
        '/services/enterprise-software-development': '/enterprise-software-dev.jpg',
        '/services/web-application-development': '/web-app-dev.jpg',
        '/services/mobile-app-development': '/mobile-app-dev.jpg',
        '/services/saas-development': '/saas-dev.jpg',
    };
    return `${site}${images[route] || '/logo.webp'}`;
};

const replaceMeta = (html, attribute, name, replacement) => {
    const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matcher = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${escapedName}["'])[^>]*>`, 'i');
    return matcher.test(html) ? html.replace(matcher, replacement) : html.replace('</head>', `    ${replacement}\n</head>`);
};

const buildHtml = (entry, route) => {
    const [title, description, canonicalPath, noindex = false, image] = entry;
    const canonical = `${site}${canonicalPath}`;
    const socialImage = socialImageFor(route, image);
    let html = baseHtml.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title data-rh="true">${escapeHtml(title)}</title>`);
    html = replaceMeta(html, 'name', 'description', `<meta name="description" content="${escapeHtml(description)}" data-rh="true" />`);
    html = replaceMeta(html, 'name', 'robots', `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}" data-rh="true" />`);
    html = replaceMeta(html, 'property', 'og:title', `<meta property="og:title" content="${escapeHtml(title)}" data-rh="true" />`);
    html = replaceMeta(html, 'property', 'og:description', `<meta property="og:description" content="${escapeHtml(description)}" data-rh="true" />`);
    html = replaceMeta(html, 'property', 'og:url', `<meta property="og:url" content="${escapeHtml(canonical)}" data-rh="true" />`);
    html = replaceMeta(html, 'property', 'og:image', `<meta property="og:image" content="${escapeHtml(socialImage)}" data-rh="true" />`);
    html = replaceMeta(html, 'name', 'twitter:card', '<meta name="twitter:card" content="summary_large_image" data-rh="true" />');
    html = replaceMeta(html, 'name', 'twitter:title', `<meta name="twitter:title" content="${escapeHtml(title)}" data-rh="true" />`);
    html = replaceMeta(html, 'name', 'twitter:description', `<meta name="twitter:description" content="${escapeHtml(description)}" data-rh="true" />`);
    html = replaceMeta(html, 'name', 'twitter:image', `<meta name="twitter:image" content="${escapeHtml(socialImage)}" data-rh="true" />`);

    const canonicalTag = `<link rel="canonical" href="${escapeHtml(canonical)}" data-rh="true" />`;
    const canonicalMatcher = /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i;
    html = canonicalMatcher.test(html) ? html.replace(canonicalMatcher, canonicalTag) : html.replace('</head>', `    ${canonicalTag}\n</head>`);
    return html;
};

fs.mkdirSync(outputDir, { recursive: true });
const routes = new Map();
for (const [route, entry] of Object.entries(routeSEO)) {
    if (route !== '/') routes.set(route.replace(/\/$/, ''), entry);
}
for (const [alias, target] of Object.entries(aliases)) {
    const entry = routeSEO[target];
    const normalizedAlias = alias.replace(/\/$/, '');
    if (entry && normalizedAlias !== '/') routes.set(normalizedAlias, entry);
}

const rewrites = [...routes.entries()]
    .sort(([left], [right]) => right.length - left.length)
    .map(([route, entry]) => {
        const fileName = route.slice(1).replaceAll('/', '--');
        fs.writeFileSync(path.join(outputDir, `${fileName}.html`), buildHtml(entry, route), 'utf8');
        return `  RewriteRule ^${route.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/?$ /seo-heads/${fileName}.html [L]`;
    });

const htaccessPath = path.join(distRoot, '.htaccess');
let htaccess = fs.readFileSync(htaccessPath, 'utf8');
const generatedStart = '# SEO_HEAD_REWRITES_START';
const generatedEnd = '# SEO_HEAD_REWRITES_END';
const block = `${generatedStart}\n${rewrites.join('\n')}\n${generatedEnd}\n\n`;
if (htaccess.includes(generatedStart) && htaccess.includes(generatedEnd)) {
    htaccess = htaccess.replace(new RegExp(`${generatedStart}[\\s\\S]*?${generatedEnd}\\s*`), block);
} else {
    htaccess = htaccess.replace(/\n\s*# If the requested filename exists as a file or directory/, `\n\n${block}# If the requested filename exists as a file or directory`);
}
fs.writeFileSync(htaccessPath, htaccess, 'utf8');
console.log(`Generated ${routes.size} route metadata snapshots.`);

