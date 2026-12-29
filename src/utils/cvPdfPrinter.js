import { CV_COLOR_PALETTES, getCvLabels } from './cvDocxGenerator';

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildCvHtml(config, options = {}) {
  const {
    template = 'ats',
    paletteId = 'teal',
    includePhoto = true,
    includeProjects = true,
    includeAchievements = true,
    includeOrganizations = true,
    language = 'id',
  } = options;

  const isColored = template === 'colored';
  const palette = CV_COLOR_PALETTES[paletteId] || CV_COLOR_PALETTES.teal;
  const labels = getCvLabels(language);

  const primary = isColored ? `#${palette.primary}` : '#0f172a';
  const lightBg = isColored ? `#${palette.light}` : '#f8fafc';
  const darkText = isColored ? `#${palette.dark}` : '#000000';

  const {
    profile,
    certification,
    experiences = [],
    projects = [],
    education,
    organizations = [],
    skills,
  } = config;

  const contactItems = [profile.location, profile.phoneDisplay, profile.email].filter(Boolean);
  const hasPhoto = isColored && includePhoto && profile.profileImage;

  const experiencesHtml = experiences
    .map((exp) => {
      const companyLine = exp.placement
        ? `${esc(exp.company)} — ${esc(labels.placement)}: ${esc(exp.placement)}`
        : esc(exp.company);

      const bullets = (exp.highlights || [])
        .map(
          (h) => `<li><strong>${esc(h.label)}:</strong> ${esc(h.detail)}</li>`
        )
        .join('');

      const achHtml =
        includeAchievements && (exp.achievements || []).length > 0
          ? `<div class="ach-box">
               <div class="ach-title">${esc(labels.achievements)}</div>
               <ul>
                 ${exp.achievements
                   .map(
                     (a) =>
                       `<li><strong>${esc(a.title)}${a.year ? ` (${esc(a.year)})` : ''}:</strong> ${esc(a.description || '')}</li>`
                   )
                   .join('')}
               </ul>
             </div>`
          : '';

      return `<article class="item">
        <div class="item-head">
          <span class="role">${esc(exp.role)}</span>
          <span class="period">${esc(exp.period)}</span>
        </div>
        <div class="item-sub">
          <span>${companyLine}</span>
          <span>${esc(exp.location)}</span>
        </div>
        ${bullets ? `<ul class="bullets">${bullets}</ul>` : ''}
        ${achHtml}
      </article>`;
    })
    .join('');

  const projectsHtml =
    includeProjects && projects.length > 0
      ? `<section class="cv-section">
          <h2>${esc(labels.projects)}</h2>
          ${projects
            .map(
              (p) => `<article class="item project-item">
                <div class="item-head">
                  <span class="role">${esc(p.title)}</span>
                  <span class="cat-badge">${esc(p.category)}</span>
                </div>
                <p class="project-desc">${esc(p.summary)}</p>
              </article>`
            )
            .join('')}
        </section>`
      : '';

  const educationHtml = education
    ? `<section class="cv-section">
        <h2>${esc(labels.education)}</h2>
        <article class="item">
          <div class="item-head">
            <span class="role">${esc(education.institution)}</span>
            <span class="period">${esc(education.period)}</span>
          </div>
          <div class="item-sub">
            <span>${esc(education.degree)} | ${esc(labels.gpa)}: ${esc(education.gpa)}${education.predicate ? ` (${esc(education.predicate)})` : ''}</span>
            <span>${esc(education.location)}</span>
          </div>
          ${education.thesisTitle ? `<p class="thesis"><strong>${esc(labels.thesis)}:</strong> ${esc(education.thesisTitle)}</p>` : ''}
        </article>
      </section>`
    : '';

  const certList =
    Array.isArray(config.certifications) && config.certifications.length > 0
      ? config.certifications
      : certification?.title
      ? [certification]
      : [];

  const certHtml =
    certList.length > 0
      ? `<section class="cv-section">
          <h2>${esc(labels.certification)}</h2>
          ${certList
            .map((cert) => {
              const titleText = cert.badge ? `${cert.badge}: ${cert.title}` : cert.title;
              const details = [];
              if (cert.field) details.push(esc(cert.field));
              const issuedParts = [cert.issuer, cert.issuedDate].filter(Boolean).join(', ');
              if (issuedParts) details.push(`${esc(labels.issuedBy)} ${esc(issuedParts)}`);
              if (cert.validity) details.push(esc(cert.validity));
              if (cert.credentialId) details.push(`ID: ${esc(cert.credentialId)}`);
              return `<div class="cert-card" style="margin-bottom: 6px;">
                <strong>${esc(titleText)}</strong>${details.length > 0 ? ` — ${details.join('. ')}.` : ''}
              </div>`;
            })
            .join('')}
        </section>`
      : '';

  const orgHtml =
    includeOrganizations && organizations.length > 0
      ? `<section class="cv-section">
          <h2>${esc(labels.organizations)}</h2>
          <table class="org-table">
            <tbody>
              ${organizations
                .map(
                  (o) => `<tr>
                    <td class="org-role">${esc(o.role)}</td>
                    <td class="org-name">${esc(o.organization)}</td>
                    <td class="org-period">${esc(o.period)}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </section>`
      : '';

  const skillsHtml = skills
    ? `<section class="cv-section">
        <h2>${esc(labels.skills)}</h2>
        ${
          isColored
            ? `<div class="skills-grid">
                ${
                  skills.technical?.length
                    ? `<div class="skill-group">
                        <div class="skill-label">${esc(labels.technicalSkills)}</div>
                        <div class="skill-pills">${skills.technical.map((s) => `<span class="pill">${esc(s)}</span>`).join('')}</div>
                      </div>`
                    : ''
                }
                ${
                  skills.nonTechnical?.length
                    ? `<div class="skill-group">
                        <div class="skill-label">${esc(labels.softSkills)}</div>
                        <div class="skill-pills">${skills.nonTechnical.map((s) => `<span class="pill pill-soft">${esc(s)}</span>`).join('')}</div>
                      </div>`
                    : ''
                }
              </div>`
            : `<div class="ats-skills">
                ${skills.technical?.length ? `<p><strong>${esc(labels.technicalSkills)}:</strong> ${esc(skills.technical.join(', '))}</p>` : ''}
                ${skills.nonTechnical?.length ? `<p><strong>${esc(labels.softSkills)}:</strong> ${esc(skills.nonTechnical.join(', '))}</p>` : ''}
              </div>`
        }
      </section>`
    : '';

  const headerHtml = isColored
    ? `<header class="cv-header-colored">
        <div class="header-text">
          <h1>${esc(profile.name)}</h1>
          <div class="headline">${esc(profile.headline)}</div>
          <div class="contact">${contactItems.map((c) => `<span>${esc(c)}</span>`).join(' &nbsp;|&nbsp; ')}</div>
        </div>
        ${
          hasPhoto
            ? `<img class="header-photo" src="${esc(profile.profileImage)}" alt="${esc(profile.name)}" onerror="this.style.display='none'" />`
            : ''
        }
      </header>`
    : `<header class="cv-header-ats">
        <h1>${esc(profile.name.toUpperCase())}</h1>
        <div class="headline">${esc(profile.headline)}</div>
        <div class="contact">${contactItems.map((c) => esc(c)).join(' | ')}</div>
      </header>`;

  return `<!doctype html>
<html lang="${esc(language)}">
<head>
  <meta charset="UTF-8" />
  <title>CV - ${esc(profile.name)} (${isColored ? 'Modern' : 'ATS'})</title>
  <style>
    @page {
      size: A4;
      margin: ${isColored ? '0mm 0mm 12mm 0mm' : '13mm 14mm'};
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #1e293b;
      font-family: 'Calibri', 'Segoe UI', Arial, sans-serif;
      font-size: 9.8pt;
      line-height: 1.42;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    .page {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      background: #ffffff;
      padding: ${isColored ? '0' : '13mm 14mm'};
    }
    .content {
      padding: ${isColored ? '6mm 14mm 10mm 14mm' : '0'};
    }
    /* HEADER - ATS */
    .cv-header-ats {
      margin-bottom: 10px;
      padding-bottom: 8px;
      border-bottom: 1.8px solid #0f172a;
    }
    .cv-header-ats h1 {
      margin: 0;
      font-size: 19pt;
      font-weight: 800;
      letter-spacing: 0.3px;
      color: #000000;
    }
    .cv-header-ats .headline {
      margin-top: 2px;
      font-size: 10.5pt;
      font-weight: 700;
      color: #1e293b;
    }
    .cv-header-ats .contact {
      margin-top: 4px;
      font-size: 9.2pt;
      color: #334155;
    }
    /* HEADER - COLORED */
    .cv-header-colored {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      background: ${primary};
      color: #ffffff;
      padding: 13mm 14mm 9mm 14mm;
    }
    .cv-header-colored h1 {
      margin: 0;
      font-size: 20pt;
      font-weight: 800;
      letter-spacing: 0.2px;
      color: #ffffff;
    }
    .cv-header-colored .headline {
      margin-top: 3px;
      font-size: 10.5pt;
      font-weight: 600;
      color: rgba(255,255,255,0.9);
    }
    .cv-header-colored .contact {
      margin-top: 7px;
      font-size: 9pt;
      color: rgba(255,255,255,0.88);
    }
    .header-photo {
      width: 24mm;
      height: 30mm;
      object-fit: cover;
      object-position: top;
      border-radius: 6px;
      border: 2px solid rgba(255,255,255,0.7);
      flex-shrink: 0;
    }
    /* SECTIONS */
    .cv-section {
      margin-top: 11px;
    }
    h2 {
      margin: 0 0 6px 0;
      padding-bottom: 3px;
      font-size: 10.3pt;
      font-weight: 800;
      letter-spacing: 0.6px;
      color: ${primary};
      border-bottom: ${isColored ? `2px solid ${primary}` : '1.2px solid #0f172a'};
    }
    .summary {
      margin: 0;
      text-align: justify;
      color: #334155;
      font-size: 9.5pt;
    }
    .item {
      margin-bottom: 9px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .item:last-child { margin-bottom: 0; }
    .item-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
    }
    .role {
      font-weight: 700;
      font-size: 10pt;
      color: ${darkText};
    }
    .period {
      font-weight: 700;
      font-size: 8.8pt;
      color: ${isColored ? primary : '#1e293b'};
      white-space: nowrap;
    }
    .cat-badge {
      font-size: 8pt;
      font-weight: 600;
      color: ${isColored ? primary : '#475569'};
      white-space: nowrap;
      ${isColored ? `background:${lightBg}; padding: 1px 6px; border-radius: 4px;` : ''}
    }
    .item-sub {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
      font-size: 9pt;
      font-style: italic;
      color: #475569;
      margin: 1px 0 3px 0;
    }
    .bullets {
      margin: 2px 0 0 0;
      padding-left: 16px;
    }
    .bullets li {
      margin-bottom: 2.5px;
      color: #334155;
      font-size: 9.2pt;
    }
    .ach-box {
      margin-top: 5px;
      padding: 5px 8px;
      background: ${isColored ? lightBg : '#f8fafc'};
      border-left: 2.5px solid ${isColored ? primary : '#475569'};
      border-radius: 0 4px 4px 0;
    }
    .ach-title {
      font-size: 8.4pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: ${isColored ? primary : '#0f172a'};
      margin-bottom: 2px;
    }
    .ach-box ul {
      margin: 0;
      padding-left: 15px;
    }
    .ach-box li {
      font-size: 8.9pt;
      margin-bottom: 2px;
      color: #334155;
    }
    .project-item { margin-bottom: 6px; }
    .project-desc {
      margin: 1.5px 0 0 0;
      font-size: 9.1pt;
      color: #334155;
      text-align: justify;
    }
    .thesis {
      margin: 3px 0 0 0;
      font-size: 9.1pt;
      color: #334155;
    }
    .cert-card {
      padding: ${isColored ? '7px 10px' : '2px 0'};
      ${isColored ? `background: ${lightBg}; border-left: 3px solid ${primary}; border-radius: 0 5px 5px 0;` : ''}
      font-size: 9.2pt;
      color: #334155;
      break-inside: avoid;
    }
    .org-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 9pt;
      break-inside: avoid;
    }
    .org-table td {
      padding: 2.5px 4px;
      border-bottom: 1px solid #e2e8f0;
      vertical-align: top;
    }
    .org-table tr:last-child td { border-bottom: none; }
    .org-role { font-weight: 700; color: ${darkText}; width: 34%; }
    .org-name { color: #334155; width: 48%; }
    .org-period { text-align: right; color: ${isColored ? primary : '#475569'}; white-space: nowrap; width: 18%; font-weight: 600; }
    .ats-skills p { margin: 3px 0; font-size: 9.2pt; color: #334155; }
    .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .skill-group { break-inside: avoid; }
    .skill-label { font-size: 8.5pt; font-weight: 700; color: ${primary}; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.3px; }
    .skill-pills { display: flex; flex-wrap: wrap; gap: 4px; }
    .pill {
      display: inline-block;
      padding: 2px 7px;
      border-radius: 4px;
      font-size: 8.3pt;
      font-weight: 600;
      color: ${primary};
      background: ${lightBg};
      border: 1px solid rgba(15, 23, 42, 0.08);
    }
    .pill-soft {
      color: #334155;
      background: #f1f5f9;
    }
    @media print {
      body { background: #ffffff; }
      .page { width: auto; min-height: auto; padding: 0; margin: 0; }
      .content { padding: ${isColored ? '6mm 14mm 4mm 14mm' : '0'}; }
      .cv-header-colored { padding: 12mm 14mm 9mm 14mm; }
    }
  </style>
</head>
<body>
  <div class="page">
    ${headerHtml}
    <main class="content">
      <section class="cv-section" style="margin-top: 2px;">
        <h2>${esc(labels.summary)}</h2>
        <p class="summary">${esc(profile.summary || profile.heroDescription || '')}</p>
      </section>
      ${experiences.length > 0 ? `<section class="cv-section"><h2>${esc(labels.experience)}</h2>${experiencesHtml}</section>` : ''}
      ${projectsHtml}
      ${educationHtml}
      ${certHtml}
      ${orgHtml}
      ${skillsHtml}
    </main>
  </div>
</body>
</html>`;
}

export function printCvAsPdf(config, options = {}) {
  const html = buildCvHtml(config, options);
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const frameDoc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!frameDoc) {
    document.body.removeChild(iframe);
    return false;
  }

  frameDoc.open();
  frameDoc.write(html);
  frameDoc.close();

  const triggerPrint = () => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      setTimeout(() => {
        if (iframe.parentNode) document.body.removeChild(iframe);
      }, 1500);
    }
  };

  setTimeout(triggerPrint, 300);
  return true;
}
