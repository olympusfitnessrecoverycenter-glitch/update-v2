import { Footer, PageIntro, WhatsAppBanner } from "../ui";
import { whatsappLink, site, offer, rupee } from "../../lib/site";

export default function Pricing() {
  const book = whatsappLink(`Hi Olympus, I'd like to book my first session (${rupee(offer.firstVisit)} offer).`);
  return <><main>
    <PageIntro eyebrow="SESSIONS & PRICING" title="One session. Clear pricing." copy={`${offer.session}: ${offer.detail}. ${site.openNote}.`}/>
    <section className="session-prices section-wrap">
      <article className="session-tier"><span className="eyebrow">REGULAR</span><b className="strike">{rupee(offer.regular)}</b><p>Standard price for a {offer.session.toLowerCase()}.</p></article>
      <article className="session-tier"><span className="eyebrow">OLYMPUS MEMBER</span><b>{rupee(offer.member)}</b><p>Member price for the same session.</p></article>
      <article className="session-tier session-tier-hot"><span className="eyebrow eyebrow-light">{offer.label.toUpperCase()}</span><b>{rupee(offer.firstVisit)}</b><p>Your first session. First-time visitors only.</p><a className="button button-teal" href={book} target="_blank" rel="noreferrer">Book on WhatsApp <span>↗</span></a></article>
    </section>
    <section className="pricing-grid section-wrap">
      <article className="price-card price-card-dark"><span className="eyebrow eyebrow-light">TRAINING</span><h2>Private gym</h2><p>Ask about private slot availability, access options and the 12-week training journey.</p><a className="text-link text-link-light" href={whatsappLink("Hi Olympus, please share private gym availability and pricing.")} target="_blank" rel="noreferrer">WhatsApp for pricing ↗</a></article>
      <article className="price-card"><span className="eyebrow">COMBINED EXPERIENCE</span><h2>Full contrast therapy</h2><p>Want the longer sauna–cold–sauna–cold cycle? Ask the team about options and current packages.</p><a className="text-link" href={whatsappLink("Hi Olympus, please share full contrast therapy options and pricing.")} target="_blank" rel="noreferrer">WhatsApp for pricing ↗</a></article>
    </section>
    <div className="section-wrap"><WhatsAppBanner/></div>
  </main><Footer/></>;
}
