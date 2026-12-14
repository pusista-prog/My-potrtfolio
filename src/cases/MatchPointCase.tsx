import "./match-point.css";
import CaseMedia from "./CaseMedia";
import type { CaseMediaFile } from "./CaseMedia";

const behance =
  "https://www.behance.net/gallery/249651461/Match-Point-Web-Design-Branding";

// Reserved slots for the original photos/videos. No media URLs are attached yet.
// Keep their Figma proportions when the user supplies the files.
const slots = {
  hero: [921, 485],
  "booking-ctas": [294, 442],
  "booking-flow": [295, 442],
  "phone-closeup": [921, 485],
  "visual-direction": [598, 261],
  coaches: [455, 496],
  community: [456, 496],
  "group-lessons": [144, 313],
  "duo-lessons": [144, 313],
  "private-lessons": [144, 313],
  "website-motion": [921, 639],
  "merchandise-bag": [455, 473],
  "merchandise-shirt": [455, 473],
  "merchandise-poster": [921, 503],
} as const;
type Slot = keyof typeof slots;
// Original files will be attached here after delivery; until then no URLs load.
const mediaFiles: Partial<Record<Slot, CaseMediaFile>> = {};
function Media({ slot }: { slot: Slot }) {
  const [width, height] = slots[slot];
  return (
    <CaseMedia
      slot={slot}
      width={width}
      height={height}
      media={mediaFiles[slot]}
    />
  );
}

export default function MatchPointCase() {
  return (
    <>
      <header className="match-case-header">
        <h1>Match Point</h1>
        <p className="match-case-subtitle">
          I designed a website and visual identity for a Zurich tennis club,
          replacing manual lesson requests on Instagram with an online booking
          flow.
        </p>
        <a
          className="case-behance"
          href={behance}
          target="_blank"
          rel="noopener noreferrer"
        >
          VIEW ON BEHANCE
          <span aria-hidden="true" />
        </a>
      </header>
      <div className="case-overview">
        <section>
          <h2>about</h2>
          <p>
            Match Point is a Switzerland-based tennis club focused on building a
            strong community.
          </p>
        </section>
        <section>
          <h2>pain points</h2>
          <div className="case-overview-points">
            <p>
              1) no website and no convenient way to receive inquiries from
              potential members,
            </p>
            <p>
              2) no distinctive visual identity that would help them stand out
              from their competitors
            </p>
          </div>
        </section>
        <section className="case-role">
          <h2>My role</h2>
          <p>
            Full project ownership: I led the project from member research to
            developer handoff, designing the site architecture, booking flows,
            visual identity, and motion.
          </p>
        </section>
      </div>
      <div className="match-case-flow">
        <Media slot="hero" />
        <section className="case-split case-booking">
          <div className="case-copy">
            <h2>Designing the booking experience</h2>
            <p>
              Booking a lesson needed to be easy to find, while visitors also
              needed clear information about the club. I structured the user
              flow to support both.
            </p>
            <p>
              Previously, an administrator handled lesson requests manually
              through Instagram. I designed an instant booking flow that adapts
              to each lesson type: coach and time selection for private and duo
              lessons, and level-based sessions with available places for
              groups.
            </p>
          </div>
          <div className="case-booking-pair">
            <Media slot="booking-ctas" />
            <Media slot="booking-flow" />
          </div>
        </section>
        <Media slot="phone-closeup" />
        <section className="case-split case-visuals">
          <div className="case-copy">
            <h2>Visuals</h2>
            <p>
              I put together two moodboards, exploring different ways to express
              the club’s identity. To help guide the choice, I designed a survey
              for club members to gather feedback on both directions.
            </p>
            <p>
              Club members’ feedback helped me settle on the bolder direction. I
              then developed a visual concept for the website, using
              tennis-inspired imagery to capture the energy of the game&nbsp;
              and the fun of playing together.
            </p>
          </div>
          <Media slot="visual-direction" />
        </section>
        <div className="case-posters">
          <Media slot="coaches" />
          <Media slot="community" />
        </div>
        <section className="case-colors">
          <div className="case-colors-caption">
            <p>
              Three court-inspired colors and the bright yellow of a tennis ball
            </p>
            <p>=</p>
            <p>
              strong contrast, good readability, and a distinctive visual style
            </p>
          </div>
          <div className="case-three-phones">
            <Media slot="group-lessons" />
            <Media slot="duo-lessons" />
            <Media slot="private-lessons" />
          </div>
        </section>
        <figure className="case-motion">
          <Media slot="website-motion" />
          <figcaption>
            I integrated video and animation into
            <br />
            the website to add a stronger sense of motion and keep the users
            engaged
          </figcaption>
        </figure>
        <div className="case-outcomes">
          <section className="case-outcome-row">
            <h2>Project highlights</h2>
            <div className="case-stats">
              <article>
                <strong>33</strong>
                <p>Club members were surveyed as part of the research</p>
              </article>
              <article>
                <strong>48h</strong>
                <p>Hours from kickoff to concept approval</p>
              </article>
              <article>
                <span className="case-stat-icon" aria-hidden="true" />
                <p>Approved in the first round</p>
              </article>
              <article>
                <span className="case-stat-icon" aria-hidden="true" />
                <p>
                  We began extending the visual system into branded merchandise
                </p>
              </article>
            </div>
          </section>
          <section className="case-outcome-row">
            <h2>Results</h2>
            <div className="case-results-copy">
              <p>
                1) I created the website where users can quickly understand the
                offer and book online, with confirmation by email.
              </p>
              <p>
                2) The club gained a distinctive visual identity that stands out
                and extends seamlessly into merchandise.
              </p>
            </div>
          </section>
        </div>
        <div className="case-merch">
          <div className="case-merch-pair">
            <Media slot="merchandise-bag" />
            <Media slot="merchandise-shirt" />
          </div>
          <Media slot="merchandise-poster" />
        </div>
      </div>
    </>
  );
}
