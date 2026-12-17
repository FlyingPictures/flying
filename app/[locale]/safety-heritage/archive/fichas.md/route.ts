import { archiveAlbums, archivePath, archiveRecordPath } from "@/lib/archive-index";
import { localizedUrl } from "@/lib/site-config";

export const dynamic = "force-static";

export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "es" && locale !== "en") return new Response(null, { status: 404 });

  const es = locale === "es";
  const title = es ? "Archivo fotográfico de Flying Pictures de México" : "Flying Pictures de México photographic archive";
  const sections = [`# ${title}`, `[${es ? "Ver la colección" : "View the collection"}](${localizedUrl(locale, archivePath)}#galeria)`];
  for (const album of archiveAlbums) {
    sections.push(`## ${album.title[locale]}`);
    for (const piece of album.pieces) {
      sections.push([
        `### ${piece.title[locale]}`, piece.meta[locale], piece.description[locale], piece.imageCredit[locale],
        `[${es ? "Ficha permanente" : "Permanent record"}](${localizedUrl(locale, archiveRecordPath(piece.id))})`,
        `[${piece.imageAlt[locale]}](${piece.image})`,
        ...piece.sources.map(source => `[${source.label}](${source.url})`),
      ].join("\n\n"));
    }
  }
  return new Response(sections.join("\n\n") + "\n", { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
