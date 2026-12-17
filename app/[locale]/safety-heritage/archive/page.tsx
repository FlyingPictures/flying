import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUpRight, Expand } from "lucide-react";

import { Link } from "@/i18n/routing";
import { EditorialHero } from "@/components/EditorialHero";
import { CloudinaryPhoto } from "@/components/CloudinaryPhoto";
import { CloudinaryImage } from "@/components/CloudinaryImage";
import { MobileArchiveIndex } from "./mobile-archive-index";
import { ArchiveGallery, SlideshowLink } from "./archive-gallery";
import { VideoGallery } from "./video-gallery";
import { DocumentaryGallery } from "./documentary-gallery";
import { getVideoCollections, vimeoVideo } from "./video-catalog";
import { IMAGES } from "@/lib/images";
import { archiveDocuments, archiveDocumentaries, archiveGroups, archivePress, archiveResources, archiveVideoGroups, archiveVideoUnderReview } from "@/lib/flying-archive";
import { archiveAlbums, albumForPiece, archiveCover as cover, archiveGallery as gallery, archiveMarkdownPath, archiveRecordPath, archivePath as pagePath } from "@/lib/archive-index";
import { CAMERON_BALLOONS_URL, SITE_CONTACT, SITE_NAME, SITE_URL } from "@/lib/site-config";
import { StructuredData } from "@/lib/structured-data";
import styles from "./archive.module.css";

type Locale = "es" | "en";
type Props = { params: Promise<{ locale: Locale }> };
type Exhibit = (typeof gallery)[number];

const showEditorialReview = process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";

const copy = {
  es: {
    title: "Nuestra historia", metaTitle: "Nuestra historia y archivo fotográfico", parent: "Seguridad y legado",
    intro: "La trayectoria de Flying Pictures México en globos aerostáticos, publicidad y filmación aérea.",
    description: "Conoce la historia de Flying Pictures México y Sean Byrne a través de fotografías del archivo, campañas en globo, filmaciones y documentales.",
    exhibits: "Archivo de Flying Pictures", docs: "Documentales de Sean Byrne", catalog: "Catálogo completo",
    resources: "Prensa, publicaciones y canales", archive: "Secciones del archivo", videos: "Videos y entrevistas",
    source: "Filmografía, medios y documentales de autor registrados en el archivo de Flying Pictures México.",
    back: "Volver a Seguridad y legado",
  },
  en: {
    title: "Our history", metaTitle: "Our history and photographic archive", parent: "Safety & Heritage",
    intro: "The history of Flying Pictures México in ballooning, advertising and aerial filming.",
    description: "Explore the history of Flying Pictures México and Sean Byrne through archive photographs, balloon advertising campaigns, film productions and documentaries.",
    exhibits: "The Flying Pictures archive", docs: "Documentaries by Sean Byrne", catalog: "Full catalogue",
    resources: "Press, posts and channels", archive: "Archive sections", videos: "Videos and interviews",
    source: "Film credits, broadcasters and original documentaries listed in the Flying Pictures México archive.",
    back: "Back to Safety & Heritage",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "es" && locale !== "en") notFound();
  const t = copy[locale];
  const url = `${SITE_URL}/${locale}${pagePath}`;
  const images = [{ url: new URL(cover.image, SITE_URL).href, alt: cover.imageAlt[locale] }];
  return {
    title: t.metaTitle, description: t.description,
    alternates: {
      canonical: url,
      languages: { es: `/es${pagePath}`, en: `/en${pagePath}`, "x-default": `/es${pagePath}` },
      types: { "text/markdown": `/${locale}${archiveMarkdownPath}` },
    },
    openGraph: { title: t.metaTitle, description: t.description, url, locale: locale === "es" ? "es_MX" : "en_US", siteName: SITE_NAME, type: "website", images },
    twitter: { card: "summary_large_image", title: t.metaTitle, description: t.description, images },
  };
}

function imageRecord(piece: Exhibit, locale: Locale, url: string) {
  return {
    "@type": "ImageObject", "@id": `${url}#${piece.id}`,
    url: `${SITE_URL}/${locale}${archiveRecordPath(piece.id)}`, contentUrl: piece.image,
    name: piece.title[locale], description: piece.description[locale],
    caption: piece.imageAlt[locale], creditText: piece.imageCredit[locale],
    citation: piece.sources.map(source => source.url),
  };
}

export default async function ArchivePage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "es" && locale !== "en") notFound();
  const t = copy[locale];
  const url = `${SITE_URL}/${locale}${pagePath}`;
  const archiveUrl = `/${locale}${pagePath}`;
  const coverAlbum = albumForPiece(cover.id);
  const logoGroups = [
    { key: "company", label: locale === "es" ? "Empresas y estudios" : "Brands and studios" },
    { key: "media", label: locale === "es" ? "Televisión internacional" : "International television" },
  ];
  const sections = [["trayectoria", locale === "es" ? "Trayectoria" : "Company history"], ["galeria", t.exhibits], ["documentales", t.docs], ["videos", t.videos], ["prensa", locale === "es" ? "Prensa" : "Press"], ["catalogo", t.catalog]];
  const films = archiveDocumentaries.flatMap(film => film.vimeoId ? [{
    id: film.id,
    video: vimeoVideo(film.vimeoId, film.title, t.docs),
    description: film.description?.[locale],
    sources: film.sources,
  }] : []);
  const documentaryIds = new Set(archiveDocumentaries.map(film => film.id));
  const catalogCount = archiveGroups.reduce((count, group) => count + group.entries.length, 0);
  const schema = {
    "@context": "https://schema.org", "@type": "CollectionPage", "@id": url,
    name: t.metaTitle, description: t.description, inLanguage: locale, url,
    about: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    isPartOf: { "@type": "WebPage", name: t.parent, url: `${SITE_URL}/${locale}/safety-heritage` },
    relatedLink: archiveVideoGroups.flatMap(group => group.videos.map(video => video.url)),
    mainEntity: {
      "@type": "ItemList", name: t.catalog, numberOfItems: catalogCount,
      itemListElement: archiveGroups.flatMap(group => group.entries).map((entry, index) => ({
        "@type": "ListItem", position: index + 1, name: entry.title, url: `${url}#${entry.id}`,
      })),
    },
    hasPart: [
      {
        "@type": "ImageGallery", "@id": `${url}#galeria`, name: t.exhibits, inLanguage: locale,
        hasPart: archiveAlbums.map(album => ({
          "@type": "ImageGallery", "@id": `${url}#album-${album.id}`, name: album.title[locale],
          image: album.pieces.map(piece => imageRecord(piece, locale, url)),
        })),
      },
      ...archiveDocumentaries.map(work => ({ "@type": "Movie", "@id": `${url}#${work.id}`, name: work.title, genre: "Documentary", sameAs: work.vimeoId ? `https://vimeo.com/${work.vimeoId}` : undefined, description: work.description?.[locale], creator: { "@type": "Person", name: "Sean Byrne" } })),
    ],
  };
  return (
    <div className={styles.archive}>
      <StructuredData data={schema}/>
      <header className={styles.masthead}>
        <EditorialHero slides={[IMAGES.safety.historyHero, ...IMAGES.safety.tale.cards]} title={t.title} subtitle={t.intro}/>
        <div className={styles.frame}>
          <div className={styles.brandStrip}>
            {logoGroups.map(group => (
              <div key={group.key} className={styles.logoGroup}>
                <p id={`logos-${group.key}`}>{group.label}</p>
                <ul aria-labelledby={`logos-${group.key}`}>{IMAGES.home.brandLogos.filter(logo => logo.group === group.key).map(logo =>
                  <li key={logo.publicId}><CloudinaryImage publicId={logo.publicId} alt={logo.alt} width={150} height={150} objectFit="contain" className={styles.brandLogo}/></li>
                )}</ul>
              </div>
            ))}
          </div>
          <nav className={styles.jumpNav} aria-label={t.archive} id="indice">
            <Link href="/safety-heritage" className={styles.parent} aria-label={t.back}><ArrowLeft size={15} aria-hidden="true"/>{t.parent}</Link>
            <div className={styles.desktopIndex}>
              {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}<ArrowDown size={15} aria-hidden="true"/></a>)}
            </div>
            <MobileArchiveIndex title={t.archive} sections={sections}/>
          </nav>
        </div>
      </header>
      <section id="trayectoria" aria-labelledby="titulo-trayectoria" className={`${styles.frame} ${styles.history}`}>
        <div className={styles.historyHeading}>
          <h2 id="titulo-trayectoria">{locale === "es" ? "Flying Pictures en México" : "Flying Pictures in Mexico"}</h2>
          <p>{locale === "es" ? "De la reseña histórica de la compañía" : "From the company’s historical profile"}</p>
          <figure id={cover.id} className={styles.coverPiece}>
            <SlideshowLink album={coverAlbum} locale={locale} initial={coverAlbum.pieces.indexOf(cover)} archiveUrl={archiveUrl}
              href={`/${locale}${archiveRecordPath(cover.id)}`} className={styles.photo} label={cover.title[locale]}>
              <Image src={cover.image} alt={cover.imageAlt[locale]} width={960} height={720} unoptimized/>
              <span className={styles.expand}><Expand size={17} aria-hidden="true"/></span>
            </SlideshowLink>
            <figcaption><strong>{cover.title[locale]}</strong><span>Adriana Reyes · {cover.meta[locale]}</span></figcaption>
          </figure>
        </div>
        <div className={styles.historyBody}>
          <p>{locale === "es" ? "Flying Pictures representa a " : "Flying Pictures represents "}
            <a href={CAMERON_BALLOONS_URL} target="_blank" rel="noreferrer">Cameron Balloons<ArrowUpRight size={14} aria-hidden="true"/></a>
            {locale === "es" ? " en México, líder mundial en la fabricación y venta de globos aerostáticos y equipo de filmación aérea." : " in Mexico, a world leader in the manufacture and sale of hot-air balloons and aerial filming equipment."}
          </p>
          <p>{locale === "es" ? "Somos el primer proveedor de globos aerostáticos en México y contribuimos ante la Dirección General de Aeronáutica Civil a la regularización de esta actividad en el país." : "We were Mexico’s first supplier of hot-air balloons and helped the Dirección General de Aeronáutica Civil establish a regulatory framework for ballooning in Mexico."}</p>
          <p>{locale === "es" ? "Contamos con 30 años de experiencia en la planeación y organización de campañas publicitarias de alto impacto. Operamos el famoso globo Telcel durante 10 años y contribuimos a posicionar su imagen." : "Our experience spanned 30 years of planning and organising high-impact advertising campaigns. We operated the well-known Telcel balloon for 10 years, helping establish it as a symbol of the brand."}</p>
          <div id="mision-y-vision" className={styles.mission}>
            <h3>{locale === "es" ? "Misión y visión" : "Mission and vision"}</h3>
            <p>{locale === "es" ? "Como competidor integral, el objetivo de Flying Pictures es proporcionar una asesoría confiable en la industria de actividades aéreas y ofrecer el uso de globos aerostáticos y helicópteros como alternativa para publicidad y filmación, en el arte y fotografía, con el compromiso de brindar la más alta calidad en nuestros servicios." : "Our aim at Flying Pictures is to provide reliable advice across the aerial activities industry and offer hot-air balloons and helicopters for advertising, filmmaking, art and photography. We are committed to the highest quality of service."}</p>
          </div>
        </div>
      </section>
      <section id="galeria" aria-labelledby="titulo-archivo" className={`${styles.frame} ${styles.room}`}>
        <h2 id="titulo-archivo">{t.exhibits}</h2>
        <ArchiveGallery albums={archiveAlbums} locale={locale} archiveUrl={archiveUrl}/>
        <a className={styles.returnLink} href={`/${locale}${archiveMarkdownPath}`} type="text/markdown">
          {locale === "es" ? "Consultar las fichas en Markdown" : "Read the archive records in Markdown"}<ArrowUpRight size={15} aria-hidden="true"/>
        </a>
      </section>
      <section id="documentales" className={styles.cinema}>
        <div className={`${styles.frame} ${styles.filmSpread}`}>
          <div className={styles.authorPanel}>
            <figure>
              <div className={styles.portrait}>
                <Image src={cover.image} alt={locale === "es" ? "Sean Byrne en la canastilla de un globo" : "Sean Byrne in a balloon basket"} width={1275} height={1700} loading="lazy" unoptimized/>
              </div>
              <figcaption>Jet News · 2004</figcaption>
            </figure>
            <div>
              <h2>{t.docs}</h2>
              <p>{locale === "es" ? "Sean documentó vuelos y encuentros en los que participó. Estas cuatro películas forman su colección de autor." : "Sean documented flights and gatherings he took part in. These four films make up his personal collection."}</p>
              <a className={styles.purchase} href={`${SITE_CONTACT.whatsapp}?text=${encodeURIComponent(locale === "es" ? "Hola, me interesa comprar una copia de un documental de Sean Byrne. ¿Me pueden orientar?" : "Hello, I’d like to buy a copy of a documentary by Sean Byrne. Can you help?")}`} target="_blank" rel="noreferrer">{locale === "es" ? "Preguntar por una copia en WhatsApp" : "Ask about buying a copy on WhatsApp"}<ArrowUpRight size={15} aria-hidden="true"/></a>
            </div>
          </div>
          <DocumentaryGallery films={films} locale={locale}/>
          <div>{archiveDocumentaries.filter(film => !film.vimeoId).map(film =>
            <article id={film.id} key={film.id} className={styles.filmRecord}>
              <h3>{film.title}</h3>
              {film.description && <p>{film.description[locale]}</p>}
              {film.sources?.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{locale === "es" ? "Crónica del evento" : "Event coverage"} · {source.label}<ArrowUpRight size={14} aria-hidden="true"/></a>)}
            </article>
          )}</div>
        </div>
      </section>
      <section id="videos" aria-labelledby="video-gallery-title">
        <VideoGallery locale={locale} groups={getVideoCollections(locale)}/>
      </section>
      <div className={styles.frame}>
          {showEditorialReview && <p className={styles.reviewVideo}>
            {locale === "es" ? "En revisión editorial · " : "Under editorial review · "}
            <a href={archiveVideoUnderReview} target="_blank" rel="noreferrer">{locale === "es" ? "Abrir referencia en YouTube" : "Open reference on YouTube"}<ArrowUpRight size={14} aria-hidden="true"/></a>
          </p>}
        <section id="prensa" className={styles.press} aria-labelledby="titulo-prensa">
          <h2 id="titulo-prensa">{locale === "es" ? "Flying en la prensa" : "Flying in the press"}</h2>
          <ul>
            {Object.entries(archivePress).map(([id, article]) => (
              <li key={id} className={"photo" in article ? styles.photoArticle : undefined}>
                <a href={article.url} target="_blank" rel="noreferrer">
                  {"photo" in article ? <>
                    <div className={styles.pressPhoto}>
                      <CloudinaryPhoto publicId={article.photo} alt={article.alt[locale]} fill sizes="(max-width: 680px) 30vw, 210px" className="object-cover"/>
                    </div>
                    <div>
                      <small>{article.name} · {article.year}</small>
                      <strong>{article.title[locale]}</strong>
                      <p>{article.description[locale]}</p>
                    </div>
                  </> : <>
                    <CloudinaryImage publicId={`flying-pictures/archive/press/${id}`} alt={article.name} width={300} height={300} className={styles.pressLogo}/>
                    <span><small>{article.year}</small>{article.title[locale]}</span>
                  </>}
                  <ArrowUpRight size={16} aria-hidden="true"/>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <details className={styles.resources}><summary>{t.resources}</summary>
          <ul>{archiveResources.map(resource => <li key={resource.url}><a href={resource.url} target="_blank" rel="noreferrer">{resource.label[locale]}<ArrowUpRight size={14} aria-hidden="true"/></a></li>)}</ul>
        </details>
      </div>
      <section id="catalogo" className={`${styles.frame} ${styles.catalog}`}>
        <div className={styles.catalogTitle}><h2>{t.catalog}</h2><span>{catalogCount} {locale === "es" ? "entradas" : "entries"}</span></div>
        <p>{t.source}</p>
        <div className={styles.sheets}>
          {[
            { url: archiveDocuments.filmography, title: locale === "es" ? "Filmaciones y televisión" : "Film and television credits" },
            { url: archiveDocuments.history, title: locale === "es" ? "Trayectoria en México" : "History in Mexico" },
          ].map(sheet => <a key={sheet.url} href={sheet.url} target="_blank" rel="noreferrer">
            <Image src={sheet.url} alt="" width={54} height={72} unoptimized loading="lazy"/>
            <span><small>{locale === "es" ? "Abrir documento original" : "Open original document"}</small>{sheet.title}</span>
            <ArrowUpRight size={17} aria-hidden="true"/>
          </a>)}
        </div>
        <div className={styles.register}>{archiveGroups.map(group => (
          <section key={group.id} className={styles.registerGroup}>
            <h3>{group.title[locale]}</h3>
            <ul>{group.entries.map(entry => {
              const isDocumentary = documentaryIds.has(entry.id);
              return <li key={entry.id} id={isDocumentary ? undefined : entry.id}>
                {isDocumentary ? <a href={`#${entry.id}`}>{entry.title}<span>{locale === "es" ? "Ver ficha" : "View entry"} ↑</span></a> : <>
                  <span>{entry.title}</span>
                  {entry.description && <p>{entry.description[locale]}</p>}
                  {entry.sources?.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className={styles.referenceLink}>{source.url === archiveDocuments.filmography ? (locale === "es" ? "Ver en la filmografía original" : "View in the original filmography") : source.label}<ArrowUpRight size={13} aria-hidden="true"/></a>)}
                </>}
              </li>;
            })}</ul>
          </section>
        ))}</div>
        <Link href="/safety-heritage" className={styles.returnLink}><ArrowLeft size={17}/>{t.back}</Link>
      </section>
    </div>
  );
}
