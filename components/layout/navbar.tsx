"use client"

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"
import { useSearchParams } from "next/navigation"
import {
  ArrowRightIcon, ArrowUpRightIcon, CaretDownIcon, CheckIcon, HeadsetIcon,
  HouseIcon, ListIcon, MapTrifoldIcon, ShieldCheckIcon, UsersThreeIcon, XIcon,
} from "@phosphor-icons/react"
import { Link, usePathname, useRouter } from "@/i18n/routing"
import { BrandLogo } from "@/components/BrandLogo"
import { CloudinaryImage } from "@/components/CloudinaryImage"
import { getProductName, isProductSlug, type ProductSlug } from "@/lib/commercial-config"
import { ENRIQUE_PHOTOS } from "@/lib/enrique-photos"
import { SITE_CONTACT } from "@/lib/site-config"
import { siteImage } from "@/lib/site-image"
import styles from "./navbar.module.css"

const groups = [
  { photo: ENRIQUE_PHOTOS.essential, es: "Vuelos compartidos", en: "Shared flights", flights: ["classic", "transport", "journey"] },
  { photo: ENRIQUE_PHOTOS.privateBasket, es: "Vuelos privados", en: "Private flights", flights: ["private", "celebration", "vip"] },
  { photo: ENRIQUE_PHOTOS.charter, es: "Vuelos especiales", en: "Special flights", flights: ["charter", "corporate"] },
] as const satisfies readonly { photo: string; es: string; en: string; flights: readonly ProductSlug[] }[]

function BalloonIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 17C7 14 4 12 4 8a8 7 0 0 1 16 0c0 4-3 6-5 9zM11 17C6 6 11 1 12 1s6 5 1 16M9.5 20h5l-.5 2h-4z" />
  </svg>
}

const LANGUAGES = [
  { code: "es", name: "Español", flag: siteImage("flags/mx.png") },
  { code: "en", name: "English", flag: siteImage("flags/gb.png") },
] as const

type LanguageCode = (typeof LANGUAGES)[number]["code"]

function persistPreferredLocale(nextLocale: LanguageCode) {
  document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; samesite=lax`
  window.localStorage.setItem("preferred-locale", nextLocale)
}

const LanguageSwitcher = () => {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const t = useTranslations("nav")

  const changeLanguage = (nextLocale: LanguageCode) => {
    if (nextLocale === locale) return
    persistPreferredLocale(nextLocale)

    const query = searchParams.toString()
    const destination = query ? `${pathname}?${query}` : pathname
    router.replace(destination + window.location.hash, { locale: nextLocale, scroll: false })
  }

  return (
    <div role="group" aria-label={t("switchLanguage")} className={styles.languages}>
      {LANGUAGES.map(({ code, name, flag }) => (
        <button key={code} type="button" lang={code} aria-label={name}
          aria-pressed={locale === code} onClick={() => changeLanguage(code)}>
          <Image src={flag} alt="" width={18} height={12} unoptimized />
          <span>{code.toUpperCase()}</span><span>{name}</span>
        </button>
      ))}
    </div>
  )
}

const HeaderBanner = () => {
  const bannerT = useTranslations("banner")
  return (
    <div data-cta-location="header" className={styles.banner}>
      <span>{bannerT("company")}</span>
      <span className="flex items-center gap-2 whitespace-nowrap">
        <a href={`tel:${SITE_CONTACT.phone}`}>{SITE_CONTACT.display}</a>
        <span aria-hidden="true">/</span>
        <a href={`tel:${SITE_CONTACT.whatsappPhone}`}>{SITE_CONTACT.whatsappDisplay}</a>
      </span>
    </div>
  )
}

function subscribeScroll(update: () => void) {
  window.addEventListener("scroll", update, { passive: true })
  return () => window.removeEventListener("scroll", update)
}

type Category = "flights" | "heritage"

export default function Navbar() {
  const path = usePathname()
  const lang = useLocale() === "es" ? "es" : "en"
  const t = useTranslations("nav")
  const copy = lang === "es"
    ? { home: "Inicio", flights: "Vuelos", all: "Ver todos los vuelos", contact: "Contacto", groups: "Grupos y empresas", close: "Cerrar" }
    : { home: "Home", flights: "Flights", all: "View all flights", contact: "Contact", groups: "Groups & corporate", close: "Close" }
  const compact = useSyncExternalStore(subscribeScroll, () => window.scrollY > 30, () => false)
  const nav = useRef<HTMLElement>(null)
  const mobileList = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const [mobile, setMobile] = useState(false)
  const [category, setCategory] = useState<Category | null>(null)
  const open = mobile || !!category
  const slug = path.split("/")[2] ?? ""
  const product = path.startsWith("/product/") && isProductSlug(slug)
  const booking = product ? `#booking-options-${slug}`
    : path === "/flight-experiences" ? "#catalog-complete" : "/flight-experiences"

  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const hovered = useRef<Category | null>(null)
  const cancelTimer = useCallback(() => clearTimeout(timer.current), [])
  useEffect(() => cancelTimer, [cancelTimer])

  const close = useCallback(() => {
    cancelTimer()
    hovered.current = null
    setMobile(false)
    setCategory(null)
  }, [cancelTimer])

  function hover(next: Category | null) {
    if (mobile || !window.matchMedia("(min-width: 68rem)").matches) return
    cancelTimer()
    timer.current = setTimeout(() => {
      hovered.current = next
      setCategory(next)
    }, next ? (category ? 60 : 150) : 180)
  }

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia("(min-width: 68rem)")
    function outside(event: Event) {
      if (!nav.current?.contains(event.target as Node)) close()
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      const trigger = mobile ? toggle.current : nav.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
      close()
      trigger?.focus()
    }
    desktop.addEventListener("change", close)
    document.addEventListener("pointerdown", outside)
    document.addEventListener("focusin", outside)
    document.addEventListener("keydown", escape)
    window.addEventListener("popstate", close)
    return () => {
      desktop.removeEventListener("change", close)
      document.removeEventListener("pointerdown", outside)
      document.removeEventListener("focusin", outside)
      document.removeEventListener("keydown", escape)
      window.removeEventListener("popstate", close)
    }
  }, [open, mobile, close])

  function item(href: string, title: string, icon?: ReactNode) {
    return <Link key={href} href={href} onClick={close} aria-current={path === href ? "page" : undefined}>
      {icon}{title}
      {path === href ? <CheckIcon /> : icon ? <ArrowRightIcon /> : <ArrowUpRightIcon />}
    </Link>
  }

  function trigger(key: Category, compactMenu = false) {
    const expanded = category === key && mobile === compactMenu
    const flights = key === "flights"
    const current = flights ? product || path === "/flight-experiences" : path.startsWith("/safety-heritage")
    return <button type="button" aria-expanded={expanded} data-current={current}
      aria-controls={(compactMenu ? "mobile-" : "nav-") + key}
      onPointerEnter={event => {
        if (!compactMenu && event.pointerType === "mouse") hover(key)
      }}
      onPointerLeave={cancelTimer}
      onClick={event => {
        cancelTimer()
        const fromHover = event.detail > 0 && hovered.current === key
        hovered.current = null
        setCategory(expanded && !fromHover ? null : key)
      }}>
      {flights ? <BalloonIcon /> : <ShieldCheckIcon />}
      {flights ? copy.flights : t("safetyHeritage")}<CaretDownIcon />
    </button>
  }

  function panel(key: Category, compactMenu = false) {
    const expanded = category === key && mobile === compactMenu
    return (
      <div id={(compactMenu ? "mobile-" : "nav-") + key} className={styles.panel} inert={!expanded}>
        <div className={styles.inner}>
          {key === "flights" ? <>
            <div className={styles.columns}>
              {groups.map(group => (
                <section key={group.en}>
                  <CloudinaryImage publicId={group.photo}
                    alt="" loading="lazy" width={compactMenu ? 640 : 840} height={compactMenu ? 260 : 340} quality="auto" />
                  <h3>{group[lang]}</h3>
                  {group.flights.map(id => compactMenu && id === "corporate" ? null :
                    item("/product/" + id, getProductName(id, lang)))}
                </section>
              ))}
            </div>
            <Link href="/flight-experiences" className={styles.all} onClick={close}>{copy.all}<ArrowRightIcon /></Link>
          </> : <div className={styles.heritage}>
            {item("/safety-heritage", t("safetyHeritage"))}
            {item("/safety-heritage/archive", t("ourHistory"))}
          </div>}
        </div>
      </div>
    )
  }
  const plan = item("/plan-your-visit", t("planYourVisit"), <MapTrifoldIcon />)
  const contact = item("/contact", copy.contact, <HeadsetIcon />)

  return <header className={styles.header} data-compact={compact}>
    <HeaderBanner />
    <nav ref={nav} onPointerEnter={cancelTimer}
      onPointerLeave={event => { if (event.pointerType === "mouse") hover(null) }} aria-label={t("menuTitle")} className={styles.nav}>
      <div className={styles.bar} onPointerOver={event => {
        if (!mobile && event.pointerType === "mouse" && !(event.target as Element).closest("button[aria-expanded]")) hover(null)
      }}>
        <Link href="/" aria-label={`Flying Pictures México — ${copy.home}`} className={styles.logo} onClick={close}>
          <BrandLogo priority className="size-full object-contain" />
        </Link>
        <div className={styles.desktop}>
          {trigger("flights")}{trigger("heritage")}{plan}{contact}
        </div>
        <LanguageSwitcher />
        {booking.startsWith("#")
          ? <a href={booking} onClick={close} className={styles.book}>{t("bookFlight")}</a>
          : <Link href={booking} onClick={close} className={styles.book}>{t("bookFlight")}</Link>}
        <button ref={toggle} type="button" className={styles.toggle} aria-expanded={mobile}
          aria-label={mobile ? t("closeMenu") : t("openMenu")} aria-controls={mobile ? "mobile-navigation" : undefined}
          onClick={() => {
            if (mobile) return close()
            mobileList.current?.scrollTo(0, 0)
            setMobile(true)
          }}>
          {mobile ? <XIcon /> : <ListIcon />}{mobile ? copy.close : t("menu")}
        </button>
      </div>
      <div className={styles.mobile} id="mobile-navigation" inert={!mobile}>
        <div ref={mobileList} className={styles.inner}>
          {item("/", copy.home, <HouseIcon />)}
          {trigger("flights", true)}{panel("flights", true)}
          {trigger("heritage", true)}{panel("heritage", true)}
          {plan}{item("/product/corporate", copy.groups, <UsersThreeIcon />)}{contact}
        </div>
      </div>
      <div className={styles.panels} onPointerEnter={cancelTimer}>
        {panel("flights")}{panel("heritage")}
      </div>
    </nav>
  </header>
}
