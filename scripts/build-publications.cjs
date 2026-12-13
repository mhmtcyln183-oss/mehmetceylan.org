// Writes the four "All publications" pages from one record list.
// Run from anywhere: node scripts/build-publications.cjs, then quarto render.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const domain = 'https://mehmetceylan.org';

const MC = 'Mehmet Ceylan';
const INTJCES = 'Uluslararası Güncel Eğitim Araştırmaları Dergisi';
const dp = (id, lang = 'en') => `https://dergipark.org.tr/${lang}/download/article-file/${id}`;

// access: open (verified open), free (free PDF, no licence stated), closed, unknown
const articles = [
  { year: 2026, authors: ['Buğra Akay', 'Kübra Altunsoy', MC, 'Nurettin Göksu Çini', 'Fatih Yaşartürk'],
    title: 'Üniversite Öğrencilerinin Serbest Zaman Sıkılma Algılarının Mutluluk Düzeylerine Etkisi', tl: 'tr',
    journal: 'International Journal of Health, Exercise, and Sport Sciences', ref: '3(3), 1444–1457',
    doi: '10.5281/zenodo.23856836', access: 'open', full: 'https://www.ijoss.org/Archive/v3-i3/ijoss-Volume3-issue3-31.pdf' },
  { year: 2026, authors: ['Nurettin Göksu Çini', MC],
    title: 'The Dark Side of Combat Sports: Exploring Narcissism and Aggression',
    journal: 'Deviant Behavior', ref: '47(11), 2089–2103', online: 2025,
    doi: '10.1080/01639625.2025.2516633', access: 'closed' },
  { year: 2026, authors: [MC, 'Kevser Ceylan', 'Oğuzhan Yoncalık'],
    title: 'The adaptation and validation of the Achievement Emotions Questionnaire for Physical Education-Elementary School',
    journal: 'International Journal of Assessment Tools in Education', ref: '13(3), 674–688',
    doi: '10.21449/ijate.1730488', access: 'open', full: dp(5005173), osf: '85q9w', summary: true },
  { year: 2026, authors: [MC, 'Ünal Karlı'],
    title: 'The effect of locus of control on achievement emotions in physical education: The role of achievement motive',
    journal: 'Learning and Motivation', ref: '95, 102300',
    doi: '10.1016/j.lmot.2026.102300', access: 'closed', osf: 'jq6aw' },
  { year: 2026, authors: ['İsmail Aydın', 'Buğra Akay', MC, 'Fatih Yaşartürk'],
    title: 'The impact of perceived parental influence on adolescents’ motivation and future exercise intentions in regular physical activity',
    journal: 'Humanities and Social Sciences Communications', ref: '13(1), 774',
    doi: '10.1057/s41599-026-07285-x', access: 'open', full: 'https://www.nature.com/articles/s41599-026-07285-x' },

  { year: 2025, authors: ['Buğra Akay', MC, 'Sinan Ayan', 'Hakan Dündar', 'Atilla Altun'],
    title: 'Trends in the Research of Children and Play',
    journal: 'International Electronic Journal of Elementary Education', ref: '17(5), 690–706',
    doi: '10.26822/iejee.2025.408', access: 'open', full: 'https://iejee.com/index.php/IEJEE/article/download/2513/739/11150' },
  { year: 2025, authors: [MC, 'Nurettin Göksu Çini', 'Buğra Akay', 'Sevim Handan Yılmaz', 'Narelle Eather'],
    title: 'The effect of variety-support in physical education on participation: the serial mediation role of enjoyment and motivation',
    alt: 'Beden eğitiminde çeşitlilik desteğinin katılım üzerindeki etkisi: zevk ve motivasyonun seri aracılık rolü',
    journal: 'Education and Science', ref: '50(223), 141–159',
    doi: '10.15390/ES.2025.2575', access: 'open', full: 'https://educationandscience.ted.org.tr/article/view/2575' },
  { year: 2025, authors: ['Nurettin Göksu Çini', 'Buğra Akay', MC, 'Fatih Yaşartürk'],
    title: 'The Brief Aggression Questionnaire: Turkish Validity and Reliability Study',
    journal: 'International Journal of Disabilities Sports and Health Sciences', ref: '8(1), 1–11',
    doi: '10.33438/ijdshs.1521204', access: 'open', full: dp(4092464) },
  { year: 2025, authors: [MC, 'Kelly L. Simonton'],
    title: 'Students’ Perceived Value and Emotions in Turkish Physical Education: Testing Moderation by Gender and Sports Involvement',
    journal: 'International Journal of Physical Activity and Health', ref: '4(1), 2',
    doi: '10.18122/ijpah.4.1.2.boisestate', access: 'open', full: 'https://scholarworks.boisestate.edu/ijpah/vol4/iss1/2/' },

  { year: 2024, authors: [MC, 'Ünal Karlı'],
    title: 'Adaptation of the Achievement Emotions Questionnaire for Physical Education (AEQ-PE) to the Turkish Language',
    journal: 'Journal of Sport Sciences Research', ref: '9(2), 132–148',
    doi: '10.25307/jssr.1416025', access: 'open', full: 'https://dergipark.org.tr/en/pub/jssr/article/1416025' },
  { year: 2024, authors: ['İsmail Aydın', 'Fatih Yaşartürk', 'Buğra Akay', 'Serdar Solmaz', MC],
    title: 'Turkish Adaptation of Leisure Motivation Scale: A Sample of Turkish Adolescents Participating in Regularly Physical Activity',
    journal: 'Research in Sport Education and Sciences', ref: '26(2), 51–65',
    doi: '10.62425/rses.1460045', access: 'open', full: dp(3826869) },

  { year: 2023, authors: ['Fatih Yaşartürk', MC, 'Buğra Akay'],
    title: 'Serbest Zaman İlgileniminin İş Tatmini Üzerindeki Etkisi: İdari Personeller Üzerine Bir Araştırma', tl: 'tr',
    journal: 'Mediterranean Journal of Sport Science', ref: '6(1-Cumhuriyet’in 100. Yılı Özel Sayısı), 79–96',
    doi: '10.38021/asbid.1311046', access: 'open', full: dp(3194481, 'tr') },

  { year: 2022, authors: ['Sinan Sayan', 'Buğra Akay', MC, 'Rüstem Orhan'],
    title: 'Beden Eğitimi Öğretmeni Adayları İçin Özel Öğretim Yöntemleri Öz-Yeterlik Ölçeği: Geliştirme ve Güvenirlik Çalışması', tl: 'tr',
    journal: INTJCES, jl: 'tr', ref: '8(2), 624–635', access: 'free',
    record: 'https://dergipark.org.tr/en/pub/intjces/article/1179243', full: dp(2667262) },
  { year: 2022, authors: [MC, 'Buğra Akay'],
    title: 'Milli Sporcuların Zaman Kullanım Stilleri ve Uyku Davranış Düzeylerinin İncelenmesi', tl: 'tr',
    journal: INTJCES, jl: 'tr', ref: '8(1), 164–181', access: 'free',
    record: 'https://dergipark.org.tr/en/pub/intjces/article/1053566', full: dp(2175492) },
  { year: 2022, authors: ['Buğra Akay', MC, 'Sibel Arslan'],
    title: 'THE RELATIONSHIP BETWEEN: LEISURE PREFERENCES AND PROBLEM SOLVING SKILLS OF UNIVERSITY STUDENTS',
    journal: 'Uluslararası Hakemli Beşeri ve Akademik Bilimler Dergisi', jl: 'tr', ref: '28, 27–47',
    doi: '10.17368/uhbab.2022.28.03', access: 'unknown' },
];

const langs = {
  en: { dir: '', code: 'en', locale: 'en_US', skip: 'Skip to main content', langNav: 'Site language', mainNav: 'Main navigation',
    nav: ['Home', 'Research', 'Publications', 'Resources', 'About'],
    title: 'All publications', desc: 'Journal articles, a book chapter and a master’s thesis by Mehmet Ceylan, listed by year.',
    intro: 'Journal articles are listed by year. Titles appear in their published language.',
    articles: 'Journal articles', chapter: 'Book chapter', thesis: 'Master’s thesis',
    open: 'Open access', free: 'Free full text', closed: 'Subscription access', unknown: 'Full-text access not verified',
    full: 'Full text', doi: 'DOI', record: 'Journal record', osf: 'Data and materials on OSF', summary: 'Article summary (English)',
    online: (y) => `Published online ${y}`, inBook: 'In', ed: 'Ed. Selim Asan', pages: 'pp.', book: 'Book DOI',
    advisor: 'Advisor: Ünal Karlı', uni: 'Bolu Abant İzzet Baysal University' },
  tr: { dir: 'tr', code: 'tr', locale: 'tr_TR', skip: 'Ana içeriğe geç', langNav: 'Site dili', mainNav: 'Ana menü',
    nav: ['Ana sayfa', 'Araştırma', 'Yayınlar', 'Kaynaklar', 'Hakkımda'],
    title: 'Tüm yayınlar', desc: 'Mehmet Ceylan’ın yıllara göre dergi makaleleri, kitap bölümü ve yüksek lisans tezi.',
    intro: 'Dergi makaleleri yıllara göre sıralanmıştır. Başlıklar yayımlandıkları dilde verilmiştir.',
    articles: 'Dergi makaleleri', chapter: 'Kitap bölümü', thesis: 'Yüksek lisans tezi',
    open: 'Açık erişim', free: 'Ücretsiz tam metin', closed: 'Abonelikle erişim', unknown: 'Tam metin erişimi doğrulanamadı',
    full: 'Tam metin', doi: 'DOI', record: 'Dergi kaydı', osf: 'OSF’de veri ve materyaller', summary: 'Makale özeti (İngilizce)',
    online: (y) => `Çevrim içi yayın: ${y}`, inBook: 'Kitap:', ed: 'Ed. Selim Asan', pages: 'ss.', book: 'Kitap DOI’si',
    advisor: 'Danışman: Ünal Karlı', uni: 'Bolu Abant İzzet Baysal Üniversitesi' },
  es: { dir: 'es', code: 'es', locale: 'es_ES', skip: 'Ir al contenido principal', langNav: 'Idioma del sitio', mainNav: 'Navegación principal',
    nav: ['Inicio', 'Investigación', 'Publicaciones', 'Recursos', 'Sobre mí'],
    title: 'Todas las publicaciones', desc: 'Artículos de revista, capítulo de libro y tesis de maestría de Mehmet Ceylan, por año.',
    intro: 'Los artículos se ordenan por año. Los títulos aparecen en el idioma en que se publicaron.',
    articles: 'Artículos de revista', chapter: 'Capítulo de libro', thesis: 'Tesis de maestría',
    open: 'Acceso abierto', free: 'Texto completo gratuito', closed: 'Acceso por suscripción', unknown: 'Acceso al texto completo sin verificar',
    full: 'Texto completo', doi: 'DOI', record: 'Ficha en la revista', osf: 'Datos y materiales en OSF', summary: 'Resumen del artículo (en inglés)',
    online: (y) => `Publicado en línea en ${y}`, inBook: 'En', ed: 'Ed. Selim Asan', pages: 'pp.', book: 'DOI del libro',
    advisor: 'Dirección: Ünal Karlı', uni: 'Universidad Bolu Abant İzzet Baysal' },
  zh: { dir: 'zh', code: 'zh-Hans', locale: 'zh_CN', skip: '跳转到主要内容', langNav: '网站语言', mainNav: '主导航',
    nav: ['首页', '研究', '论文', '资源', '关于我'],
    title: '全部论文', desc: 'Mehmet Ceylan 的期刊论文、图书章节和硕士学位论文，按年份排列。',
    intro: '期刊论文按年份排列，标题保留发表时使用的语言。',
    articles: '期刊论文', chapter: '图书章节', thesis: '硕士学位论文',
    open: '开放获取', free: '可免费阅读全文', closed: '订阅访问', unknown: '全文访问方式未能核实',
    full: '全文', doi: 'DOI', record: '期刊页面', osf: 'OSF 上的数据与材料', summary: '论文通俗摘要（英文）',
    online: (y) => `${y} 年在线发表`, inBook: '收录于', ed: '主编：Selim Asan', pages: '页码', book: '图书 DOI',
    advisor: '导师：Ünal Karlı', uni: '博卢阿班特·伊泽特·拜萨尔大学' },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const route = (l) => (l.dir ? `/${l.dir}/publications/` : '/publications/');
const link = (href, text, extra = '') => `<a href="${href}"${extra}>${text}</a>`;

function entry({ meta, title, tl = 'en', alt, venue, status, links }) {
  return `        <article class="secondary-publication publication-record">
          <p class="publication-meta">${meta}</p>
          <h3 lang="${tl}">${esc(title)}</h3>${alt ? `\n          <p class="publication-alt" lang="tr">${esc(alt)}</p>` : ''}
          <p>${venue}</p>
          <div class="actions">${status ? `<span class="access">${status}</span>` : ''}${links.join('')}</div>
        </article>`;
}

function page(key) {
  const l = langs[key];
  const up = l.dir ? '../../' : '../'; // site root from this page
  const home = fs.readFileSync(path.join(root, l.dir, 'index.qmd'), 'utf8');
  const footer = home.slice(home.indexOf('<footer class="site-footer">'), home.indexOf('</footer>') + 9);

  const switcher = Object.entries(langs).map(([k, o]) => {
    const href = k === key ? './' : `${up}${o.dir ? o.dir + '/' : ''}publications/`;
    const label = { en: ['EN', 'EN · English'], tr: ['TR', 'TR · Türkçe'], es: ['ES', 'ES · Español'], zh: ['中文', '中文 · 简体中文'] }[k];
    return `        <li><a href="${href}" lang="${o.code}" hreflang="${o.code}" aria-label="${label[1]}"${k === key ? ' aria-current="true"' : ''}>${label[0]}</a></li>`;
  }).join('\n');

  const record = (a) => {
    const links = [];
    if (a.doi) links.push(link(`https://doi.org/${a.doi}`, `${l.doi}: ${a.doi}`));
    if (a.record) links.push(link(a.record, l.record));
    if (a.full) links.push(link(a.full, l.full));
    if (a.osf) links.push(link(`https://osf.io/${a.osf}/`, l.osf));
    if (a.summary) links.push(link(`${up}publications/aeq-pe-elementary/`, l.summary, ' hreflang="en"'));
    return entry({
      meta: a.authors.join(', '), title: a.title, tl: a.tl, alt: a.alt,
      venue: `<span lang="${a.jl || 'en'}">${esc(a.journal)}</span>, ${a.ref}, ${a.year}.${a.online ? ` ${l.online(a.online)}.` : ''}`,
      status: l[a.access], links,
    });
  };

  const years = [...new Set(articles.map((a) => a.year))].sort((a, b) => b - a);
  const groups = years.map((y) => `      <h3 class="year" id="y${y}">${y}</h3>
      <div class="section-list">
${articles.filter((a) => a.year === y).map(record).join('\n')}
      </div>`).join('\n');

  const chapter = entry({
    meta: `${MC}, Kübra Altunsoy`, title: 'Obezite ile Mücadelede Fiziksel Aktivite ve Beden Eğitiminin Rolü', tl: 'tr',
    venue: `${l.inBook} <span lang="tr">Spor Bilimlerinde Yenilikçi Yaklaşımlar ve Uygulamalar</span> (${l.ed}), ${l.pages} 123–142. BİDGE Yayınları, 2024. ISBN 978-625-372-388-0.`,
    links: [link('https://doi.org/10.70269/P5GXW81WUJ9Q', `${l.book}: 10.70269/P5GXW81WUJ9Q`)],
  });
  const thesis = entry({
    meta: MC, title: 'Denetim odağının beden eğitiminde oluşan başarı duygularına etkisi: Başarı güdüsü ve öğretmen desteğinin rolleri', tl: 'tr',
    venue: `${l.uni}, 2023. ${l.advisor}.`, links: [],
  }).replace('\n          <div class="actions"></div>', '');

  const titles = `${l.title} | Mehmet Ceylan`;
  const qmd = `---
title: '${titles.replace(/'/g, "''")}'
description: '${l.desc.replace(/'/g, "''")}'
lang: "${l.code}"
format:
  html:
    include-in-header: "${up}_includes/head-publications-${key}.html"
---

\`\`\`{=html}
<a class="skip" href="#main">${l.skip}</a>
<header class="site-header">
  <div class="wrap masthead">
    <a class="brand" href="../">Mehmet Ceylan</a>
    <nav class="lang" aria-label="${l.langNav}">
      <ul>
${switcher}
      </ul>
    </nav>
    <nav class="site-nav" aria-label="${l.mainNav}">
      <ul>
        <li class="nav-home"><a href="../">${l.nav[0]}</a></li>
        <li><a href="../#research">${l.nav[1]}</a></li>
        <li><a href="./" aria-current="page">${l.nav[2]}</a></li>
        <li><a href="../#resources">${l.nav[3]}</a></li>
        <li><a href="../#about">${l.nav[4]}</a></li>
      </ul>
    </nav>
  </div>
</header>
<main id="main" tabindex="-1">
  <div class="wrap section-layout publications-page">
    <h1>${l.title}</h1>
    <p class="page-intro">${l.intro}</p>
    <section aria-labelledby="h-articles">
      <h2 id="h-articles">${l.articles}</h2>
${groups}
    </section>
    <section aria-labelledby="h-chapter">
      <h2 id="h-chapter">${l.chapter}</h2>
      <div class="section-list">
${chapter}
      </div>
    </section>
    <section aria-labelledby="h-thesis">
      <h2 id="h-thesis">${l.thesis}</h2>
      <div class="section-list">
${thesis}
      </div>
    </section>
  </div>
</main>
${footer}
\`\`\`
`;

  const alternates = Object.values(langs).map((o) => `<link rel="alternate" hreflang="${o.code}" href="${domain}${route(o)}">`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${domain}/publications/">`).join('\n');
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${domain}${route(l)}#webpage`,
    url: `${domain}${route(l)}`, inLanguage: l.code, name: l.title, author: { '@id': `${domain}/#person` } };
  const head = `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titles}</title>
<meta name="description" content="${l.desc}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${domain}${route(l)}">
${alternates}
<meta property="og:title" content="${titles}">
<meta property="og:description" content="${l.desc}">
<meta property="og:url" content="${domain}${route(l)}">
<meta property="og:locale" content="${l.locale}">
<meta property="og:image" content="${domain}/assets/social/card-default.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}assets/icons/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${up}assets/icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${up}assets/icons/apple-touch-icon.png">
<script type="application/ld+json">
${JSON.stringify(ld)}
</script>
<link rel="stylesheet" href="${up}assets/site.css">
`;

  const dir = path.join(root, l.dir, 'publications');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.qmd'), qmd);
  fs.writeFileSync(path.join(root, '_includes', `head-publications-${key}.html`), head);
}

if (articles.length !== 15) throw new Error(`Expected 15 articles, found ${articles.length}`);
Object.keys(langs).forEach(page);
console.log(`Wrote ${Object.keys(langs).length} publication pages with ${articles.length} articles.`);
