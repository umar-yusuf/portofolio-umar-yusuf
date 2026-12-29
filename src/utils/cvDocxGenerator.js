import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  Packer,
  Paragraph,
  ShadingType,
  TabStopType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from 'docx';

export const CV_COLOR_PALETTES = {
  teal: { id: 'teal', label: 'Teal Modern', primary: '0F766E', light: 'F0FDFA', dark: '0F172A' },
  navy: { id: 'navy', label: 'Navy Korporat', primary: '1E3A8A', light: 'EFF6FF', dark: '0F172A' },
  slate: { id: 'slate', label: 'Slate Elegan', primary: '334155', light: 'F8FAFC', dark: '0F172A' },
  indigo: { id: 'indigo', label: 'Indigo Eksekutif', primary: '4338CA', light: 'EEF2FF', dark: '1E1B4B' },
  emerald: { id: 'emerald', label: 'Emerald Segar', primary: '047857', light: 'ECFDF5', dark: '064E3B' },
  burgundy: { id: 'burgundy', label: 'Burgundy Klasik', primary: '9F1239', light: 'FFF1F2', dark: '4C0519' },
};

export function getCvLabels(lang = 'id') {
  if (lang === 'en') {
    return {
      summary: 'PROFESSIONAL SUMMARY',
      experience: 'WORK EXPERIENCE',
      projects: 'KEY PROJECTS',
      education: 'EDUCATION',
      certification: 'CERTIFICATION',
      organizations: 'ORGANIZATIONAL EXPERIENCE',
      skills: 'SKILLS',
      technicalSkills: 'Technical Skills',
      softSkills: 'Soft Skills',
      achievements: 'Key Achievements',
      thesis: 'Thesis',
      gpa: 'GPA',
      placement: 'Placement',
      issuedBy: 'Issued by',
    };
  }
  return {
    summary: 'RINGKASAN PROFESIONAL',
    experience: 'PENGALAMAN KERJA',
    projects: 'PROYEK UTAMA',
    education: 'PENDIDIKAN',
    certification: 'SERTIFIKASI KOMPETENSI',
    organizations: 'PENGALAMAN ORGANISASI',
    skills: 'KETERAMPILAN',
    technicalSkills: 'Keterampilan Teknis',
    softSkills: 'Keterampilan Non-Teknis',
    achievements: 'Prestasi & Pencapaian',
    thesis: 'Judul Skripsi',
    gpa: 'IPK',
    placement: 'Penempatan',
    issuedBy: 'Diterbitkan oleh',
  };
}

function safeFileName(name) {
  return String(name || 'CV')
    .replace(/[^a-zA-Z0-9\s_-]/g, '')
    .trim()
    .replace(/\s+/g, '_');
}

function dataUrlToUint8Array(dataUrl) {
  if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) return null;
  const parts = dataUrl.split(',');
  if (parts.length < 2) return null;
  const binary = atob(parts[1]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function resolveImageBytes(url) {
  if (!url) return null;
  try {
    if (url.startsWith('data:image/')) {
      const mimeMatch = url.match(/^data:image\/(png|jpeg|jpg|webp)/i);
      const ext = mimeMatch ? mimeMatch[1].toLowerCase() : 'jpeg';
      if (ext === 'webp') return null; // docx ImageRun best supports jpg/png
      return {
        bytes: dataUrlToUint8Array(url),
        type: ext === 'png' ? 'png' : 'jpg',
      };
    }
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    if (!blob.type.startsWith('image/')) return null;
    const buf = await blob.arrayBuffer();
    const isPng = blob.type.includes('png');
    if (blob.type.includes('webp') || blob.type.includes('svg')) return null;
    return {
      bytes: new Uint8Array(buf),
      type: isPng ? 'png' : 'jpg',
    };
  } catch {
    return null;
  }
}

function sectionHeading(text, colorHex, fontName, isColored) {
  return new Paragraph({
    spacing: { before: isColored ? 200 : 180, after: 80 },
    border: {
      bottom: {
        color: isColored ? colorHex : '1E293B',
        space: 3,
        style: BorderStyle.SINGLE,
        size: isColored ? 10 : 6,
      },
    },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 21,
        font: fontName,
        color: isColored ? colorHex : '0F172A',
      }),
    ],
  });
}

function bulletParagraph(lead, body, fontName, accentColor = '0F172A') {
  const children = [];
  if (lead) {
    children.push(
      new TextRun({
        text: `${lead}: `,
        bold: true,
        size: 19,
        font: fontName,
        color: accentColor,
      })
    );
  }
  children.push(
    new TextRun({
      text: body || '',
      size: 19,
      font: fontName,
      color: '334155',
    })
  );

  return new Paragraph({
    spacing: { before: 20, after: 35, line: 260 },
    indent: { left: 280, hanging: 150 },
    children: [
      new TextRun({
        text: '•  ',
        bold: true,
        size: 19,
        font: fontName,
        color: accentColor,
      }),
      ...children,
    ],
  });
}

// A4 usable width with 0.55" left/right margins: 11906 - 2*792 = 10322 twips
const RIGHT_TAB_POS = 10320;

export async function downloadCvDocx(config, options = {}) {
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
  const fontName = 'Calibri';

  const { profile, certification, experiences = [], projects = [], education, organizations = [], skills } = config;
  const contactLine = [profile.location, profile.phoneDisplay, profile.email]
    .filter(Boolean)
    .join('  |  ');

  const bodyChildren = [];

  // HEADER
  if (isColored) {
    const imgData = includePhoto ? await resolveImageBytes(profile.profileImage) : null;
    const headerLeftChildren = [
      new Paragraph({
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: profile.name.toUpperCase(),
            bold: true,
            size: 36,
            font: fontName,
            color: 'FFFFFF',
          }),
        ],
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({
            text: profile.headline,
            bold: true,
            size: 21,
            font: fontName,
            color: 'CCFBF1',
          }),
        ],
      }),
      new Paragraph({
        spacing: { after: 0 },
        children: [
          new TextRun({
            text: contactLine,
            size: 18,
            font: fontName,
            color: 'E2E8F0',
          }),
        ],
      }),
    ];

    const headerCells = [
      new TableCell({
        width: { size: imgData ? 82 : 100, type: WidthType.PERCENTAGE },
        shading: { fill: palette.primary, type: ShadingType.CLEAR },
        margins: { top: 240, bottom: 240, left: 260, right: 200 },
        borders: {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.NONE },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE },
        },
        children: headerLeftChildren,
      }),
    ];

    if (imgData?.bytes) {
      headerCells.push(
        new TableCell({
          width: { size: 18, type: WidthType.PERCENTAGE },
          shading: { fill: palette.primary, type: ShadingType.CLEAR },
          margins: { top: 180, bottom: 180, left: 80, right: 220 },
          verticalAlign: VerticalAlign.CENTER,
          borders: {
            top: { style: BorderStyle.NONE },
            bottom: { style: BorderStyle.NONE },
            left: { style: BorderStyle.NONE },
            right: { style: BorderStyle.NONE },
          },
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new ImageRun({
                  data: imgData.bytes,
                  type: imgData.type,
                  transformation: { width: 78, height: 96 },
                }),
              ],
            }),
          ],
        })
      );
    }

    bodyChildren.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [new TableRow({ children: headerCells })],
      })
    );
  } else {
    // Classic ATS header (pure single-column text, zero tables)
    bodyChildren.push(
      new Paragraph({
        spacing: { after: 30 },
        alignment: AlignmentType.LEFT,
        children: [
          new TextRun({
            text: profile.name.toUpperCase(),
            bold: true,
            size: 34,
            font: fontName,
            color: '000000',
          }),
        ],
      }),
      new Paragraph({
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: profile.headline,
            bold: true,
            size: 20,
            font: fontName,
            color: '1E293B',
          }),
        ],
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({
            text: contactLine,
            size: 18,
            font: fontName,
            color: '334155',
          }),
        ],
      })
    );
  }

  // SUMMARY
  bodyChildren.push(sectionHeading(labels.summary, palette.primary, fontName, isColored));
  bodyChildren.push(
    new Paragraph({
      spacing: { after: 60, line: 270 },
      alignment: AlignmentType.BOTH,
      children: [
        new TextRun({
          text: profile.summary || profile.heroDescription || '',
          size: 19,
          font: fontName,
          color: '334155',
        }),
      ],
    })
  );

  // EXPERIENCE
  if (experiences.length > 0) {
    bodyChildren.push(sectionHeading(labels.experience, palette.primary, fontName, isColored));

    experiences.forEach((exp, idx) => {
      bodyChildren.push(
        new Paragraph({
          spacing: { before: idx === 0 ? 40 : 120, after: 15 },
          tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB_POS }],
          children: [
            new TextRun({
              text: exp.role,
              bold: true,
              size: 20,
              font: fontName,
              color: isColored ? palette.dark : '000000',
            }),
            new TextRun({
              text: `\t${exp.period}`,
              bold: true,
              size: 18,
              font: fontName,
              color: isColored ? palette.primary : '1E293B',
            }),
          ],
        })
      );

      const companyText = exp.placement
        ? `${exp.company} — ${labels.placement}: ${exp.placement}`
        : exp.company;

      bodyChildren.push(
        new Paragraph({
          spacing: { after: 45 },
          tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB_POS }],
          children: [
            new TextRun({
              text: companyText,
              italics: true,
              size: 18,
              font: fontName,
              color: '334155',
            }),
            new TextRun({
              text: `\t${exp.location}`,
              italics: true,
              size: 18,
              font: fontName,
              color: '475569',
            }),
          ],
        })
      );

      (exp.highlights || []).forEach((h) => {
        bodyChildren.push(
          bulletParagraph(h.label, h.detail, fontName, isColored ? palette.dark : '000000')
        );
      });

      if (includeAchievements && (exp.achievements || []).length > 0) {
        bodyChildren.push(
          new Paragraph({
            spacing: { before: 40, after: 20 },
            indent: { left: 160 },
            children: [
              new TextRun({
                text: `${labels.achievements}:`,
                bold: true,
                size: 18,
                font: fontName,
                color: isColored ? palette.primary : '0F172A',
              }),
            ],
          })
        );
        exp.achievements.forEach((ach) => {
          const yearSuffix = ach.year ? ` (${ach.year})` : '';
          bodyChildren.push(
            bulletParagraph(
              `${ach.title}${yearSuffix}`,
              ach.description || '',
              fontName,
              isColored ? palette.primary : '000000'
            )
          );
        });
      }
    });
  }

  // KEY PROJECTS
  if (includeProjects && projects.length > 0) {
    bodyChildren.push(sectionHeading(labels.projects, palette.primary, fontName, isColored));
    projects.forEach((proj, idx) => {
      bodyChildren.push(
        new Paragraph({
          spacing: { before: idx === 0 ? 30 : 80, after: 15 },
          tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB_POS }],
          children: [
            new TextRun({
              text: proj.title,
              bold: true,
              size: 19,
              font: fontName,
              color: isColored ? palette.dark : '000000',
            }),
            new TextRun({
              text: `\t${proj.category}`,
              size: 17,
              font: fontName,
              color: isColored ? palette.primary : '475569',
            }),
          ],
        })
      );
      bodyChildren.push(
        new Paragraph({
          spacing: { after: 30, line: 255 },
          indent: { left: 180 },
          children: [
            new TextRun({
              text: proj.summary,
              size: 18,
              font: fontName,
              color: '334155',
            }),
          ],
        })
      );
    });
  }

  // EDUCATION
  if (education) {
    bodyChildren.push(sectionHeading(labels.education, palette.primary, fontName, isColored));
    bodyChildren.push(
      new Paragraph({
        spacing: { before: 30, after: 15 },
        tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB_POS }],
        children: [
          new TextRun({
            text: education.institution,
            bold: true,
            size: 20,
            font: fontName,
            color: isColored ? palette.dark : '000000',
          }),
          new TextRun({
            text: `\t${education.period}`,
            bold: true,
            size: 18,
            font: fontName,
            color: isColored ? palette.primary : '1E293B',
          }),
        ],
      })
    );
    bodyChildren.push(
      new Paragraph({
        spacing: { after: 30 },
        tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB_POS }],
        children: [
          new TextRun({
            text: `${education.degree}  |  ${labels.gpa}: ${education.gpa}${education.predicate ? ` (${education.predicate})` : ''}`,
            italics: true,
            size: 18,
            font: fontName,
            color: '334155',
          }),
          new TextRun({
            text: `\t${education.location}`,
            italics: true,
            size: 18,
            font: fontName,
            color: '475569',
          }),
        ],
      })
    );
    if (education.thesisTitle) {
      bodyChildren.push(
        new Paragraph({
          spacing: { after: 40, line: 255 },
          children: [
            new TextRun({
              text: `${labels.thesis}: `,
              bold: true,
              size: 18,
              font: fontName,
              color: '0F172A',
            }),
            new TextRun({
              text: education.thesisTitle,
              size: 18,
              font: fontName,
              color: '334155',
            }),
          ],
        })
      );
    }
  }

  // CERTIFICATIONS (supports multiple certifications + legacy singular fallback)
  const certList =
    Array.isArray(config.certifications) && config.certifications.length > 0
      ? config.certifications
      : certification?.title
      ? [certification]
      : [];

  if (certList.length > 0) {
    bodyChildren.push(sectionHeading(labels.certification, palette.primary, fontName, isColored));
    certList.forEach((cert) => {
      const metaParts = [];
      if (cert.field) metaParts.push(cert.field);
      const issuedParts = [cert.issuer, cert.issuedDate].filter(Boolean).join(', ');
      if (issuedParts) metaParts.push(`${labels.issuedBy} ${issuedParts}`);
      if (cert.validity) metaParts.push(cert.validity);
      if (cert.credentialId) metaParts.push(`ID: ${cert.credentialId}`);

      bodyChildren.push(
        new Paragraph({
          spacing: { before: 30, after: 45, line: 260 },
          shading: isColored ? { fill: palette.light, type: ShadingType.CLEAR } : undefined,
          border: isColored
            ? {
                left: { color: palette.primary, space: 8, style: BorderStyle.SINGLE, size: 18 },
              }
            : undefined,
          indent: isColored ? { left: 100 } : undefined,
          children: [
            new TextRun({
              text: cert.badge ? `${cert.badge}: ${cert.title}` : cert.title,
              bold: true,
              size: 19,
              font: fontName,
              color: isColored ? palette.dark : '000000',
            }),
            new TextRun({
              text: metaParts.length > 0 ? ` — ${metaParts.join('. ')}.` : '',
              size: 18,
              font: fontName,
              color: '334155',
            }),
          ],
        })
      );
    });
  }

  // ORGANIZATIONS
  if (includeOrganizations && organizations.length > 0) {
    bodyChildren.push(sectionHeading(labels.organizations, palette.primary, fontName, isColored));
    organizations.forEach((org) => {
      bodyChildren.push(
        new Paragraph({
          spacing: { before: 15, after: 25 },
          tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB_POS }],
          indent: { left: 160 },
          children: [
            new TextRun({
              text: `${org.role} — `,
              bold: true,
              size: 18,
              font: fontName,
              color: '0F172A',
            }),
            new TextRun({
              text: org.organization,
              size: 18,
              font: fontName,
              color: '334155',
            }),
            new TextRun({
              text: `\t${org.period}`,
              size: 18,
              font: fontName,
              color: isColored ? palette.primary : '475569',
            }),
          ],
        })
      );
    });
  }

  // SKILLS
  if (skills) {
    bodyChildren.push(sectionHeading(labels.skills, palette.primary, fontName, isColored));
    if (skills.technical?.length > 0) {
      bodyChildren.push(
        new Paragraph({
          spacing: { before: 20, after: 40, line: 260 },
          children: [
            new TextRun({
              text: `${labels.technicalSkills}: `,
              bold: true,
              size: 19,
              font: fontName,
              color: isColored ? palette.primary : '000000',
            }),
            new TextRun({
              text: skills.technical.join(', '),
              size: 19,
              font: fontName,
              color: '334155',
            }),
          ],
        })
      );
    }
    if (skills.nonTechnical?.length > 0) {
      bodyChildren.push(
        new Paragraph({
          spacing: { after: 30, line: 260 },
          children: [
            new TextRun({
              text: `${labels.softSkills}: `,
              bold: true,
              size: 19,
              font: fontName,
              color: isColored ? palette.primary : '000000',
            }),
            new TextRun({
              text: skills.nonTechnical.join(', '),
              size: 19,
              font: fontName,
              color: '334155',
            }),
          ],
        })
      );
    }
  }

  const doc = new Document({
    creator: profile.name,
    title: `CV - ${profile.name} (${isColored ? 'Modern' : 'ATS'})`,
    description: profile.headline,
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 11906, // A4
              height: 16838,
            },
            margin: {
              top: 720,
              bottom: 720,
              left: 792,
              right: 792,
            },
          },
        },
        children: bodyChildren,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const suffix = isColored ? 'Modern' : 'ATS';
  const fileName = `CV_${safeFileName(profile.name)}_${suffix}.docx`;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return fileName;
}
