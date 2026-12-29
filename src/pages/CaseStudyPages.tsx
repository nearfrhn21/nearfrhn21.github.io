import '../styles/taskly.css';
import '../styles/case-studies.css';

/* ==========================================================================
   1. Alterra Bills Website
   ========================================================================== */

const ALTERRA_SWATCHES = [
  { hex: 'F47522', bg: '#f47522', lightText: true },
  { hex: '1A345F', bg: '#1a345f', lightText: true },
  { hex: '496FB6', bg: '#496fb6', lightText: true },
  { hex: '0B1628', bg: '#0b1628', lightText: true },
  { hex: '465366', bg: '#465366', lightText: true },
  { hex: '8A93A3', bg: '#8a93a3', lightText: true },
  { hex: 'FFFFFF', bg: '#ffffff', lightText: false, bordered: true },
];

export function AlterraBillsCaseStudy() {
  return (
    <article className="taskly-page">
      {/* Abills/1: Hero & Intro */}
      <header className="cs-narrow cs-hero-header">
        <img
          src="/assets/cases/alterra/logo.png"
          alt="Alterra Bills"
          className="cs-brand-logo"
        />

        <h1 className="cs-title">Website Revamp</h1>

        <ul className="cs-meta-pills" aria-label="Project metadata">
          <li className="cs-pill">Web Designer</li>
          <li className="cs-pill">2025</li>
          <li className="cs-pill">7 Months</li>
          <li className="cs-pill cs-pill--icon">
            <img src="/assets/tool-figma.svg" alt="" width={16} height={16} />
            <span>Figma</span>
          </li>
          <li className="cs-pill cs-pill--icon">
            <img src="/assets/cases/alterra/gemini-cli.svg" alt="" width={16} height={16} />
            <span>Gemini CLI</span>
          </li>
        </ul>

        <p className="cs-lead">
          Alterra Bills is a Bill Payment aggregator that connects between Provider (Biller) and
          Front Channel Partners to sell a digital product such as e-Money, Token PLN, Mobile Data,
          etc.
        </p>
      </header>

      {/* Abills/2: Context & Problem + Before Revamp + Goals */}
      <section className="cs-section" aria-labelledby="alterra-context">
        <div className="cs-narrow">
          <h2 id="alterra-context" className="cs-h2">
            Context &amp; Problem
          </h2>

          <div className="cs-prose">
            <p>
              When the business owner pitched to investors, Alterra Bills’s potential investors
              couldn’t understand what Alterra Bills actually does just from reading the website.
              For a B2B company where the website is often the first touchpoint with potential
              partners and clients, this was a fundamental failure.
            </p>
            <p>
              Before we start, we needed to test the assumption. We already knew the business
              inside out, which meant we couldn’t trust our own reading of the pages. We needed to
              test with people who had zero prior knowledge of Alterra Bills.
            </p>
          </div>

          <div className="cs-metrics-grid cs-metrics-grid--two" aria-label="Baseline research findings">
            <div className="cs-metric-card">
              <span className="cs-metric-value cs-metric-value--accent">0/6</span>
              <span className="cs-metric-label">
                Guerrilla test participants to describe the business
              </span>
            </div>
            <div className="cs-metric-card">
              <span className="cs-metric-value cs-metric-value--accent">0%</span>
              <span className="cs-metric-label">
                Comprehension rate on core product pages
              </span>
            </div>
          </div>

          <div className="cs-prose" style={{ marginBlockStart: '24px' }}>
            <p>
              Before designing anything, I had one measurable data point from the existing website:{' '}
              <strong>the submission form data</strong>. This became the before/after comparison
              anchor.
            </p>
            <ul className="cs-bullet-list">
              <li>No pattern in the types of businesses submitting</li>
              <li>Form structure didn’t capture why someone was reaching out</li>
              <li>Unfit visitors converted at the same rate as real prospects</li>
            </ul>
          </div>

          <div className="cs-goal-box">
            <h3 className="cs-goal-heading">Goals</h3>
            <p className="cs-goal-text">
              Revamp the platform UI and information architecture to turn confusing, low-intent site
              traffic into qualified investor leads and protect vital business opportunities.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <figure className="cs-figure">
            <img
              src="/assets/cases/alterra/before-revamp.jpg"
              alt="Alterra Bills website before the revamp"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              Before Revamp: vague headline and generic illustration failed to explain Alterra Bills’s B2B aggregator model.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Abills/3: Design Process */}
      <section className="cs-section" aria-labelledby="alterra-process">
        <div className="cs-narrow">
          <h2 id="alterra-process" className="cs-h2">
            Design Process
          </h2>
        </div>

        <div className="cs-wide">
          <div className="cs-steps-grid cs-steps-grid--four">
            <div className="cs-step-card">
              <img
                src="/assets/cases/alterra/icon-discovery.svg"
                alt=""
                aria-hidden="true"
                className="cs-step-icon"
              />
              <h3 className="cs-step-title">Discovery &amp; Research</h3>
              <p className="cs-step-desc">
                I started by defining the core problem, then ran guerrilla tests with participants
                unfamiliar with Alterra Bills to uncover first-impression gaps. I also conducted
                competitor benchmarking to analyze how similar platforms structured and presented
                their product information.
              </p>
            </div>

            <div className="cs-step-card">
              <img
                src="/assets/cases/alterra/icon-design.svg"
                alt=""
                aria-hidden="true"
                className="cs-step-icon"
              />
              <h3 className="cs-step-title">Design &amp; Iteration</h3>
              <p className="cs-step-desc">
                I rebuilt the navigation into a purposeful structure where each Solutions sub-page
                follows a consistent sectioning pattern. This took several rounds of iteration to
                align stakeholder needs across BoD, Business, Marketing, Product, and Tech.
              </p>
              <p className="cs-step-note">
                <strong>Key Decisions:</strong> Brought the FAQ back to the homepage, removed
                confusing Payment Channel details, and shifted the product narrative to be
                solution-based.
              </p>
            </div>

            <div className="cs-step-card">
              <img
                src="/assets/cases/alterra/icon-dev.svg"
                alt=""
                aria-hidden="true"
                className="cs-step-icon"
              />
              <h3 className="cs-step-title">Development</h3>
              <p className="cs-step-desc">
                During development, I used WordPress Studio to set up the folder structure and local
                environment, applying my styling knowledge alongside Gemini CLI to accelerate the
                build. Since I had no prior experience with motion design, I went through several
                rounds of iteration to get the animations right.
              </p>
            </div>

            <div className="cs-step-card">
              <img
                src="/assets/cases/alterra/icon-monitor.svg"
                alt=""
                aria-hidden="true"
                className="cs-step-icon"
              />
              <h3 className="cs-step-title">Monitoring</h3>
              <p className="cs-step-desc">
                After launch, I monitored overall website performance to identify pain points and
                prioritize opportunities for the next round of improvements.
              </p>
            </div>
          </div>

          <figure className="cs-figure">
            <img
              src="/assets/cases/alterra/process-board.jpg"
              alt="Alterra Bills research, competitive benchmarking, sitemap, and wireframe board"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              Research board spanning competitive benchmarking, page audit annotations, copy matrix, sitemap, and wireframes.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Abills/5: Final Design & Design System */}
      <section className="cs-section" aria-labelledby="alterra-design">
        <div className="cs-narrow">
          <h2 id="alterra-design" className="cs-h2">
            Final Design
          </h2>

          <div className="cs-abills-palette" aria-label="Alterra Bills color palette">
            {ALTERRA_SWATCHES.map((s) => (
              <div
                key={s.hex}
                className={s.bordered ? 'cs-abills-swatch cs-abills-swatch--bordered' : 'cs-abills-swatch'}
                style={{
                  backgroundColor: s.bg,
                  color: s.lightText ? '#ffffff' : '#1b1c20',
                }}
              >
                <span>{s.hex}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cs-wide">
          <div className="cs-abills-final-grid">
            <figure className="cs-figure" style={{ margin: 0 }}>
              <img
                src="/assets/cases/alterra/final-screens.jpg"
                alt="Alterra Bills final homepage and FAQ screens"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="cs-figcaption">
                Final responsive desktop pages: solution-first hero, partner trust strip, and homepage FAQ.
              </figcaption>
            </figure>

            <figure className="cs-figure" style={{ margin: 0 }}>
              <img
                src="/assets/cases/alterra/typography-testing.png"
                alt="Alterra Bills typography scale and button hierarchy"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="cs-figcaption">
                Typography &amp; component scale tested across headings, body text, and CTA buttons.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Abills/6: Impact & Note */}
      <section className="cs-section" aria-labelledby="alterra-impact">
        <div className="cs-narrow">
          <h2 id="alterra-impact" className="cs-h2">
            Impact
          </h2>
          <div className="cs-prose">
            <p>
              Following the revamp, Alterra Bills landed several new partners and billers directly
              through the website, a pipeline that continues to grow today. Restructuring the site
              also reduced low-intent traffic, shifting inquiries toward qualified investor leads
              and protecting valuable business opportunities.
            </p>
          </div>

          <a
            href="https://alterrabills.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="cs-external-cta"
          >
            <span>Visit Website</span>
            <span aria-hidden="true">↗</span>
          </a>

          <p className="cs-note-callout">
            <strong>Note:</strong> Beyond UI design, I created the supporting visual assets in
            Photoshop, including the business diagram illustrations explaining Alterra Bills’s
            positioning and directed the company photoshoot for the About Us page. Both remain in
            use today as part of the brand’s ongoing visual identity.
          </p>
        </div>

        <div className="cs-wide">
          <figure className="cs-figure">
            <img
              src="/assets/cases/alterra/impact-laptop.jpg"
              alt="Alterra Bills revamped website live on laptop"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>
    </article>
  );
}

/* ==========================================================================
   2. Tren: Stock Trading
   ========================================================================== */

const TREN_SWATCHES = [
  { hex: '5414DB', bg: '#5414db', lightText: true },
  { hex: '02E1B2', bg: '#02e1b2', lightText: false },
  { hex: 'E50449', bg: '#e50449', lightText: true },
  { hex: '29383D', bg: '#29383d', lightText: true },
  { hex: '488CFD', bg: '#488cfd', lightText: true },
  { hex: '8E2F00', bg: '#8e2f00', lightText: true },
  { hex: 'E85200', bg: '#e85200', lightText: true },
];

export function TrenCaseStudy() {
  return (
    <article className="taskly-page">
      <header className="cs-narrow cs-hero-header">
        <img
          src="/assets/cases/tren/logo.png"
          alt="Tren"
          className="cs-brand-logo"
        />

        <h1 className="cs-title">Tren: Stock trading app</h1>

        <ul className="cs-meta-pills" aria-label="Project metadata">
          <li className="cs-pill">UI/UX Designer</li>
          <li className="cs-pill">2022</li>
          <li className="cs-pill">1 Year</li>
          <li className="cs-pill cs-pill--icon">
            <img src="/assets/tool-figma.svg" alt="" width={16} height={16} />
            <span>Figma</span>
          </li>
          <li className="cs-pill">United Creative</li>
          <li className="cs-pill">Flutter</li>
        </ul>

        <p className="cs-lead">
          Built for Android, iOS, and desktop, Tren is a stock trading platform designed to
          digitize Buana Capital’s trading operations. I collaborated directly with the firm’s
          Director, leveraging their deep industry expertise to transform complex investment
          workflows into a digital experience.
        </p>
      </header>

      {/* Design System & Screen Overview (Figma 58:3463) */}
      <section className="cs-section" aria-labelledby="tren-system">
        <div className="cs-narrow">
          <h2 id="tren-system" className="cs-h2">
            Visual Language &amp; UI System
          </h2>
          <div className="cs-abills-palette" aria-label="Tren color palette">
            {TREN_SWATCHES.map((s) => (
              <div
                key={s.hex}
                className="cs-abills-swatch"
                style={{
                  backgroundColor: s.bg,
                  color: s.lightText ? '#ffffff' : '#1b1c20',
                }}
              >
                <span>{s.hex}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cs-wide">
          <figure className="cs-figure">
            <img
              src="/assets/cases/tren/ui-board.jpg"
              alt="Tren UI system featuring detail emiten overview, transaction badges, community voting, and button states"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              Tren UI system: stock detail overview, transaction badges, community voting cards, and interactive button states.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Context & Challenges */}
      <section className="cs-section" aria-labelledby="tren-context">
        <div className="cs-narrow">
          <h2 id="tren-context" className="cs-h2">
            Context &amp; Early-Career Constraints
          </h2>
          <div className="cs-prose">
            <p>
              Without a digital pipeline for onboarding and order execution, Buana Capital struggled
              to attract younger retail investors and scale its operations. Stepping into this
              project early in my design career meant navigating three real-world constraints at
              once:
            </p>
            <ul className="cs-bullet-list">
              <li>
                <strong>Independent design execution:</strong> Owned end-to-end UI/UX alongside a
                single product manager.
              </li>
              <li>
                <strong>Indirect stakeholder alignment:</strong> Client feedback often passed
                through intermediaries, creating friction around product goals.
              </li>
              <li>
                <strong>Zero visual baseline:</strong> Built every component and trading pattern
                without an existing brand or design system to lean on.
              </li>
            </ul>
          </div>
        </div>

        <div className="cs-wide">
          <figure className="cs-figure">
            <img
              src="/assets/cases/tren/detail-emiten.jpg"
              alt="Tren stock detail screen showing financial statements and trading actions"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              Detail Emiten exploration, balancing dense financial data with fast buy/sell actions.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Three Iterations */}
      <section className="cs-section" aria-labelledby="tren-iterations">
        <div className="cs-narrow">
          <h2 id="tren-iterations" className="cs-h2">
            Three Iterations of Testing &amp; Pivoting
          </h2>
          <div className="cs-prose">
            <p>
              Because traditional brokerage workflows had barely changed in years, reinventing too
              much risked confusing users and losing stakeholder trust. We moved through three
              distinct iterations before locking high-fidelity UI:
            </p>
          </div>

          <div className="cs-steps-grid">
            <div className="cs-step-card">
              <span className="cs-step-num">Iteration 01</span>
              <h3 className="cs-step-title">Exploring Customization</h3>
              <p className="cs-step-desc">
                Explored modular, customizable home screens as a differentiator, then cut it after
                weighing engineering complexity against actual investor value.
              </p>
            </div>

            <div className="cs-step-card">
              <span className="cs-step-num">Iteration 02</span>
              <h3 className="cs-step-title">Streamlined MVP</h3>
              <p className="cs-step-desc">
                Stripped back to a clean trading MVP and tested directly with the board. Core flows
                worked, but testing exposed usability gaps and a missing UVP.
              </p>
            </div>

            <div className="cs-step-card">
              <span className="cs-step-num">Iteration 03</span>
              <h3 className="cs-step-title">Community-Driven Pivot</h3>
              <p className="cs-step-desc">
                Introduced social trader profiles, predictions, and transparent trade tracking, earning
                full stakeholder buy-in to advance into high-fidelity UI.
              </p>
            </div>
          </div>
        </div>

        <div className="cs-wide">
          <figure className="cs-figure">
            <img
              src="/assets/cases/tren/wireframe.png"
              alt="Tren early wireframes across trading and community flows"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              Iterative wireframes exploring portfolio hierarchy, market discovery, and community feeds.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Core Features */}
      <section className="cs-section" aria-labelledby="tren-features">
        <div className="cs-narrow">
          <h2 id="tren-features" className="cs-h2">
            Core App Experience
          </h2>
          <div className="cs-prose">
            <p>
              Across hundreds of Figma screens, we structured Tren around six focused surfaces, from
              daily market scanning to following experienced traders. Theme illustrations on Home
              were created by Alzea Arafat.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <div className="cs-media-grid cs-media-grid--tren">
            <figure className="cs-media-card tren-card--home">
              <img src="/assets/cases/tren/home.png" alt="Tren Home screen" loading="lazy" decoding="async" />
              <div className="cs-media-card-body">
                <h3>Home</h3>
                <p>Focused daily overview replacing the overly complex customizable layout from v1.</p>
              </div>
            </figure>

            <figure className="cs-media-card tren-card--emiten">
              <img src="/assets/cases/tren/emiten.png" alt="Tren Emiten financial page" loading="lazy" decoding="async" />
              <div className="cs-media-card-body">
                <h3>Emiten’s Page</h3>
                <p>Readable financial statements for quick fundamental checks alongside direct order execution.</p>
              </div>
            </figure>

            <figure className="cs-media-card tren-card--market">
              <img src="/assets/cases/tren/market.png" alt="Tren Market screen" loading="lazy" decoding="async" />
              <div className="cs-media-card-body">
                <h3>Market</h3>
                <p>Live index overview with quick filters for global markets, top movers, crypto, currency, and thematic stocks.</p>
              </div>
            </figure>

            <figure className="cs-media-card tren-card--portfolio">
              <img src="/assets/cases/tren/portfolio.png" alt="Tren Portfolio screen" loading="lazy" decoding="async" />
              <div className="cs-media-card-body">
                <h3>Portfolio</h3>
                <p>Clear holdings breakdown paired with historical trading activity at a glance.</p>
              </div>
            </figure>

            <figure className="cs-media-card tren-card--community">
              <img src="/assets/cases/tren/community.png" alt="Tren Community screen" loading="lazy" decoding="async" />
              <div className="cs-media-card-body">
                <h3>Community</h3>
                <p>Follow notable traders, inspect their buy/sell moves, track predictions, and view achievements.</p>
              </div>
            </figure>

            <figure className="cs-media-card tren-card--settings">
              <img src="/assets/cases/tren/settings.png" alt="Tren Settings screen" loading="lazy" decoding="async" />
              <div className="cs-media-card-body">
                <h3>Settings</h3>
                <p>Account management, security preferences, and theme controls.</p>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Dark Mode */}
      <section className="cs-section" aria-labelledby="tren-darkmode">
        <div className="cs-narrow">
          <h2 id="tren-darkmode" className="cs-h2">
            Building Dark Mode Before Figma Variables
          </h2>
          <div className="cs-prose">
            <p>
              Tren started as a light-first app, but dark mode became a late-stage requirement
              mid-development. Because Figma didn’t have Variables back in 2022, adapting the
              interface under tight deadlines meant carefully re-tuning contrast, candlestick
              colors, and elevation screen by screen.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <figure className="cs-figure cs-figure--dark">
            <img
              src="/assets/cases/tren/darkmode-1.jpg"
              alt="Tren dark mode screens overview"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure className="cs-figure cs-figure--dark">
            <img
              src="/assets/cases/tren/darkmode-2.png"
              alt="Tren dark mode detail screens"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      {/* Handover & Retrospective */}
      <section className="cs-section" aria-labelledby="tren-takeaways">
        <div className="cs-narrow">
          <h2 id="tren-takeaways" className="cs-h2">
            Handover, Outcome &amp; Honest Takeaways
          </h2>
          <div className="cs-prose">
            <p>
              Once prototypes were signed off, I worked closely with Flutter engineers, guiding
              asset slicing, styling details, and running screen-by-screen visual QA until launch.
            </p>
            <p>
              Tren shipped on both the App Store and Google Play Store. However, real-world adoption
              stayed low largely due to friction in the legacy manual registration process, and the
              app is no longer actively maintained. Even so, the project shaped two habits I carry
              into every build today:
            </p>
            <ul className="cs-bullet-list">
              <li>
                <strong>Hold firm on acceptance criteria:</strong> Preventing mid-sprint scope
                drifts protects both timeline efficiency and design coherence.
              </li>
              <li>
                <strong>Design for the stack from day one:</strong> Accounting for Flutter early
                would have let me ship proper font-scaling and token specs before engineering began.
              </li>
            </ul>
          </div>

          <a
            href="https://apps.apple.com/id/app/tren-investasi-saham/id1570771595?platform=iphone"
            target="_blank"
            rel="noopener noreferrer"
            className="cs-external-cta"
          >
            <span>View App Store Listing</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </article>
  );
}

/* ==========================================================================
   3. Rahasia Gadis
   ========================================================================== */

export function RahasiaGadisCaseStudy() {
  return (
    <article className="taskly-page">
      <header className="cs-narrow cs-hero-header">
        <h1 className="cs-title">Rahasia Gadis: Designing a safe, personal space for women</h1>

        <ul className="cs-meta-pills" aria-label="Project metadata">
          <li className="cs-pill">Community Web &amp; Landing Page</li>
          <li className="cs-pill">UI Designer</li>
          <li className="cs-pill">1 Year</li>
          <li className="cs-pill">2022</li>
          <li className="cs-pill">United Creative</li>
        </ul>

        <p className="cs-lead">
          When I first heard “Rahasia Gadis,” my immediate thought was, “Great, now I’m designing
          secrets.” In reality, it wasn’t about secrets at all. It was about crafting a digital space
          that felt warm, welcoming, and emotionally safe for Indonesia’s largest women’s community.
        </p>
      </header>

      {/* Understanding the Audience */}
      <section className="cs-section" aria-labelledby="rg-audience">
        <div className="cs-narrow">
          <h2 id="rg-audience" className="cs-h2">
            Stepping Outside My Own Perspective
          </h2>
          <div className="cs-prose">
            <p>
              Designing for women aged 18 to 32 (spanning university students and young
              professionals) meant setting aside personal taste and listening carefully. I immersed
              myself in Rahasia Gadis’s social media community, observing how members spoke to one
              another, what visual tones resonated with them, and what made them feel comfortable
              opening up.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <figure className="cs-figure">
            <img
              src="/assets/cases/rahasia/events.jpg"
              alt="Rahasia Gadis community events page design"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              Events experience designed to match the warmth and expressiveness of Rahasia Gadis’s social presence.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Two-Phase Scope */}
      <section className="cs-section" aria-labelledby="rg-scope">
        <div className="cs-narrow">
          <h2 id="rg-scope" className="cs-h2">
            Project Scope &amp; My Role
          </h2>
          <div className="cs-prose">
            <p>
              As UI Designer, I led the visual language alongside initial sitemaps and page
              wireframes. The engagement evolved across two closely connected tracks:
            </p>
          </div>

          <div className="cs-steps-grid cs-steps-grid--two">
            <div className="cs-step-card">
              <span className="cs-step-num">Phase 01</span>
              <h3 className="cs-step-title">Core Community Website</h3>
              <p className="cs-step-desc">
                Built a platform for private sharing, stories, and community events tailored to feel
                approachable rather than clinical.
              </p>
            </div>

            <div className="cs-step-card">
              <span className="cs-step-num">Phase 02</span>
              <h3 className="cs-step-title">Supporting Landing Page</h3>
              <p className="cs-step-desc">
                Created a focused campaign landing page to funnel social media audiences directly
                into the main web platform, then circled back to refine the core site.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Experiences */}
      <section className="cs-section" aria-labelledby="rg-experiences">
        <div className="cs-narrow">
          <h2 id="rg-experiences" className="cs-h2">
            Confession Room &amp; The Girl Fest
          </h2>
          <div className="cs-prose">
            <p>
              At the heart of the platform was the <strong>Confession Room</strong>, a space for
              private, judgment-free sharing open to everyone, anchored around the everyday stories
              of young women. Alongside it, we designed dedicated festival surfaces like{' '}
              <strong>The Girl Fest</strong> to bridge online community energy with offline events.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <figure className="cs-figure">
            <img
              src="/assets/cases/rahasia/confession.jpg"
              alt="Rahasia Gadis Confession Room interface"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              Confession Room: designed to make private sharing feel calm, supportive, and human.
            </figcaption>
          </figure>

          <figure className="cs-figure">
            <img
              src="/assets/cases/rahasia/tgf.jpg"
              alt="The Girl Fest event showcase page"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              The Girl Fest: vibrant campaign storytelling translating community spirit to live events.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Reflection */}
      <section className="cs-section" aria-labelledby="rg-reflection">
        <div className="cs-narrow">
          <h2 id="rg-reflection" className="cs-h2">
            Reflection
          </h2>
          <div className="cs-prose">
            <p>
              Rahasia Gadis was a lesson in observation and flexibility. Sitemaps shifted as
              priorities evolved between the main platform and campaign landing pages, and designing
              for an audience whose daily perspective differed from my own reinforced a core truth:
              good UI isn’t about projecting your own style, it’s about making the people on the
              other side feel understood.
            </p>
          </div>

          <a
            href="https://rahasiagadis.com/about-us"
            target="_blank"
            rel="noopener noreferrer"
            className="cs-external-cta"
          >
            <span>Visit rahasiagadis.com</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </article>
  );
}

/* ==========================================================================
   4. Telkomsel Omnichannel
   ========================================================================== */

export function TelkomselCaseStudy() {
  return (
    <article className="taskly-page">
      <header className="cs-narrow cs-hero-header">
        <h1 className="cs-title">Telkomsel Omnichannel: Boosting paket data transactions on Sepulsa</h1>

        <ul className="cs-meta-pills" aria-label="Project metadata">
          <li className="cs-pill">Omnichannel Campaign</li>
          <li className="cs-pill">Product Designer</li>
          <li className="cs-pill">2 Weeks</li>
          <li className="cs-pill">2023</li>
          <li className="cs-pill">Alterra Bills</li>
        </ul>

        <p className="cs-lead">
          Omnichannel blends multiple retail channels (physical stores, websites, social media, and
          apps) into one seamless shopping experience. Initiated by Business Development to address
          low transaction volume in specific Telkomsel channels, this two-week project focused on
          running targeted paket data campaigns on Sepulsa.com without disrupting the platform’s
          existing BAU flow.
        </p>
      </header>

      {/* Understand & Research */}
      <section className="cs-section" aria-labelledby="telkomsel-understand">
        <div className="cs-narrow">
          <h2 id="telkomsel-understand" className="cs-h2">
            Understand &amp; Research
          </h2>

          <div className="cs-steps-grid cs-steps-grid--two">
            <div className="cs-step-card">
              <span className="cs-step-num">Problem</span>
              <h3 className="cs-step-title">Low Channel Awareness</h3>
              <p className="cs-step-desc">
                Users simply weren’t aware of the promotional channel, resulting in low transaction
                numbers despite competitive 1–7% discounts.
              </p>
            </div>

            <div className="cs-step-card">
              <span className="cs-step-num">Challenge</span>
              <h3 className="cs-step-title">Zero Control Over 3rd-Party URLs</h3>
              <p className="cs-step-desc">
                Sepulsa only acted as a bridge to external URLs. Any funnel had to reduce friction
                without breaking the smoothly running core checkout experience.
              </p>
            </div>
          </div>

          <div className="cs-prose" style={{ marginBlockStart: '24px' }}>
            <p>
              Mapping the user journey exposed the real bottleneck: <strong>too many redirects</strong>.
              Expecting a shopper to jump through multiple handoffs just to save 1–7% on a data
              package was a recipe for drop-off. I also interviewed the previous product designer
              and engineer to understand technical constraints before sketching solutions.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <figure className="cs-figure">
            <img
              src="/assets/cases/telkomsel/user-flow.png"
              alt="Telkomsel Omnichannel user flow diagram highlighting redirect friction"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              User journey audit mapping every redirect between Sepulsa.com and the third-party Telkomsel destination.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Wireframe Explorations */}
      <section className="cs-section" aria-labelledby="telkomsel-wireframes">
        <div className="cs-narrow">
          <h2 id="telkomsel-wireframes" className="cs-h2">
            Three Wireframe Directions &amp; Transition Screen
          </h2>
          <div className="cs-prose">
            <p>
              Rather than burning engineering resources building multiple funnels, I explored three
              distinct entry-point concepts alongside a guided transition screen, then pitched them
              with Product Manager Tjuaca to align stakeholders on a single high-intent winner.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <div className="cs-media-grid">
            <figure className="cs-media-card">
              <img
                src="/assets/cases/telkomsel/wireframe-1.png"
                alt="First wireframe placing Telkomsel promo at product category level"
                loading="lazy"
                decoding="async"
              />
              <div className="cs-media-card-body">
                <h3>Wireframe 1: Product Category Entry</h3>
                <p>Strong awareness, but collided with the existing “Paket Data” category and caused navigation confusion.</p>
              </div>
            </figure>

            <figure className="cs-media-card">
              <img
                src="/assets/cases/telkomsel/wireframe-2.png"
                alt="Second wireframe using homepage banners and articles"
                loading="lazy"
                decoding="async"
              />
              <div className="cs-media-card-body">
                <h3>Wireframe 2: Homepage Banners &amp; Articles</h3>
                <p>Broad reach on the homepage, but diluted intent by targeting visitors shopping for other products.</p>
              </div>
            </figure>

            <figure className="cs-media-card">
              <img
                src="/assets/cases/telkomsel/wireframe-3.png"
                alt="Third wireframe placing a contextual banner directly inside the Paket Data page"
                loading="lazy"
                decoding="async"
              />
              <div className="cs-media-card-body">
                <h3>Wireframe 3: Contextual Paket Data Banner (Selected)</h3>
                <p>Placed directly inside the Paket Data page to capture users already primed to purchase mobile data.</p>
              </div>
            </figure>

            <figure className="cs-media-card">
              <img
                src="/assets/cases/telkomsel/transition.png"
                alt="Guided transition screen preparing users for external redirect"
                loading="lazy"
                decoding="async"
              />
              <div className="cs-media-card-body">
                <h3>Guided Transition Screen</h3>
                <p>Eliminated the feeling of “jumping into the unknown” by clearly breaking down the handoff step by step.</p>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Final Design */}
      <section className="cs-section" aria-labelledby="telkomsel-final">
        <div className="cs-narrow">
          <h2 id="telkomsel-final" className="cs-h2">
            Final Design
          </h2>
          <div className="cs-prose">
            <p>
              With Wireframe #3 approved, we shipped the contextual promo banner directly inside the
              Sepulsa Paket Data flow, keeping the core BAU checkout untouched while smoothly routing
              high-intent Telkomsel buyers into the omnichannel campaign.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <div className="cs-media-grid">
            <figure className="cs-figure" style={{ margin: 0 }}>
              <img
                src="/assets/cases/telkomsel/final-1.png"
                alt="Final Telkomsel Omnichannel banner inside Sepulsa Paket Data"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <figure className="cs-figure" style={{ margin: 0 }}>
              <img
                src="/assets/cases/telkomsel/final-2.png"
                alt="Final Telkomsel Omnichannel transition and checkout flow"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Results & Takeaways */}
      <section className="cs-section" aria-labelledby="telkomsel-metrics">
        <div className="cs-narrow">
          <h2 id="telkomsel-metrics" className="cs-h2">
            Impact &amp; Key Takeaways
          </h2>

          <div className="cs-metrics-grid" aria-label="Campaign performance metrics">
            <div className="cs-metric-card">
              <span className="cs-metric-value cs-metric-value--accent">+17.63%</span>
              <span className="cs-metric-label">Increase in qualified campaign leads</span>
            </div>
            <div className="cs-metric-card">
              <span className="cs-metric-value cs-metric-value--accent">+63%</span>
              <span className="cs-metric-label">Jump in conversion rate</span>
            </div>
            <div className="cs-metric-card">
              <span className="cs-metric-value cs-metric-value--accent">12×</span>
              <span className="cs-metric-label">Boost in completed transactions</span>
            </div>
          </div>

          <div className="cs-prose" style={{ marginBlockStart: '24px' }}>
            <p>
              This sprint reinforced that product design is all about focused iteration, and being
              proactive with validation. Bringing A/B testing into the process earlier would have
              surfaced clearer quantitative signals sooner and reduced our reliance on post-launch
              adjustments.
            </p>
          </div>

          <a
            href="https://sepulsa.com/transaction/paket-data"
            target="_blank"
            rel="noopener noreferrer"
            className="cs-external-cta"
          >
            <span>Visit Sepulsa Paket Data</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </article>
  );
}
