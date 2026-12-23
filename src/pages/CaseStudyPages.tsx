import '../styles/taskly.css';
import '../styles/case-studies.css';

/* ==========================================================================
   1. Alterra Bills Website
   ========================================================================== */

export function AlterraBillsCaseStudy() {
  return (
    <article className="taskly-page">
      <header className="cs-narrow cs-hero-header">
        <h1 className="cs-title">Alterra Bills: Turning confusing B2B traffic into qualified leads</h1>

        <ul className="cs-meta-pills" aria-label="Project metadata">
          <li className="cs-pill">B2B Web Platform</li>
          <li className="cs-pill">Product Designer</li>
          <li className="cs-pill">7 Months</li>
          <li className="cs-pill">2025</li>
          <li className="cs-pill">Alterra Bills</li>
          <li className="cs-pill cs-pill--icon">
            <img src="/assets/tool-figma.svg" alt="" width={16} height={16} />
            <span>Figma</span>
          </li>
        </ul>

        <p className="cs-lead">
          When Alterra Bills’s founder pitched to potential investors, a painful truth surfaced:
          investors couldn’t figure out what Alterra Bills actually did just by reading the website.
          For a B2B infrastructure company where the website is often the first touchpoint with
          partners, billers, and enterprise clients, unclear positioning was quietly costing real
          business opportunities.
        </p>
      </header>

      {/* Context & Baseline */}
      <section className="cs-section" aria-labelledby="alterra-context">
        <div className="cs-narrow">
          <h2 id="alterra-context" className="cs-h2">
            Testing the Assumption First
          </h2>

          <div className="cs-prose">
            <p>
              Because our internal team knew the billing aggregator business inside out, we couldn’t
              trust our own reading of the site. Before touching a single component, we ran quick
              guerrilla comprehension tests with six people who had zero prior knowledge of Alterra
              Bills—and paired those sessions with an audit of historical lead submission data.
            </p>
          </div>

          <div className="cs-metrics-grid" aria-label="Baseline research findings">
            <div className="cs-metric-card">
              <span className="cs-metric-value">0 / 6</span>
              <span className="cs-metric-label">
                Guerrilla test participants who could accurately describe what Alterra Bills does
              </span>
            </div>
            <div className="cs-metric-card">
              <span className="cs-metric-value">0%</span>
              <span className="cs-metric-label">
                Comprehension rate across core product pages prior to the revamp
              </span>
            </div>
            <div className="cs-metric-card">
              <span className="cs-metric-value">2 wks</span>
              <span className="cs-metric-label">
                From research synthesis to stakeholder-approved wireframes in Figma
              </span>
            </div>
          </div>

          <div className="cs-prose" style={{ marginBlockStart: '24px' }}>
            <p>
              Auditing the existing contact form confirmed the same signal. Submissions showed no
              clear pattern in business types, the form didn’t capture why someone was reaching out,
              and low-intent visitors were converting at the same rate as real B2B prospects. That
              baseline became our before/after anchor.
            </p>
          </div>
        </div>
      </section>

      {/* Process & Benchmarking */}
      <section className="cs-section" aria-labelledby="alterra-process">
        <div className="cs-narrow">
          <h2 id="alterra-process" className="cs-h2">
            Process &amp; Competitive Benchmarking
          </h2>
          <div className="cs-prose">
            <p>
              The revamp spanned seven months from discovery to production launch. I partnered
              closely with marketing and product managers during research and messaging, then worked
              hand-in-hand with frontend engineers through implementation.
            </p>
            <p>
              We benchmarked regional and global B2B payment infrastructure peers to see how they
              explain complex multi-sided products—separating billers, partners, and enterprise APIs
              without overwhelming first-time visitors.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <figure className="cs-figure">
            <img
              src="/assets/cases/alterra/process.png"
              alt="Alterra Bills 7-month discovery, design, and engineering process"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              End-to-end 7-month collaboration across research, marketing, product, and frontend engineering.
            </figcaption>
          </figure>

          <figure className="cs-figure">
            <img
              src="/assets/cases/alterra/benchmark.png"
              alt="Competitive benchmarking analysis for Alterra Bills"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              Competitive benchmarking across payment and billing platforms to identify high-clarity B2B patterns.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* IA & Wireframes */}
      <section className="cs-section" aria-labelledby="alterra-ia">
        <div className="cs-narrow">
          <h2 id="alterra-ia" className="cs-h2">
            Information Architecture &amp; Systematized Pages
          </h2>
          <div className="cs-prose">
            <p>
              We rebuilt the navigation around intent rather than internal org charts. Every
              Solutions sub-page now follows a predictable narrative rhythm—value proposition,
              concrete use cases, integration flow, and a structured lead form—cutting cognitive
              load for visitors while giving the content team a repeatable blueprint.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <div className="cs-media-grid">
            <figure className="cs-media-card">
              <img
                src="/assets/cases/alterra/wireframe.png"
                alt="Alterra Bills Figma wireframes and sitemap structure"
                loading="lazy"
                decoding="async"
              />
              <div className="cs-media-card-body">
                <h3>Full Wireframe Set</h3>
                <p>Mapped and approved with stakeholders within two weeks of research synthesis.</p>
              </div>
            </figure>

            <figure className="cs-media-card">
              <img
                src="/assets/cases/alterra/typography.png"
                alt="Alterra Bills typography and visual hierarchy system"
                loading="lazy"
                decoding="async"
              />
              <div className="cs-media-card-body">
                <h3>Typography &amp; Hierarchy</h3>
                <p>Clear typographic scale built to make dense B2B propositions scannable at a glance.</p>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Final Design */}
      <section className="cs-section" aria-labelledby="alterra-design">
        <div className="cs-narrow">
          <h2 id="alterra-design" className="cs-h2">
            The Revamped Experience
          </h2>
          <div className="cs-prose">
            <p>
              The final desktop experience pairs crisp product storytelling with focused calls to
              action, ensuring investors, billers, and distribution partners immediately grasp how
              Alterra Bills fits into their stack.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <figure className="cs-figure">
            <img
              src="/assets/cases/alterra/desktop.jpg"
              alt="Alterra Bills redesigned desktop pages"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="cs-figcaption">
              Redesigned desktop layouts with consistent section cadence across landing and solution pages.
            </figcaption>
          </figure>

          <figure className="cs-figure">
            <img
              src="/assets/cases/alterra/live.jpg"
              alt="Alterra Bills live production website showcase"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      {/* Impact */}
      <section className="cs-section" aria-labelledby="alterra-impact">
        <div className="cs-narrow">
          <h2 id="alterra-impact" className="cs-h2">
            Impact
          </h2>
          <div className="cs-prose">
            <p>
              The redesign transformed low-intent website visits into a qualified B2B pipeline.
              Post-launch, Alterra Bills saw a clear shift toward higher-quality direct inquiries,
              onboarding multiple new partners and billers acquired straight through the revamped
              platform.
            </p>
          </div>

          <a
            href="https://alterrabills.id"
            target="_blank"
            rel="noopener noreferrer"
            className="cs-external-cta"
          >
            <span>Visit alterrabills.id</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </article>
  );
}

/* ==========================================================================
   2. Tren: Stock Trading
   ========================================================================== */

export function TrenCaseStudy() {
  return (
    <article className="taskly-page">
      <header className="cs-narrow cs-hero-header">
        <h1 className="cs-title">Tren: Digitizing stock trading for a new generation of investors</h1>

        <ul className="cs-meta-pills" aria-label="Project metadata">
          <li className="cs-pill">iOS, Android &amp; Desktop</li>
          <li className="cs-pill">UI/UX Designer</li>
          <li className="cs-pill">1 Year</li>
          <li className="cs-pill">2022</li>
          <li className="cs-pill">United Creative</li>
          <li className="cs-pill">Flutter</li>
        </ul>

        <p className="cs-lead">
          While competing brokerages were already offering seamless mobile trading, Buana Capital
          still relied on manual trading workflows. Working directly with my CEO—an experienced
          investor—I helped design Tren from scratch to bring Buana Capital’s trading experience to
          iOS, Android, and desktop.
        </p>
      </header>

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
              Detail Emiten exploration—balancing dense financial data with fast buy/sell actions.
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
                Explored modular, customizable home screens as a differentiator—then cut it after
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
                Introduced social trader profiles, predictions, and transparent trade tracking—earning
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
              Across hundreds of Figma screens, we structured Tren around six focused surfaces—from
              daily market scanning to following experienced traders. Theme illustrations on Home
              were created by Alzea Arafat.
            </p>
          </div>
        </div>

        <div className="cs-wide">
          <div className="cs-media-grid">
            <figure className="cs-media-card">
              <img src="/assets/cases/tren/home.png" alt="Tren Home screen" loading="lazy" decoding="async" />
              <div className="cs-media-card-body">
                <h3>Home</h3>
                <p>Focused daily overview replacing the overly complex customizable layout from v1.</p>
              </div>
            </figure>

            <figure className="cs-media-card">
              <img src="/assets/cases/tren/market.png" alt="Tren Market screen" loading="lazy" decoding="async" />
              <div className="cs-media-card-body">
                <h3>Market</h3>
                <p>Live index overview with quick filters for global markets, top movers, crypto, currency, and thematic stocks.</p>
              </div>
            </figure>

            <figure className="cs-media-card">
              <img src="/assets/cases/tren/portfolio.png" alt="Tren Portfolio screen" loading="lazy" decoding="async" />
              <div className="cs-media-card-body">
                <h3>Portfolio</h3>
                <p>Clear holdings breakdown paired with historical trading activity at a glance.</p>
              </div>
            </figure>

            <figure className="cs-media-card">
              <img src="/assets/cases/tren/emiten.png" alt="Tren Emiten financial page" loading="lazy" decoding="async" />
              <div className="cs-media-card-body">
                <h3>Emiten’s Page</h3>
                <p>Readable financial statements for quick fundamental checks alongside direct order execution.</p>
              </div>
            </figure>

            <figure className="cs-media-card">
              <img src="/assets/cases/tren/community.png" alt="Tren Community screen" loading="lazy" decoding="async" />
              <div className="cs-media-card-body">
                <h3>Community</h3>
                <p>Follow notable traders, inspect their buy/sell moves, track predictions, and view achievements.</p>
              </div>
            </figure>

            <figure className="cs-media-card">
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
              Once prototypes were signed off, I worked closely with Flutter engineers—guiding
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
          secrets.” In reality, it wasn’t about secrets at all—it was about crafting a digital space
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
              Designing for women aged 18 to 32—spanning university students and young
              professionals—meant setting aside personal taste and listening carefully. I immersed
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
              At the heart of the platform was the <strong>Confession Room</strong>—a space for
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
              Confession Room — designed to make private sharing feel calm, supportive, and human.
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
              The Girl Fest — vibrant campaign storytelling translating community spirit to live events.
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
              good UI isn’t about projecting your own style—it’s about making the people on the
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
