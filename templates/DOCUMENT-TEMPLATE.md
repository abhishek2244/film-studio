# Document template: "Kachehri house style"

Every formal document in this project uses one house style, first used for the script review sent to Sunil (`docs/review/Kachehri_Script_Review_for_Sunil.docx`). This covers reviews, briefs, script notes, budgets, schedules, shot lists, vendor briefs and pitch notes. The style keeps every document looking like it comes from the same production.

## The files

| File | What it is | Use it when |
| --- | --- | --- |
| `docx/house-style.js` | The template engine: design tokens and reusable blocks | Never edit casually; changes affect every document |
| `docx/build-doc.js` | Command-line builder: JSON spec in, `.docx` out | Every time you make a document |
| `docx/starter-spec.json` | A spec showing every block type with placeholder text | Copy it to start a new document |
| `docx/Kachehri_House_Style.dotx` | Word template with the same look | When a person writes a document by hand in Word |
| `../docs/review/specs/2026-10-12_script-review-for-sunil.json` | The full spec of the first real document | Worked example |

## How to make a new document

1. Copy `templates/docx/starter-spec.json` to the folder the document belongs in, under a `specs/` subfolder, as `YYYY-MM-DD_<short-name>.json`. Example: `docs/review/specs/2026-11-02_act1-draft-review.json`.
2. Fill in `meta` and replace the placeholder `blocks` with real content.
3. Build it from the project root:
   ```
   node templates/docx/build-doc.js docs/review/specs/2026-11-02_act1-draft-review.json docs/review/Kachehri_Act1_Draft_Review.docx
   ```
   This needs Node 18+ and the `docx` package (`npm install docx` once, in the project root or globally).
4. Open the result (or convert it to PDF) and check that nothing is cut off and no page is blank.
5. Keep the JSON spec next to the output. To revise the document, edit the spec and rebuild; never hand-edit the generated `.docx`.

If you can't run code, write the JSON spec and ask the human to run step 3. As a last resort, they can start from `Kachehri_House_Style.dotx` in Word.

## Spec format

```json
{
  "meta": {
    "eyebrow": "Short label above the title (document type · purpose)",
    "title": "Kachehri",
    "subtitle": "The Courtroom",
    "tagline": "One line on what this document is for",
    "docType": "Shown in the page header, e.g. Script review",
    "docTitle": "File title (document properties)",
    "author": "Abhishek",
    "confidentiality": "Confidential draft",
    "details": [["Prepared for", "…"], ["Prepared by", "…"], ["Date", "…"], ["Status", "…"]],
    "cover": true
  },
  "blocks": [ … ]
}
```

Set `"cover": false` for short internal notes without a cover page.

## Block types

Text fields support inline `**bold**` and `*italic*`.

| `type` | Fields | Looks like / use for |
| --- | --- | --- |
| `section` | `eyebrow`, `title`, `intro`, `newPage` (default true when there's an eyebrow) | Orange small-caps label, large serif title with an orange rule. One per major part |
| `heading` | `text` | Serif sub-heading |
| `paragraph` | `text`, `muted` | Body text; `muted` for grey helper lines |
| `bullets` | `items[]` | Orange-dot bullets; start items with a bold lead phrase |
| `callout` | `text` | Orange left-rule note for a caveat or key decision |
| `table` | `columns[]`, `rows[][]`, `widths[]` (fractions), `zebra`, `boldLastColumn`, `mutedColumns[]` | Dark header row, hairline rows |
| `checklistTable` | `columns[]`, `rows[][]`, `widths[]`, `options[]` | A table with Approve / Discuss / Reject tick boxes added as the last column |
| `card` | `number`, `title`, `tag`, `rows[]` of `{label, text, style}` (`style`: `before` = shaded italic, `after` = orange label), `decision[]` or `false`, `notes` | **The signature component:** a before/after comparison with tick boxes and space for notes. Never splits across pages |
| `decision` | `number`, `title`, `intro`, `options[][name, text]`, `noteLines` | A question for a decision-maker, with options to tick and lines for notes |
| `sources` | `text` | Small grey italic source line |
| `pageBreak` | none | Forces a new page |

## Design rules (for anyone extending the template)

- **Palette ("Delhi Noir"):** ink `#1F2329` (text and dark bars), soft grey `#5B6470` (labels), sodium orange `#C8702A` (accent; use sparingly), smog `#EEF0F2` (shaded "before" rows), hairline `#D5D9DE`.
- **Type:** Georgia for titles and headings, Calibri 10.5 pt for body text; small caps with letter spacing for labels.
- **Page:** A4, 2 cm margins. The cover has no header or footer. Other pages have a header (`TITLE · DOC TYPE · Confidential draft`) and "Page X of Y" in the footer.
- **Writing:** lead with the point. Show "before" next to "after" whenever proposing a change to someone else's work. Give every decision tick boxes and space for notes. Cite sources with dates.
- **Audience:** documents for Sunil avoid AI-pipeline jargon and respect him as the original writer.

## When not to use it

- Planning notes for the AI and the team (`planning/*.md`, `AGENTS.md`): plain Markdown.
- Script drafts (`script/`): screenplay format in Markdown (or Fountain), not this template.
- Quick chat answers.
