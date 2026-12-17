# CV

One-page A4 CV in English, generated from a single content file.

| File | What it is |
| --- | --- |
| `cv.content.mjs` | The CV text. Edit this file. |
| `Mehmet-Keles-CV.pdf` | The rendered CV (generated). |
| `../public/Mehmet-Keles-CV.pdf` | The same file, served by the website at `/Mehmet-Keles-CV.pdf` (generated). |
| `Mehmet-Keles-CV.tex` | Editable LaTeX version of the same content (generated). |
| `ats-preview.txt` | The text a PDF parser extracts from the CV (generated). |
| `fonts/` | Geist TTF files (SIL Open Font License, `OFL.txt`) used by both renderings. |

## Build and check

```bash
npm run resume         # writes the PDF (both copies) and the .tex file
npm run check:resume   # validates the PDF and writes ats-preview.txt
```

`npm run resume` renders an HTML version of `cv.content.mjs` with Playwright's
Chromium (`npx playwright install chromium` once) into a tagged A4 PDF with the
Geist font embedded, selectable text and clickable links.

`npm run check:resume` reads the PDF with Apple's PDFKit (macOS only; on other
systems it only checks that the public copy is identical) and fails unless:

- the PDF has exactly one A4 page;
- names with Turkish and Polish characters survive text extraction;
- section headings and every bullet are extracted intact and in reading order;
- experience is newest first and every link is clickable;
- there is no phone number, street address, birth date, visa, IELTS or
  master's wording, and no banned phrase;
- FitFlow is not described with AI or LLM wording, and the 550 ApplyPilot
  pairs are stated together with the separate 100-pair Gemini sample;
- roles, organisations, locations, dates, contact links and project names
  match the website content in `src/content/`;
- the PDF title is set and there is no author, subject or keyword metadata;
- `public/Mehmet-Keles-CV.pdf` is byte-identical to `resume/Mehmet-Keles-CV.pdf`.

Add `-- --render qa/cv.png` to also render the page as an image for review.

## LaTeX

`Mehmet-Keles-CV.tex` mirrors the PDF's content and layout for editing in a
LaTeX workflow (for example Overleaf: upload the `.tex` file and the `fonts/`
folder). Compile from this folder with XeLaTeX or LuaLaTeX:

```bash
xelatex Mehmet-Keles-CV.tex
```

No TeX distribution was installed when the CV was created, so the `.tex` file
has not been compiled here. The published PDF is the Chromium rendering, which
is what the checks above validate. `npm run resume` overwrites the `.tex` file;
if you edit it by hand, copy the changes back into `cv.content.mjs`.

## Content rules

Every statement must already be verified on the website (see
`CONTENT_AUDIT.md`). Do not add phone numbers, addresses, a photo, a date of
birth, visa or language-test results, availability or planned degrees.
