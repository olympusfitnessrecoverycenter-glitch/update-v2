import Image from "next/image";
import Link from "next/link";
import { Footer, WhatsAppBanner, OfferCard } from "./ui";
import { whatsappLink, site, offer, rupee } from "../lib/site";

const experiences = [
  { name: "Sauna", sub: "Heat. Unwind. Reset.", image: "/images/recovery-room.jpg", pos: "78% center" },
  { name: "Cold plunge", sub: "A moment of cold clarity.", image: "/images/cold-plunge-session.jpg", pos: "center 40%" },
  { name: "Contrast therapy", sub: "Move between hot and cold.", image: "/images/contrast-therapy.jpg", pos: "30% center" },
  { name: "Private gym", sub: "Your training. Your space.", image: "/images/olympus-gym-exterior.jpg" },
];

export default function Home() {
  return <><main>
    <section className="hero"><div className="hero-image"><Image src="/images/cold-plunge-customer.jpg" alt="Cold plunge experience at Olympus" fill priority sizes="(max-width: 700px) 100vw, 52vw"/></div><div className="hero-shade"/><div className="hero-content"><span className="eyebrow eyebrow-light">FITNESS &amp; RECOVERY · BENGALURU</span><h1>Train harder.<br/><em>Recover</em> smarter.</h1><p>Sauna, cold plunge and a private training space in Bengaluru. Open 7 days, walk-ins welcome.</p><a className="button button-teal" href={whatsappLink(`Hi Olympus, I'd like to book my first session (${rupee(offer.firstVisit)} offer).`)} target="_blank" rel="noreferrer">First session {rupee(offer.firstVisit)} <span>↗</span></a><a className="hero-secondary" href="#experiences">Explore experiences ↓</a><div className="hero-foot"><span>TRAIN · RECOVER · REPEAT</span></div></div><div className="hero-index">OLYMPUS / FITNESS &amp; RECOVERY</div></section>

    <div className="offer-wrap"><OfferCard/></div>

    <section className="experiences section-wrap" id="experiences"><div className="section-heading"><div><span className="eyebrow">01 / THE OLYMPUS EXPERIENCE</span><h2>Find your balance.</h2><p>Train with purpose. Recover with intention.</p></div><Link className="text-link" href="/experiences">View all experiences <span>↗</span></Link></div><div className="experience-grid">{experiences.map((item) => <Link href="/experiences" className="experience-card" key={item.name}><div className="experience-photo"><Image src={item.image} alt={`${item.name} at Olympus`} fill sizes="(max-width: 700px) 90vw, 25vw" style={{objectPosition: item.pos}}/></div><div className="experience-copy"><h3>{item.name}</h3><p>{item.sub}</p><span className="card-arrow">↗</span></div></Link>)}</div></section>

    <section className="story-section"><div className="story-image"><Image src="/images/olympus-gym-exterior.jpg" alt="Outdoor private training space at Olympus" fill sizes="(max-width: 700px) 100vw, 50vw"/></div><div className="story-copy"><span className="eyebrow eyebrow-light">02 / THE OLYMPUS DIFFERENCE</span><h2>More than a gym.<br/><em>A complete recovery experience.</em></h2><p>From focused, coached movement to dedicated recovery sessions, Olympus brings fitness and recovery together in one space.</p><Link className="text-link text-link-light" href="/about">Discover Olympus <span>↗</span></Link></div></section>

    <section className="cold-plunge-feature"><div className="cold-feature-image"><Image src="/images/recovery-room.jpg" alt="Olympus recovery room with sauna cabin and cold plunge" fill sizes="(max-width: 700px) 100vw, 50vw"/></div><div className="cold-feature-copy"><span className="eyebrow">03 / RESET YOUR ROUTINE</span><h2>Make recovery<br/>part of the work.</h2><p>Step away from the pace of the day. Explore sauna, cold plunge and contrast therapy to make intentional time for relaxation, recovery and wellbeing.</p><a className="text-link" href={whatsappLink("Hi Olympus, I'd like to know which recovery experience is right for me.")} target="_blank" rel="noreferrer">Talk to our team <span>↗</span></a></div></section>

    <section className="cafe-teaser"><div><span className="eyebrow">COMING SOON · OLYMPUS CAFÉ</span><h2>Good food for<br/><em>the work you put in.</em></h2><p>An in-house café is on its way, with high-protein meals, wholesome food, nourishing shakes and easy post-workout options. More details coming soon.</p></div><div className="cafe-note"><span>FUEL WELL.</span><span>FEEL WELL.</span><span>COMING SOON.</span></div></section>

    <section className="social-strip"><div><span className="eyebrow">FOLLOW THE OLYMPUS JOURNEY</span><p>Training, recovery and updates from our space in Bengaluru.</p></div><div className="social-links"><a href={site.instagram} target="_blank" rel="noreferrer">Instagram ↗</a><a href={site.facebook} target="_blank" rel="noreferrer">Facebook ↗</a></div></section>
    <div className="section-wrap"><WhatsAppBanner/></div>
  </main><Footer/></>;
}
