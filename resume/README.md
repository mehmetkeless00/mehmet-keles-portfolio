# CV

One-page A4 CV in English, supplied by the owner (compiled from their own
LaTeX source, which is not stored in this repository).

| File | What it is |
| --- | --- |
| `Mehmet-Keles-CV.pdf` | The reviewed CV. Replace this file to update the CV. |
| `../public/Mehmet-Keles-CV.pdf` | The same file, served by the website at `/Mehmet-Keles-CV.pdf`. |
| `ats-preview.txt` | The text a PDF parser extracts from the CV (generated). |

## Updating the CV

```bash
cp ~/path/to/new-cv.pdf resume/Mehmet-Keles-CV.pdf
cp resume/Mehmet-Keles-CV.pdf public/Mehmet-Keles-CV.pdf
npm run check:resume   # validates the PDF and writes ats-preview.txt
```

`npm run check:resume` reads the PDF with Apple's PDFKit (macOS only; on other
systems it only checks that the public copy is identical) and fails unless:

- the PDF has exactly one A4 page;
- names with Turkish characters survive text extraction and no icon-font
  characters end up in the extracted text;
- the Summary, Projects, Experience, Education and Skills headings are
  extracted in that order;
- experience is newest first, and roles, organizations, locations, dates,
  education years and the thesis title match the website content in
  `src/content/`;
- the email, GitHub, LinkedIn, portfolio and listed repository links are
  clickable, and every link uses https or mailto;
- there is no phone number, street address, birth date, nationality, visa
  or master's wording (the owner chose to show the IELTS score), and no banned phrase;
- FitFlow, if listed, is not described with AI or LLM wording, and 550
  ApplyPilot pairs, if mentioned, come with the separate 100-pair sample;
- there is no author, subject or keyword metadata;
- `public/Mehmet-Keles-CV.pdf` is byte-identical to `resume/Mehmet-Keles-CV.pdf`.

Add `-- --render qa/cv.png` to also render the page as an image for review.
