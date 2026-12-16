import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

// Cached so the font files are read once and OG images can be prerendered.
async function loadFontFiles() {
  "use cache";
  cacheLife("max");
  const dir = join(process.cwd(), "src/assets/fonts");
  const [regular, semibold, mono] = await Promise.all([
    readFile(join(dir, "Geist-Regular.ttf")),
    readFile(join(dir, "Geist-SemiBold.ttf")),
    readFile(join(dir, "GeistMono-Regular.ttf")),
  ]);
  return { regular: new Uint8Array(regular), semibold: new Uint8Array(semibold), mono: new Uint8Array(mono) };
}

function exact(view: Uint8Array): ArrayBuffer {
  return view.buffer.slice(view.byteOffset, view.byteOffset + view.byteLength) as ArrayBuffer;
}

async function fonts() {
  const f = await loadFontFiles();
  return [
    { name: "Geist", data: exact(f.regular), weight: 400 as const, style: "normal" as const },
    { name: "Geist", data: exact(f.semibold), weight: 600 as const, style: "normal" as const },
    { name: "Geist Mono", data: exact(f.mono), weight: 400 as const, style: "normal" as const },
  ];
}

/**
 * Shared Open Graph card: off-white paper, hairline frame, mono label,
 * large title, optional metrics, MK. monogram.
 */
export async function renderOgImage({
  eyebrow,
  title,
  subtitle,
  metrics = [],
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  metrics?: { value: string; label: string }[];
}) {
  const ink = "#111113";
  const muted = "#5e5f66";
  const line = "#dcdcd5";
  const accent = "#2348e6";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#fafaf8",
          padding: 40,
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: `1px solid ${line}`,
            padding: "52px 60px",
            backgroundImage: `radial-gradient(${line} 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "Geist Mono", fontSize: 20, color: muted, letterSpacing: 2 }}>
              <div style={{ width: 10, height: 10, background: accent }} />
              {eyebrow.toUpperCase()}
            </div>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 600, color: ink, letterSpacing: -1.5 }}>
              MK<span style={{ color: accent }}>.</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 600, color: ink, letterSpacing: -3.5, lineHeight: 1.02 }}>{title}</div>
            <div style={{ marginTop: 22, fontSize: 30, color: "#3a3b40", lineHeight: 1.35, maxWidth: 980, letterSpacing: -0.5 }}>{subtitle}</div>
          </div>
          <div style={{ display: "flex", gap: 40, borderTop: `1px solid ${ink}`, paddingTop: 22 }}>
            {metrics.map((m) => (
              <div key={m.label} style={{ display: "flex", flexDirection: "column", width: 300 }}>
                <div style={{ fontSize: 34, fontWeight: 600, color: ink, letterSpacing: -1 }}>{m.value}</div>
                <div style={{ fontFamily: "Geist Mono", fontSize: 16, color: muted, marginTop: 6, lineHeight: 1.4 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}

/**
 * Shortens a project description for a social card without cutting a phrase:
 * the first sentence, and only the part before a colon if there is one.
 */
export function ogSummary(description: string) {
  const sentence = description.split(/(?<=\.)\s/)[0];
  const clause = sentence.includes(":") ? `${sentence.slice(0, sentence.indexOf(":"))}.` : sentence;
  return clause.trim();
}
