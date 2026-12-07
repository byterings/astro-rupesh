import { ConsultationProvider, EnquiryForm, ServiceLink } from './enquiry';
import { HeroMotion, LegalButton, LegalDialog, ScrollMotion, SiteHeader } from './site-controls';
import { services } from './services';

export default function HomePage() {
  return (
    <ConsultationProvider>
      <ScrollMotion />
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <section className="hero" id="home">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Astrology · Numerology · Vastu</p>
              <h1>Find clarity.<br />Embrace<br className="hero-break" /> <em>transformation.</em></h1>
              <p className="hero-description"><strong>Astro Rupesh (Ehaan)</strong><br />Personal consultations rooted in traditional astrology, numerology, Vastu and spiritual reflection.</p>
              <div className="actions">
                <a className="button button-gold" href="#services">Explore services <span aria-hidden="true">↓</span></a>
                <a className="button button-outline" href="#consultation">Make an enquiry <span aria-hidden="true">↗</span></a>
              </div>
            </div>

            <div className="celestial">
              <svg viewBox="0 0 480 480" aria-hidden="true" focusable="false">
                <defs>
                  <linearGradient id="orbit-gold" x2="1" y2="1">
                    <stop stopColor="#8e6941" />
                    <stop offset=".47" stopColor="#f9dfa3" />
                    <stop offset="1" stopColor="#a88049" />
                  </linearGradient>
                  <radialGradient id="star-gold">
                    <stop stopColor="#fff5d7" />
                    <stop offset=".58" stopColor="#ebc888" />
                    <stop offset="1" stopColor="#a97943" />
                  </radialGradient>
                </defs>
                <g fill="#ead19a">
                  <circle cx="50" cy="107" r="2" opacity=".7" />
                  <circle cx="421" cy="86" r="2" opacity=".6" />
                  <circle cx="448" cy="345" r="2" opacity=".8" />
                  <circle cx="94" cy="416" r="2" opacity=".65" />
                  <path d="M98 70v14m-7-7h14M392 403v14m-7-7h14" fill="none" stroke="#ead19a" opacity=".6" />
                </g>
                <g fill="none" stroke="#cea96e">
                  <circle cx="240" cy="240" r="187" opacity=".4" />
                  <circle cx="240" cy="240" r="163" opacity=".22" />
                  <circle cx="240" cy="240" r="131" opacity=".32" />
                  <path d="M52 240h376M240 52v376" opacity=".13" />
                  <path d="M240 43v20m0 354v20M43 240h20m354 0h20M103 103l14 14m246 246 14 14m0-274-14 14M117 363l-14 14" opacity=".7" />
                </g>
                <g className="celestial-orbit">
                  <circle cx="240" cy="240" r="175" fill="none" stroke="#d7b477" strokeDasharray="1 8" opacity=".65" />
                  <path d="M240 65A175 175 0 0 1 415 240M240 415A175 175 0 0 1 65 240" fill="none" stroke="url(#orbit-gold)" strokeWidth="1.8" />
                  <g fill="#f7dfa5">
                    <circle cx="240" cy="65" r="5" />
                    <circle cx="240" cy="415" r="3.5" />
                    <circle cx="415" cy="240" r="2.5" />
                  </g>
                </g>
                <g className="celestial-ellipses" fill="none" stroke="url(#orbit-gold)">
                  <ellipse cx="240" cy="240" rx="153" ry="63" transform="rotate(45 240 240)" opacity=".8" />
                  <ellipse cx="240" cy="240" rx="153" ry="63" transform="rotate(-45 240 240)" opacity=".55" />
                </g>
                <g className="celestial-star">
                  <circle cx="240" cy="240" r="61" fill="#123830" stroke="#b48a56" strokeOpacity=".6" />
                  <circle cx="240" cy="240" r="44" fill="none" stroke="#d7b477" strokeOpacity=".4" />
                  <path d="M240 162Q251 229 318 240Q251 251 240 318Q229 251 162 240Q229 229 240 162Z" fill="url(#star-gold)" />
                  <circle cx="240" cy="240" r="6" fill="#fff6dc" />
                </g>
              </svg>
              <HeroMotion />
            </div>
          </div>
        </section>

        <section className="section wrap split about" id="about">
          <div data-reveal>
            <p className="eyebrow">About Astro Rupesh</p>
            <h2>Guidance for life’s meaningful moments.</h2>
          </div>
          <div className="section-copy" data-reveal>
            <p>Astro Rupesh (Ehaan) offers consultations across personal life, names and numerology, relationships, spaces and spiritual wellbeing.</p>
            <p>Discuss what you’d like to explore and find a consultation that fits.</p>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="wrap">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">Consultations</p>
              <h2>Find your consultation.</h2>
            </div>
            <div className="cards">
              {services.map(({ category, symbol, options }) => (
                <article className="service-card" key={category} data-reveal>
                  <span className="symbol" aria-hidden="true">{symbol}</span>
                  <h3>{category}</h3>
                  <ul>{options.map(option => <li key={option}>{option}</li>)}</ul>
                  <ServiceLink category={category} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap" id="process">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">The process</p>
            <h2>How to get started.</h2>
          </div>
          <ol className="steps">
            <li data-reveal><h3>Choose a service</h3><p>Explore the consultation options.</p></li>
            <li data-reveal><h3>Get in touch</h3><p>Complete the enquiry form with the details relevant to your service.</p></li>
            <li data-reveal><h3>Confirm the details</h3><p>The team will discuss availability and next steps with you.</p></li>
          </ol>
        </section>

        <section className="section services" id="testimonials" hidden>
          <div className="wrap"><h2>Client experiences</h2><div id="reviews"></div></div>
        </section>

        <section className="section consultation" id="consultation">
          <div className="wrap split">
            <div data-reveal>
              <p className="eyebrow">Consultation enquiry</p>
              <h2>Begin with a conversation.</h2>
              <p className="consultation-note">Explore the enquiry form with sample details. This preview does not send or store your information or attachments.</p>
            </div>
            <div data-reveal><EnquiryForm /></div>
          </div>
        </section>

        <section className="section faq" id="faq">
          <div className="wrap split">
            <div data-reveal>
              <h2>Frequently asked questions.</h2>
            </div>
            <div className="faq-list" data-reveal>
              <details>
                <summary>Is my appointment confirmed immediately?</summary>
                <p>The team confirms availability with you after you get in touch.</p>
              </details>
              <details>
                <summary>Can I request an online Vastu consultation?</summary>
                <p>Yes. Online consultations and offline site visits are available options.</p>
              </details>
              <details>
                <summary>Do I need to pay online?</summary>
                <p>There are no online payments on this site. Ask about fees when you get in touch.</p>
              </details>
              <details>
                <summary>What information should I prepare?</summary>
                <p>Requirements vary by service. The team will let you know if birth details, floor plans or other information are needed.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="wrap" data-reveal>
            <h2>Connect on Instagram.</h2>
            <a className="button button-gold" href="https://www.instagram.com/astrorupesh/" target="_blank" rel="noopener noreferrer">@astrorupesh <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <a className="brand" href="#home"><img src="/assets/logo.png" width="1376" height="227" alt="Astro Rupesh" /></a>
        <p>© {new Date().getFullYear()} Astro Rupesh. All rights reserved.</p>
        <div className="legal-links">
          <LegalButton dialogId="privacy-notice">Privacy</LegalButton>
          <LegalButton dialogId="terms-of-use">Terms</LegalButton>
        </div>
      </footer>

      <LegalDialog id="privacy-notice" title="Privacy notice">
        <p>The enquiry form is a local preview. It does not send, store or upload enquiry details or attachments. Use sample information when trying the form.</p>
        <p>If you contact Astro Rupesh through Instagram, the information you send is shared through that service.</p>
      </LegalDialog>
      <LegalDialog id="terms-of-use" title="Terms of use">
        <p>A consultation enquiry is not an appointment confirmation. Astrology and spiritual services are not substitutes for professional medical, legal or financial advice. Final service terms, fees and cancellation policies must be approved before launch.</p>
      </LegalDialog>
    </ConsultationProvider>
  );
}
