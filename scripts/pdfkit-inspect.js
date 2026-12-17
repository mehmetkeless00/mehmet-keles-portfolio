// JavaScript for Automation (macOS): inspects a PDF with Apple's PDFKit.
// Used by scripts/check-resume.mjs; needs no installed PDF tools.
//
//   osascript -l JavaScript scripts/pdfkit-inspect.js <file.pdf> [out.png]
//
// Prints JSON: page count, page sizes in points, extracted text, link
// targets per page and document attributes. With out.png, renders page 1.

ObjC.import("Foundation");
ObjC.import("AppKit");
ObjC.import("Quartz");

function str(v) {
  if (v === undefined || v === null) return null;
  try {
    if (v.isNil && v.isNil()) return null;
  } catch {}
  const u = ObjC.unwrap(v);
  if (u instanceof Date) return u.toISOString();
  return u === undefined ? null : String(u);
}

// Entry point called by osascript.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function run(argv) {
  const doc = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(argv[0]));
  if (!doc || (doc.isNil && doc.isNil())) throw new Error("Cannot open " + argv[0]);
  const pages = [];
  for (let i = 0; i < doc.pageCount; i++) {
    const p = doc.pageAtIndex(i);
    const box = p.boundsForBox(0); // media box
    const links = [];
    const anns = p.annotations;
    for (let j = 0; j < anns.count; j++) {
      const a = anns.objectAtIndex(j);
      let url = null;
      try {
        url = str(a.URL.absoluteString);
      } catch {}
      if (!url) {
        try {
          url = str(a.action.URL.absoluteString);
        } catch {}
      }
      if (url) links.push(url);
    }
    pages.push({ width: box.size.width, height: box.size.height, links, text: str(p.string) || "" });
  }

  const meta = {};
  const attrs = doc.documentAttributes;
  if (attrs && !(attrs.isNil && attrs.isNil())) {
    const keys = attrs.allKeys;
    for (let k = 0; k < keys.count; k++) {
      const key = keys.objectAtIndex(k);
      meta[str(key)] = str(attrs.objectForKey(key));
    }
  }

  if (argv[1]) {
    const page = doc.pageAtIndex(0);
    const box = page.boundsForBox(0);
    const scale = 2.5; // 180 dpi
    const img = page.thumbnailOfSizeForBox($.NSMakeSize(box.size.width * scale, box.size.height * scale), 0);
    const rep = $.NSBitmapImageRep.imageRepWithData(img.TIFFRepresentation);
    const png = rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $());
    png.writeToFileAtomically(argv[1], true);
  }

  return JSON.stringify({ pageCount: Number(doc.pageCount), pages, meta, text: str(doc.string) || "" });
}
