import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/social-icons";
import { ExperienceCarousel } from "@/components/experience-carousel";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { ResponsiveImage } from "@/components/responsive-image";
import { SiteHeader } from "@/components/site-header";
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  whatsappUrl,
} from "@/lib/site-data";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Body Bliss Bali",
  url: "https://bodyblissbali.com/",
  email: "bodyblissbali@gmail.com",
  telephone: "+62-819-9845-5654",
  areaServed: {
    "@type": "Place",
    name: "Bali, Indonesia",
  },
  sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
};

export function BodyBlissSite() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section
          className="hero section-anchor"
          id="home"
          aria-labelledby="hero-title"
          tabIndex={-1}
        >
          <div className="hero-main shell">
            <div className="hero-copy">
              <h1 id="hero-title" className="hero-title">
                <span className="sr-only">Pilates Beyond the Studio</span>
                <span className="hero-title-visual" aria-hidden="true">
                  {["Pilates", "Beyond the", "Studio"].map((line) => (
                    <span className="hero-title-line" key={line}>
                      <span>{line}</span>
                    </span>
                  ))}
                </span>
              </h1>

              <p className="hero-intro">
                A Pilates community on the island of Bali. Rooted in Contrology,
                we move with awareness, control, balance, and connection.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#experiences">
                  Explore experiences
                  <ArrowDown />
                </a>
                <a
                  className="text-link"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                >
                  Start your practice
                  <ArrowUpRight />
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image hero-image-primary">
                <ResponsiveImage
                  name="sup-sunrise"
                  alt="Body Bliss Bali community practicing SUP Pilates at sunrise"
                  priority
                  sizes="(max-width: 900px) 62vw, (max-width: 1100px) 35vw, (max-width: 1400px) 32vw, 450px"
                />
              </div>
              <div className="hero-image hero-image-secondary">
                <ResponsiveImage
                  name="studio-apparatus"
                  alt="Light-filled Body Bliss Bali Pilates studio"
                  eager
                  sizes="(max-width: 900px) 32vw, (max-width: 1100px) 18vw, 230px"
                />
              </div>
              <div className="hero-caption">
                <span>Bali, Indonesia</span>
                <span>Move with intention</span>
              </div>
            </div>
          </div>

          <ul className="hero-principles shell" aria-label="Our principles">
            <li>Move.</li>
            <li>Connect.</li>
            <li>Belong.</li>
            <li>Return to life.</li>
          </ul>
        </section>

        <div
          id="experiences"
          className="section-anchor experience-frame"
          role="group"
          aria-label="Philosophy and experiences"
          tabIndex={-1}
        >
          <section
            className="philosophy section-anchor"
            id="philosophy"
            aria-labelledby="philosophy-title"
            tabIndex={-1}
          >
            <div className="philosophy-media">
              <ResponsiveImage
                name="ocean-community"
                alt="Friends enjoying a Body Bliss Bali gathering in the ocean"
                sizes="(max-height: 699px) and (max-width: 900px) 100vw, (max-width: 600px) 36vw, (max-width: 900px) 43vw, (max-width: 1920px) 43vw, 825px"
              />
            </div>
            <div className="philosophy-content">
              <div>
                <h2 id="philosophy-title">
                  <span className="sr-only">Move. Connect. Belong.</span>
                  <span aria-hidden="true">
                    Move. Connect.
                    <span>Belong.</span>
                  </span>
                </h2>
                <p className="philosophy-intro">
                  From the mat to the ocean, we explore Pilates beyond the walls
                  of a studio.
                </p>
                <ul className="philosophy-list">
                  <li>
                    <strong>Awareness</strong>
                    <p>Mindful movement</p>
                  </li>
                  <li>
                    <strong>Control</strong>
                    <p>Intentional practice</p>
                  </li>
                  <li>
                    <strong>Connection</strong>
                    <p>Mind, body, community</p>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section
            className="experiences section-anchor"
            id="experiences-content"
            aria-labelledby="experiences-title"
            tabIndex={-1}
          >
            <div className="shell">
              <div className="section-heading">
                <h2 id="experiences-title">Our Experiences</h2>
                <p>Three ways to move. Details and booking on WhatsApp.</p>
              </div>
              <ExperienceCarousel />
            </div>
          </section>
        </div>

        <section
          className="community section-anchor"
          id="community"
          aria-labelledby="community-title"
          tabIndex={-1}
        >
          <div className="community-media">
            <div className="community-image">
              <ResponsiveImage
                name="ocean-community"
                alt="Body Bliss Bali friends sharing time together in the ocean"
                sizes="(max-height: 699px) and (max-width: 900px) 100vw, (max-width: 600px) 36vw, (max-width: 960px) 40vw, (max-width: 1600px) 45vw, 900px"
              />
            </div>
          </div>
          <div className="community-content">
            <div>
              <h2 id="community-title">
                <span className="sr-only">More than a studio. A community.</span>
                <span aria-hidden="true">
                  More than a studio.
                  <span>A community.</span>
                </span>
              </h2>
              <p className="community-intro">
                Body Bliss began with one intention: to share the benefits of
                Pilates and support every movement journey.
              </p>
              <p className="community-statement">
                Pilates anywhere. Intention and connection make the difference.
              </p>
              <ul className="community-values">
                <li>
                  <strong>Move anywhere</strong>
                  <span>Mat. Ocean. Nature.</span>
                </li>
                <li>
                  <strong>Practice together</strong>
                  <span>Support. Learn. Grow.</span>
                </li>
                <li>
                  <strong>Return to life</strong>
                  <span>Move well. Live well.</span>
                </li>
              </ul>
              <a
                className="text-link"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
              >
                Follow our journey
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        <section
          className="contact section-anchor"
          id="contact"
          aria-labelledby="contact-title"
          tabIndex={-1}
        >
          <div className="shell">
            <div className="contact-main">
              <div className="contact-copy">
                <h2 id="contact-title">Stay Connected</h2>
                <p>
                  Join us on the mat, on the water, or wherever movement brings
                  us together.
                </p>
                <a
                  className="button button-coral"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp us
                  <ArrowUpRight />
                </a>
              </div>

              <div className="contact-details">
                <address>
                  <a href="tel:+6281998455654">(+62) 819-9845-5654</a>
                  <a href="mailto:bodyblissbali@gmail.com">
                    bodyblissbali@gmail.com
                  </a>
                  <span>Bali, Indonesia</span>
                </address>
                <nav className="social-links" aria-label="Social media">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Body Bliss Bali on Instagram"
                  >
                    <InstagramIcon />
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Body Bliss Bali on Facebook"
                  >
                    <FacebookIcon />
                  </a>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Message Body Bliss Bali on WhatsApp"
                  >
                    <WhatsAppIcon />
                  </a>
                </nav>
              </div>
            </div>

            <div className="footer-bottom">
              <a className="footer-brand" href="#home">
                Body Bliss Bali
                <span>Pilates Community</span>
              </a>
              <p>Move. Connect. Belong.</p>
              <a className="back-to-top" href="#home">
                Back to top
                <span aria-hidden="true">↑</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
