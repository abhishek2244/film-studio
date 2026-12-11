/**
 * Kachehri house style — reusable Word (.docx) document builder.
 *
 * Every project document (reviews, briefs, script notes, budgets, shot lists)
 * is built from a JSON spec with this module, so all documents look the same.
 *
 *   node templates/docx/build-doc.js <spec.json> <output.docx>
 *
 * Requires Node 18+ and the `docx` npm package (npm install docx).
 * Spec format and block types: see templates/DOCUMENT-TEMPLATE.md.
 */
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  AlignmentType, BorderStyle, HeadingLevel, Header, Footer, PageNumber, LevelFormat,
  VerticalAlign, LineRuleType, PageOrientation,
} = require('docx');

// ---------- Design tokens ("Delhi Noir") ----------
const T = {
  ink: '1F2329',      // body text, dark bars
  soft: '5B6470',     // labels, secondary text
  accent: 'C8702A',   // sodium orange: eyebrows, numbers, rules
  smog: 'EEF0F2',     // shaded rows ("current script")
  line: 'D5D9DE',     // hairlines
  white: 'FFFFFF',
  barMuted: 'C9CED4', // small caps on dark bars
  serif: 'Georgia',
  sans: 'Calibri',
  body: 21,           // half-points (10.5 pt)
};
const PAGE = { w: 11906, h: 16838, margin: 1134 }; // A4, 2 cm margins
const W = PAGE.w - 2 * PAGE.margin;                 // 9638 DXA text width

// ---------- Primitives ----------
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none };
const hair = { style: BorderStyle.SINGLE, size: 4, color: T.line };

function run(text, o = {}) {
  return new TextRun({
    text: String(text ?? ''), font: o.font || T.sans, size: o.size || T.body, bold: o.bold,
    italics: o.italics, color: o.color || T.ink, allCaps: o.caps, characterSpacing: o.spacing,
  });
}
/** Inline markup: **bold** and *italic* inside strings. */
function rich(text, base = {}) {
  const out = [];
  String(text ?? '').split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean).forEach((part) => {
    if (part.startsWith('**')) out.push(run(part.slice(2, -2), { ...base, bold: true }));
    else if (part.startsWith('*')) out.push(run(part.slice(1, -1), { ...base, italics: true }));
    else out.push(run(part, base));
  });
  return out;
}
function para(children, o = {}) {
  return new Paragraph({
    children: Array.isArray(children) ? children : rich(children, o),
    spacing: { after: o.after ?? 120, before: o.before ?? 0, line: o.line ?? 276, lineRule: LineRuleType.AUTO },
    alignment: o.align, keepNext: o.keepNext, indent: o.indent, border: o.border,
    pageBreakBefore: o.pageBreakBefore, numbering: o.numbering, heading: o.heading,
  });
}
function cell(children, width, o = {}) {
  return new TableCell({
    children, width: { size: width, type: WidthType.DXA },
    shading: o.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fill } : undefined,
    margins: { top: o.mt ?? 100, bottom: o.mb ?? 100, left: 160, right: 160 },
    columnSpan: o.span, verticalAlign: o.valign,
  });
}
const label = (text, o = {}) => run(text, { size: 17, bold: true, color: o.color || T.soft, caps: true, spacing: 30 });
const box = (text) => run('☐ ' + text + '      ');

// ---------- Blocks ----------
const blocks = {
  /** { type:'section', eyebrow:'Section 2', title:'Proposed changes', newPage:true } */
  section(b) {
    const out = [];
    if (b.eyebrow) out.push(para([label(b.eyebrow, { color: T.accent })], { after: 40, keepNext: true, pageBreakBefore: b.newPage !== false }));
    out.push(new Paragraph({
      heading: HeadingLevel.HEADING_1, keepNext: true, pageBreakBefore: !b.eyebrow && b.newPage === true,
      children: [new TextRun({ text: b.title, font: T.serif, size: 34, color: T.ink })],
      spacing: { before: 120, after: 80 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: T.accent, space: 6 } },
    }));
    if (b.intro) out.push(para(b.intro));
    return out;
  },
  /** { type:'heading', text:'What stays' } */
  heading(b) {
    return [new Paragraph({
      heading: HeadingLevel.HEADING_2, keepNext: true,
      children: [new TextRun({ text: b.text, font: T.serif, size: 26, color: T.ink })],
      spacing: { before: 280, after: 100 },
    })];
  },
  /** { type:'paragraph', text:'Supports **bold** and *italic*', muted:false } */
  paragraph(b) { return [para(b.text, { color: b.muted ? T.soft : undefined })]; },
  /** { type:'bullets', items:['**Lead.** rest', ...] } */
  bullets(b) {
    return b.items.map((t) => para(t, { numbering: { reference: 'bul', level: 0 }, after: 80, line: 290 }));
  },
  /** { type:'table', columns:['A','B'], widths:[0.3,0.7], rows:[['..','..']], zebra:true, boldLastColumn:false } */
  table(b) {
    const fr = b.widths || b.columns.map(() => 1 / b.columns.length);
    const sum = fr.reduce((a, c) => a + c, 0);
    const cols = fr.map((f) => Math.floor((f / sum) * W));
    cols[cols.length - 1] += W - cols.reduce((a, c) => a + c, 0);
    return [new Table({
      width: { size: W, type: WidthType.DXA }, columnWidths: cols,
      borders: { top: none, left: none, right: none, bottom: hair, insideHorizontal: hair, insideVertical: none },
      rows: [
        new TableRow({ tableHeader: true, children: b.columns.map((t, i) => cell([para([run(t, { size: 18, bold: true, color: T.white, caps: true, spacing: 20 })], { after: 0 })], cols[i], { fill: T.ink, mt: 80, mb: 80 })) }),
        ...b.rows.map((r, ri) => new TableRow({ cantSplit: true, children: r.map((t, i) => cell(
          [para(rich(t, { size: 20, bold: b.boldLastColumn && i === r.length - 1, color: b.mutedColumns?.includes(i) ? T.soft : T.ink }), { after: 0, line: 270 })],
          cols[i], { fill: b.zebra && ri % 2 ? T.smog : undefined, mt: 50, mb: 50 })) })),
      ],
    }), new Paragraph({ children: [], spacing: { before: 0, after: 0, line: 20, lineRule: LineRuleType.EXACT } })];
  },
  /** { type:'checklistTable', columns:['#','Item','Group'], rows:[[..]], options:['Approve','Discuss','Reject'] } */
  checklistTable(b) {
    const opts = b.options || ['Approve', 'Discuss', 'Reject'];
    return blocks.table({ ...b, columns: [...b.columns, 'Your decision'], widths: b.widths, rows: b.rows.map((r) => [...r, opts.map((o) => '☐ ' + o).join('   ')]) });
  },
  /**
   * The signature component: a review card comparing before/after.
   * { type:'card', number:1, title:'Scene', tag:'Essential',
   *   rows:[{label:'Current script', text:'..', style:'before'}, {label:'Proposed', text:'..', style:'after'}, {label:'Why', text:'..'}],
   *   decision:['Approve','Discuss','Reject'], notes:true }
   */
  card(b) {
    const lw = 1900, bw = W - lw;
    const rows = [new TableRow({ cantSplit: true, children: [cell([para([
      ...(b.number != null ? [run(`${String(b.number).padStart(2, '0')}   `, { size: 24, bold: true, color: T.accent })] : []),
      new TextRun({ text: b.title, font: T.serif, size: 26, color: T.white }),
      ...(b.tag ? [run(`     ${b.tag.toUpperCase()}`, { size: 16, bold: true, color: T.barMuted, spacing: 30 })] : []),
    ], { after: 0, keepNext: true })], W, { fill: T.ink, span: 2, mt: 120, mb: 120 })] })];
    (b.rows || []).forEach((r) => {
      const before = r.style === 'before', after = r.style === 'after';
      rows.push(new TableRow({ cantSplit: true, children: [
        cell([para([label(r.label, { color: after ? T.accent : T.soft })], { after: 0, keepNext: true })], lw, { fill: before ? T.smog : undefined, valign: VerticalAlign.TOP }),
        cell([para(rich(r.text, { italics: before, color: before ? T.soft : T.ink }), { after: 0, line: 290, keepNext: true })], bw, { fill: before ? T.smog : undefined }),
      ] }));
    });
    if (b.decision !== false) {
      const opts = b.decision || ['Approve', 'Discuss', 'Reject'];
      rows.push(new TableRow({ cantSplit: true, children: [
        cell([para([label('Your decision')], { after: 0, keepNext: b.notes !== false })], lw),
        cell([para(opts.map(box), { after: 0, keepNext: b.notes !== false })], bw),
      ] }));
    }
    if (b.notes !== false) {
      rows.push(new TableRow({ cantSplit: true, children: [
        cell([para([label('Your notes')], { after: 0 })], lw),
        cell([para('', { after: 0 }), para('', { after: 0 }), para('', { after: 0 })], bw),
      ] }));
    }
    return [new Table({
      width: { size: W, type: WidthType.DXA }, columnWidths: [lw, bw],
      borders: { top: hair, bottom: hair, left: hair, right: hair, insideHorizontal: hair, insideVertical: none },
      rows,
    }), para('', { after: 160 })];
  },
  /** { type:'decision', number:1, title:'Climax', intro:'..', options:[['Option A','text'],...], noteLines:2 } */
  decision(b) {
    const out = [blocks.heading({ text: `${b.number ? b.number + '. ' : ''}${b.title}` })[0]];
    if (b.intro) out.push(para(b.intro));
    (b.options || []).forEach(([name, text]) => out.push(para([run('☐  ', { size: 24, color: T.accent }), run(name + '  ', { bold: true }), ...rich(text)], { after: 100, line: 290, indent: { left: 360, hanging: 360 } })));
    out.push(para([label('Your notes')], { before: 100, after: 0 }));
    for (let i = 0; i < (b.noteLines ?? 2); i++) out.push(new Paragraph({ children: [run(' ')], spacing: { after: 0, line: 380 }, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: T.line, space: 1 } } }));
    return out;
  },
  /** { type:'callout', text:'..' } — accent-ruled note */
  callout(b) {
    return [para(rich(b.text), { indent: { left: 240 }, border: { left: { style: BorderStyle.SINGLE, size: 18, color: T.accent, space: 10 } }, before: 80, after: 160 })];
  },
  /** { type:'sources', text:'..' } */
  sources(b) { return [para([run(b.text, { size: 17, color: T.soft, italics: true })], { before: 200 })]; },
  /** { type:'pageBreak' } */
  pageBreak() { return [para('', { pageBreakBefore: true, after: 0 })]; },
};

// ---------- Cover ----------
function cover(m) {
  return [
    para('', { after: 1800 }),
    para([run(m.eyebrow || 'DOCUMENT', { size: 18, bold: true, color: T.accent, spacing: 60, caps: true })], { after: 400 }),
    para([new TextRun({ text: m.title, font: T.serif, size: 88, color: T.ink })], { after: 120, line: 260 }),
    ...(m.subtitle ? [para([new TextRun({ text: m.subtitle, font: T.serif, size: 44, color: T.soft, italics: true })], { after: 360 })] : []),
    ...(m.tagline ? [para([run(m.tagline, { size: 26 })], { after: 120, border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: T.accent, space: 14 } } })] : []),
    para('', { after: 1600 }),
    new Table({
      width: { size: W, type: WidthType.DXA }, columnWidths: [2400, W - 2400], borders: noBorders,
      rows: (m.details || []).map(([k, v]) => new TableRow({ children: [
        cell([para([label(k)], { after: 0 })], 2400, { mt: 60, mb: 60 }),
        cell([para(v, { after: 0 })], W - 2400, { mt: 60, mb: 60 }),
      ] })),
    }),
  ];
}

// ---------- Document ----------
function buildDocument(spec) {
  const m = spec.meta || {};
  const children = [];
  if (m.cover !== false) children.push(...cover(m));
  (spec.blocks || []).forEach((b, i) => {
    const fn = blocks[b.type];
    if (!fn) throw new Error(`Unknown block type "${b.type}" at index ${i}`);
    // first section after the cover starts on a new page
    children.push(...fn(b));
  });
  const headerText = (m.header || `${(m.title || '').toUpperCase()}  ·  ${(m.docType || '').toUpperCase()}`).trim();
  return new Document({
    creator: m.author || 'Kachehri project', title: m.docTitle || m.title,
    styles: {
      default: { document: { run: { font: T.sans, size: T.body, color: T.ink } } },
      paragraphStyles: [
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: T.serif, size: 34, color: T.ink }, paragraph: { outlineLevel: 0 } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: T.serif, size: 26, color: T.ink }, paragraph: { outlineLevel: 1 } },
      ],
    },
    numbering: { config: [{ reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 240 } }, run: { color: T.accent } } }] }] },
    sections: [{
      properties: {
        page: { size: { width: PAGE.w, height: PAGE.h, orientation: m.landscape ? PageOrientation.LANDSCAPE : undefined }, margin: { top: PAGE.margin, bottom: PAGE.margin, left: PAGE.margin, right: PAGE.margin } },
        titlePage: m.cover !== false,
      },
      headers: {
        first: new Header({ children: [para('')] }),
        default: new Header({ children: [para([run(headerText, { size: 15, bold: true, color: T.soft, spacing: 40 }), run(`      ${m.confidentiality || 'Confidential draft'}`, { size: 15, color: T.soft })], { after: 0, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: T.line, space: 6 } } })] }),
      },
      footers: {
        first: new Footer({ children: [para('')] }),
        default: new Footer({ children: [para([run('Page ', { size: 16, color: T.soft }), new TextRun({ children: [PageNumber.CURRENT], size: 16, color: T.soft, font: T.sans }), run(' of ', { size: 16, color: T.soft }), new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16, color: T.soft, font: T.sans })], { align: AlignmentType.RIGHT, after: 0 })] }),
      },
      children,
    }],
  });
}

async function writeDocx(spec, outPath) {
  const buf = await Packer.toBuffer(buildDocument(spec));
  require('fs').writeFileSync(outPath, buf);
  return outPath;
}

module.exports = { buildDocument, writeDocx, blocks, tokens: T };
