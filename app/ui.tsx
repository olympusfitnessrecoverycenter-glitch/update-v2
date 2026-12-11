import Link from "next/link";
import Image from "next/image";
import { site, whatsappLink, offer, rupee } from "../lib/site";

export function Header() {
  return <header className="site-header"><Link href="/" className="brand" aria-label="Olympus home"><Image src="/images/olympus-logo.jpg" alt="Olympus Fitness and Recovery logo" width={72} height={72} priority /></Link><nav className="desktop-nav" aria-label="Main navigation"><Link href="/">Home</Link><Link href="/experiences">Experiences</Link><Link href="/pricing">Pricing</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav><a className="button button-small button-outline header-cta" href={whatsappLink("Hi Olympus, I'd like to enquire about booking a session.")} target="_blank" rel="noreferrer">Book on WhatsApp <span>↗</span></a><details className="mobile-menu"><summary aria-label="Open menu">☰</summary><div className="mobile-menu-panel"><Link href="/">Home</Link><Link href="/experiences">Experiences</Link><Link href="/pricing">Pricing</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><a href={whatsappLink(`Hi Olympus, I'd like to book my first session (${rupee(offer.firstVisit)} offer).`)} target="_blank" rel="noreferrer">Book on WhatsApp</a></div></details></header>;
}

export function Footer() {
  return <footer className="footer"><div className="footer-main"><Link href="/" className="footer-brand"><Image src="/images/olympus-logo.jpg" alt="Olympus logo" width={64} height={64}/><span><b>OLYMPUS</b><small>Fitness &amp; Recovery</small></span></Link><div className="footer-links"><Link href="/experiences">Experiences</Link><Link href="/pricing">Pricing</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div><div className="footer-location"><span className="eyebrow">FIND US</span><p>{site.location}<br/>Bengaluru, India<br/>{site.openNote}</p><p><a href={whatsappLink("Hi Olympus, I'd like to enquire about pricing.")} target="_blank" rel="noreferrer">WhatsApp: {site.phoneDisplay}</a></p></div></div><div className="footer-social"><a href={site.instagram} target="_blank" rel="noreferrer">Instagram ↗</a><a href={site.facebook} target="_blank" rel="noreferrer">Facebook ↗</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Olympus Fitness &amp; Recovery</span><span>Train. Recover. Repeat.</span></div></footer>;
}

export function WhatsAppBanner() {
  return <section className="whatsapp-banner"><div><span className="eyebrow eyebrow-light">YOUR NEXT SESSION STARTS HERE</span><h2>Make time for yourself.</h2><p>First session {rupee(offer.firstVisit)} for first-time visitors. Message us or just walk in. We’re open 7 days a week.</p></div><a className="button button-light" href={whatsappLink("Hi Olympus, I'd like to enquire about your fitness and recovery sessions.")} target="_blank" rel="noreferrer">Book on WhatsApp <span>↗</span></a></section>;
}

export function PageIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <section className="page-intro"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{copy}</p></section>;
}

export function OfferCard() {
  return <section className="offer-card"><div className="offer-main"><span className="eyebrow eyebrow-light">{offer.label.toUpperCase()} · FIRST-TIME VISITORS</span><h2>Your first Olympus session.<br/><em>{rupee(offer.firstVisit)}.</em></h2><p><b>{offer.session}</b>: {offer.detail}. {site.openNote}.</p><a className="button button-teal" href={whatsappLink(`Hi Olympus, I'd like to book my first session (${rupee(offer.firstVisit)} offer).`)} target="_blank" rel="noreferrer">Book on WhatsApp <span>↗</span></a></div><div className="offer-prices"><div><span>Regular</span><b className="strike">{rupee(offer.regular)}</b></div><div><span>Olympus member</span><b>{rupee(offer.member)}</b></div><div className="offer-hot"><span>First session</span><b>{rupee(offer.firstVisit)}</b></div></div></section>;
}

export function StickyWhatsApp() {
  return <a className="sticky-wa" href={whatsappLink(`Hi Olympus, I'd like to book my first session (${rupee(offer.firstVisit)} offer).`)} target="_blank" rel="noreferrer">Book first session · {rupee(offer.firstVisit)} <span>↗</span></a>;
}
