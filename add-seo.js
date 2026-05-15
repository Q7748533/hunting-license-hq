const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname);
const statesDir = path.join(baseDir, 'states');
const guidesDir = path.join(baseDir, 'guides');

// Get all state slugs
const stateFiles = fs.readdirSync(statesDir).filter(f => f.endsWith('.html'));
const guideFiles = fs.readdirSync(guidesDir).filter(f => f.endsWith('.html'));

const allStates = stateFiles.map(f => f.replace('-hunting-license.html', ''));
const allGuides = guideFiles.map(f => f.replace('.html', ''));

// State names mapping
const stateNames = {
  'alabama': 'Alabama', 'alaska': 'Alaska', 'arizona': 'Arizona', 'arkansas': 'Arkansas',
  'california': 'California', 'colorado': 'Colorado', 'connecticut': 'Connecticut', 'delaware': 'Delaware',
  'florida': 'Florida', 'georgia': 'Georgia', 'hawaii': 'Hawaii', 'idaho': 'Idaho',
  'illinois': 'Illinois', 'indiana': 'Indiana', 'iowa': 'Iowa', 'kansas': 'Kansas',
  'kentucky': 'Kentucky', 'louisiana': 'Louisiana', 'maine': 'Maine', 'maryland': 'Maryland',
  'massachusetts': 'Massachusetts', 'michigan': 'Michigan', 'minnesota': 'Minnesota', 'mississippi': 'Mississippi',
  'missouri': 'Missouri', 'montana': 'Montana', 'nebraska': 'Nebraska', 'nevada': 'Nevada',
  'new-hampshire': 'New Hampshire', 'new-jersey': 'New Jersey', 'new-mexico': 'New Mexico', 'new-york': 'New York',
  'north-carolina': 'North Carolina', 'north-dakota': 'North Dakota', 'ohio': 'Ohio', 'oklahoma': 'Oklahoma',
  'oregon': 'Oregon', 'pennsylvania': 'Pennsylvania', 'rhode-island': 'Rhode Island', 'south-carolina': 'South Carolina',
  'south-dakota': 'South Dakota', 'tennessee': 'Tennessee', 'texas': 'Texas', 'utah': 'Utah',
  'vermont': 'Vermont', 'virginia': 'Virginia', 'washington': 'Washington', 'west-virginia': 'West Virginia',
  'wisconsin': 'Wisconsin', 'wyoming': 'Wyoming'
};

// 1. Generate sitemap.xml
const baseUrl = 'https://huntinglicensehq.com';
let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>2026-05-15</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/cost-comparison.html</loc>
    <lastmod>2026-05-15</lastmod>
    <priority>0.9</priority>
  </url>
`;

stateFiles.forEach(f => {
  const slug = f.replace('-hunting-license.html', '');
  const name = stateNames[slug] || slug;
  sitemap += `  <url>
    <loc>${baseUrl}/states/${f}</loc>
    <lastmod>2026-05-15</lastmod>
    <priority>0.8</priority>
  </url>
`;
});

guideFiles.forEach(f => {
  sitemap += `  <url>
    <loc>${baseUrl}/guides/${f}</loc>
    <lastmod>2026-05-15</lastmod>
    <priority>0.7</priority>
  </url>
`;
});

sitemap += `</urlset>`;
fs.writeFileSync(path.join(baseDir, 'sitemap.xml'), sitemap, 'utf8');
console.log('Created: sitemap.xml');

// 2. Generate robots.txt
const robots = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml

# Block unnecessary paths
Disallow: /generate-states.js
`;
fs.writeFileSync(path.join(baseDir, 'robots.txt'), robots, 'utf8');
console.log('Created: robots.txt');

// 3. Generate llms.txt
const llms = `# Hunting License HQ

Hunting License HQ is the complete guide to hunting licenses in all 50 US states. Compare costs, check requirements, and find where to apply.

## Pages

- Homepage: ${baseUrl}/ - Complete guide to hunting licenses in all 50 states
- Cost Comparison: ${baseUrl}/cost-comparison.html - Compare hunting license costs across all 50 states
- How to Get a Hunting License: ${baseUrl}/guides/how-to-get-hunting-license.html - Step-by-step guide
- Hunter Education Course: ${baseUrl}/guides/hunter-education-course.html - Everything about hunter certification
- Resident vs Non-Resident: ${baseUrl}/guides/resident-vs-non-resident.html - Understanding license differences
- Age Requirements: ${baseUrl}/guides/hunting-license-age-requirements.html - Minimum ages by state
- Free Hunting Licenses: ${baseUrl}/guides/free-hunting-license.html - Who qualifies for free licenses

## State Pages

${allStates.map(s => `- ${stateNames[s]}: ${baseUrl}/states/${s}-hunting-license.html`).join('\n')}
`;
fs.writeFileSync(path.join(baseDir, 'llms.txt'), llms, 'utf8');
console.log('Created: llms.txt');

// 4. Add JSON-LD to all HTML files
function addJsonLd(filePath, schema) {
  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('application/ld+json')) return; // already has schema
  
  const schemaScript = `\n<script type="application/ld+json">${JSON.stringify(schema)}</script>\n`;
  
  // Insert before </head>
  content = content.replace('</head>', schemaScript + '</head>');
  fs.writeFileSync(filePath, content, 'utf8');
}

// Homepage schema
addJsonLd(path.join(baseDir, 'index.html'), {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Hunting License HQ",
  "url": baseUrl,
  "description": "Complete guide to hunting licenses in all 50 US states. Compare costs, check requirements, and find where to apply.",
  "potentialAction": {
    "@type": "SearchAction",
    "target": `${baseUrl}/?q={search_term_string}`,
    "query-input": "required name=search_term_string"
  }
});

// Cost comparison schema
addJsonLd(path.join(baseDir, 'cost-comparison.html'), {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Hunting License Cost Comparison 2026 - All 50 States",
  "url": `${baseUrl}/cost-comparison.html`,
  "description": "Compare hunting license costs across all 50 US states. See resident vs non-resident fees."
});

// State pages schema
stateFiles.forEach(f => {
  const slug = f.replace('-hunting-license.html', '');
  const name = stateNames[slug] || slug;
  addJsonLd(path.join(statesDir, f), {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": `${name} Hunting License 2026 - Costs, Requirements & How to Apply`,
    "description": `Complete guide to ${name} hunting licenses for 2026. Learn about costs, hunter education, age requirements, and how to apply online.`,
    "url": `${baseUrl}/states/${f}`,
    "datePublished": "2026-05-15",
    "dateModified": "2026-05-15",
    "author": {
      "@type": "Organization",
      "name": "Hunting License HQ",
      "url": baseUrl
    },
    "publisher": {
      "@type": "Organization",
      "name": "Hunting License HQ",
      "url": baseUrl
    }
  });
});

// Guide pages schema
const guideSchemas = {
  'how-to-get-hunting-license': {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Get a Hunting License in 2026",
    "description": "Step-by-step guide to getting a hunting license in any U.S. state.",
    "url": `${baseUrl}/guides/how-to-get-hunting-license.html`,
    "step": [
      { "@type": "HowToStep", "name": "Check Requirements", "text": "Check your state's hunting license requirements" },
      { "@type": "HowToStep", "name": "Complete Hunter Education", "text": "Take and pass a hunter education course" },
      { "@type": "HowToStep", "name": "Gather Documents", "text": "Prepare required documents for application" },
      { "@type": "HowToStep", "name": "Choose License Type", "text": "Select the appropriate license type for your needs" },
      { "@type": "HowToStep", "name": "Apply Online", "text": "Submit your application through the state wildlife agency" }
    ]
  },
  'hunter-education-course': {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Hunter Education Course Guide 2026",
    "description": "Everything you need to know about hunter education courses.",
    "url": `${baseUrl}/guides/hunter-education-course.html`
  },
  'resident-vs-non-resident': {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Resident vs Non-Resident Hunting License Differences",
    "description": "Understanding the differences between resident and non-resident hunting licenses.",
    "url": `${baseUrl}/guides/resident-vs-non-resident.html`
  },
  'hunting-license-age-requirements': {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Hunting License Age Requirements by State 2026",
    "description": "Find minimum hunting age requirements for all 50 states.",
    "url": `${baseUrl}/guides/hunting-license-age-requirements.html`
  },
  'free-hunting-license': {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Free Hunting Licenses 2026 - Youth, Seniors, Veterans & More",
    "description": "Find out who qualifies for free hunting licenses in 2026.",
    "url": `${baseUrl}/guides/free-hunting-license.html`
  }
};

guideFiles.forEach(f => {
  const slug = f.replace('.html', '');
  if (guideSchemas[slug]) {
    addJsonLd(path.join(guidesDir, f), guideSchemas[slug]);
  }
});

console.log('\nSEO optimization complete!');
console.log(`- sitemap.xml: ${stateFiles.length + guideFiles.length + 2} URLs`);
console.log(`- robots.txt: Created`);
console.log(`- llms.txt: Created`);
console.log(`- JSON-LD: Added to all ${stateFiles.length + guideFiles.length + 2} HTML files`);
