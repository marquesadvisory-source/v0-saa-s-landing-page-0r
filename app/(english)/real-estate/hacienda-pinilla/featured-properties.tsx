"use client"

import { localePath } from "@/lib/i18n/config"
import { propertyPath, propertySlug, basePath } from "./paths"

import { WhatsAppLink } from "@/components/whatsapp-link"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react"
import { PropertyGallery, type PropertyImage } from "./property-gallery"
import type { Locale } from "@/lib/i18n/config"
import { pinillaText } from "./pinilla-translations"
import { HomesiteOptions } from "./homesite-options"
import styles from "./hacienda-pinilla.module.css"

export type FeaturedProperty = {
  name: string
  kind: "residence" | "homesite"
  description: string
  price?: string
  startingPrice?: boolean
  highlights?: string
  narrative: string[]
  facts: { value: string; label: string }[]
  images: readonly [PropertyImage, PropertyImage, ...PropertyImage[]]
}

function priceLabel({ price, startingPrice }: FeaturedProperty) {
  if (!price) return "PRICING"
  return startingPrice ? "PUBLISHED STARTING PRICE" : "ASKING PRICE"
}

const imageBase = "/images/real-estate/hacienda-pinilla/"
const imageSrc = (file: string) => file.startsWith("https://www.haciendapinilla.com/assets/real-estate/") ? file : imageBase + file

export function FeaturedPropertyCards({ opportunities, locale }: { opportunities: readonly FeaturedProperty[]; locale: Locale }) {
  const t = (message: string) => pinillaText(message, locale)
  const [selected, setSelected] = useState<FeaturedProperty | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const open = (item: FeaturedProperty, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setSelected(item)
  }
  const close = () => setSelected(null)

  useEffect(() => {
    const property = new URLSearchParams(window.location.search).get("property")
    if (!property) return

    const match = opportunities.find(item => propertySlug(item.name) === property)
    if (!match) return

    triggerRef.current = document.getElementById(`pinilla-property-${property}`)?.querySelector("button") ?? null
    setSelected(match)
  }, [opportunities])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selected) {
      if (!dialog.open) dialog.showModal()
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => {
        if (dialog.open) dialog.close()
        document.body.style.overflow = previousOverflow
        triggerRef.current?.focus({ preventScroll: true })
      }
    }
  }, [selected])

  return <>
    <div className={styles.propertyGrid}>
      {opportunities.map(item => {
        const isHomesite = item.kind === "homesite"
        return <article id={`pinilla-property-${propertySlug(item.name)}`} className={styles.property} key={item.name}>
          <div className={styles.propertyOpenArea}>
            <PropertyGallery name={item.name} kind={item.kind} images={item.images} locale={locale} />
            <button type="button" className={styles.cardOpenButton} aria-label={`${t("View gallery & details")} · ${item.name}`} onClick={event => open(item, event.currentTarget)}>
              <span className={styles.cardOpenHint}>{t("View full details")} <ArrowUpRight size={17} aria-hidden="true" /></span>
            </button>
          </div>
          <div className={styles.propertyBody}>
            <p className={styles.propertyType}>{t(isHomesite ? "Homesites · Land investment" : "Private residence")}</p>
            <h3>{item.name}</h3>
            <p className={styles.propertyPrice}>
              <span>{t(priceLabel(item))}</span>{item.price || t("On request")}
            </p>
            <p className={styles.propertyDescription}>{item.description}</p>
            {item.highlights && <p className={styles.propertyHighlights}>{item.highlights}</p>}
            <a className={styles.exploreResidence} href={localePath(propertyPath(item.name), locale)} aria-label={item.name + " · " + t("View gallery & details")}>
              {t("View gallery & details")} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </article>
      })}
    </div>
    <dialog
      ref={dialogRef}
      className={styles.propertyDialog}
      aria-label={selected ? `${selected.name} · ${t("Property details")}` : t("Property details")}
      onCancel={event => { event.preventDefault(); close() }}
      onClose={close}
      onClick={event => { if (event.target === dialogRef.current) close() }}
    >
      {selected && <PropertyDetail key={selected.name} selected={selected} locale={locale} close={close} />}
    </dialog>
  </>
}

export function PropertyDetail({ selected, locale, close }: { selected: FeaturedProperty; locale: Locale; close?: () => void }) {
  const t = (message: string) => pinillaText(message, locale)
  const Heading = close ? "h3" : "h2"
  const [imageIndex, setImageIndex] = useState(0)
  const step = (direction: -1 | 1) => {
    if (!selected) return
    setImageIndex(index => (index + direction + selected.images.length) % selected.images.length)
  }

  return <div className={styles.dialogInner}>
        <div className={styles.dialogTop}>
          <p>MARQUÉS LUXURY REAL ESTATE <span>·</span> HACIENDA PINILLA · GUANACASTE, COSTA RICA</p>
          {close ? <button type="button" className={styles.dialogClose} onClick={close} aria-label={t("Close property details")}><X size={23}/></button> : <a className={styles.exploreResidence} href={localePath(basePath, locale)}>{t("View homes and homesites")} ↗</a>}
        </div>
        <div className={styles.dialogIntro}>
          <div>
            <p className={styles.propertyType}>{t(selected.kind === "homesite" ? "Residential homesites · Build your own residence" : "Private residence")}</p>
            {close ? <h2>{selected.name}</h2> : <h1>{selected.name}</h1>}
          </div>
          <div className={styles.dialogPrice}>
            <span>{t(priceLabel(selected))}</span>
            <strong>{selected.price || t("On request")}</strong>
            {selected.price && <small>USD</small>}
          </div>
        </div>
        <section className={styles.dialogDescription} aria-labelledby="pinilla-property-description">
          <Heading id="pinilla-property-description">{t("Property description")}</Heading>
          {selected.narrative.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </section>
        <div className={styles.dialogGallery}>
          <div className={styles.dialogPhotoFrame}>
            <img src={imageSrc(selected.images[imageIndex].file)} alt={selected.images[imageIndex].alt} />
            {selected.images.length > 1 && <>
              <button type="button" className={`${styles.dialogArrow} ${styles.dialogArrowPrev}`} aria-label={t("Previous photo")} onClick={() => step(-1)}><ChevronLeft size={23}/></button>
              <button type="button" className={`${styles.dialogArrow} ${styles.dialogArrowNext}`} aria-label={t("Next photo")} onClick={() => step(1)}><ChevronRight size={23}/></button>
            </>}
            <span className={styles.dialogCounter} aria-live="polite">{imageIndex + 1} / {selected.images.length}</span>
          </div>
          <div className={styles.dialogThumbnails} aria-label={t("Photo thumbnails")}>
            {selected.images.map((image,index) => <button type="button" key={image.file} className={index === imageIndex ? styles.dialogThumbActive : styles.dialogThumb} onClick={() => setImageIndex(index)} aria-label={`${t("View photo")} ${index + 1}: ${image.alt}`} aria-pressed={index === imageIndex}>
              <img src={imageSrc(image.file)} alt="" loading="lazy"/>
            </button>)}
          </div>
          {selected.images[imageIndex].caption && <p className={styles.dialogImageCaption}>{selected.images[imageIndex].caption}</p>}
        </div>
        {selected.facts.length > 0 && <div className={styles.dialogFacts}>
          {selected.facts.map(fact => <div key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}
        </div>}
        {selected.kind === "homesite" && <HomesiteOptions name={selected.name} locale={locale} />}
        <div className={styles.dialogActions}>
          <WhatsAppLink message={`${t("Hello Marqués, I would like more information and a private consultation about")} ${selected.name} ${t("at Hacienda Pinilla.")}`} target="_blank" rel="noopener noreferrer" className={styles.spotlightInquiry}>
            {t(selected.kind === "homesite" ? "Request homesite information" : "Request a private viewing")} <ArrowUpRight size={18} aria-hidden="true" />
          </WhatsAppLink>
          <p>{t("All property enquiries are handled directly by Marqués Advisory & Investments. Details and availability are subject to confirmation.")}</p>
        </div>
      </div>
}
