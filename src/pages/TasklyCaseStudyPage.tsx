import '../styles/taskly.css';
import { TasklyInteractive } from '../components/TasklyInteractive';

const SWATCHES = [
  { hex: 'FF892C', bg: '#ff892c', lightText: false },
  { hex: '2CFF76', bg: '#2cff76', lightText: false },
  { hex: '000000', bg: '#000000', lightText: true },
  { hex: '333333', bg: '#333333', lightText: true },
  { hex: '535461', bg: '#535461', lightText: true },
  { hex: '8C8E8C', bg: '#8c8e8c', lightText: true },
  { hex: 'FFFFFF', bg: '#ffffff', lightText: false, bordered: true },
];

const TYPE_SPECS = [
  { label: 'Large', spec: '40px/126%', className: 'type-sample--large' },
  { label: 'Body/Regular', spec: '15px/144%', className: 'type-sample--body' },
  { label: 'Body/Small', spec: '12px/normal', className: 'type-sample--small' },
  { label: 'Button/Active', spec: '13px/157%', className: 'type-sample--btn-active' },
  { label: 'Button/Enabled', spec: '13px/157%', className: 'type-sample--btn-enabled' },
];

function AntigravityMiniIcon({ size = 16 }: { size?: number }) {
  return (
    <span
      className="cs-ag-icon"
      style={{ inlineSize: size, blockSize: size }}
      aria-hidden="true"
    >
      <span className="ag-mask-layer cs-ag-mask-layer">
        <span className="ag-piece ag-piece-1"><img src="/assets/tool-ag-1.svg" alt="" /></span>
        <span className="ag-piece ag-piece-2"><img src="/assets/tool-ag-2.svg" alt="" /></span>
        <span className="ag-piece ag-piece-3"><img src="/assets/tool-ag-3.svg" alt="" /></span>
        <span className="ag-piece ag-piece-3b"><img src="/assets/tool-ag-3.svg" alt="" /></span>
        <span className="ag-piece ag-piece-4"><img src="/assets/tool-ag-4.svg" alt="" /></span>
        <span className="ag-piece ag-piece-5"><img src="/assets/tool-ag-5.svg" alt="" /></span>
        <span className="ag-piece ag-piece-6"><img src="/assets/tool-ag-6.svg" alt="" /></span>
        <span className="ag-piece ag-piece-7"><img src="/assets/tool-ag-7.svg" alt="" /></span>
        <span className="ag-piece ag-piece-8"><img src="/assets/tool-ag-8.svg" alt="" /></span>
        <span className="ag-piece ag-piece-9"><img src="/assets/tool-ag-9.svg" alt="" /></span>
        <span className="ag-piece ag-piece-10"><img src="/assets/tool-ag-10.svg" alt="" /></span>
      </span>
    </span>
  );
}

export function TasklyCaseStudyPage() {
  return (
    <article className="taskly-page">
      {/* Header & Intro */}
      <header className="cs-narrow cs-hero-header">
        <h1 className="cs-title">Taskly: Your Mac’s everyday carry</h1>

        <ul className="cs-meta-pills" aria-label="Project metadata">
          <li className="cs-pill">Mac Apps</li>
          <li className="cs-pill">Design Engineer</li>
          <li className="cs-pill">2 Weeks</li>
          <li className="cs-pill">2026</li>
          <li className="cs-pill cs-pill--icon">
            <img src="/assets/tool-figma.svg" alt="" width={16} height={16} />
            <span>Figma</span>
          </li>
          <li className="cs-pill cs-pill--icon">
            <AntigravityMiniIcon size={16} />
            <span>Antigravity</span>
          </li>
        </ul>

        <p className="cs-lead">
          Imagine Batman’s utility belt, but for your Mac. Taskly cuts the barrier between you and
          the job to be done. We’ve all had that moment where an amazing idea strikes, only for it
          to vanish within seconds, and no matter how hard you try to recall it, it’s gone. Guess
          what? You won’t have to struggle to remember your best ideas anymore. Taskly catches them
          for you.
        </p>
      </header>

      {/* Context & Problem */}
      <section className="cs-section cs-context-section" aria-labelledby="heading-context">
        <div className="cs-narrow">
          <h2 id="heading-context" className="cs-h2">
            Context &amp; Problem
          </h2>

          <div className="cs-prose">
            <p>
              Managing tasks across multiple roles when doing product design, graduate research,
              freelance projects, and daily operations usually means relying on heavy workspace
              tools like Notion, Obsidian, or Evernote.
            </p>
            <p>
              However, working on limited MacBook storage alongside large design files and video
              assets makes storage-heavy desktop apps a real constraint. Beyond disk space, these
              tools usually create workflow duplication. When engineering teams already track sprint
              work in Jira, maintaining a separate personal task database means logging everything
              twice.
            </p>
            <p>
              For people with a &ldquo;chaotic-organized&rdquo; workflow who capture quick thoughts,
              track fragmented to-dos, and jump between projects.{' '}
              <strong>
                Making traditional note-taking apps introduce too much structural overhead before we
                can write a single line.
              </strong>
            </p>
          </div>
        </div>

        <div className="cs-opportunity-row">
          <div className="cs-opportunity-callout" aria-hidden="true">
            <span className="cs-opportunity-pill">
              <span>Opportunity</span>
              <img
                src="/assets/taskly-opportunity-check.svg"
                alt=""
                width={16}
                height={16}
              />
            </span>
            <span className="cs-opportunity-line" />
            <span className="cs-opportunity-bracket" />
          </div>

          <p className="cs-opportunity-text">
            Taskly started from a simple need: a <strong>zero-friction</strong>, accessible
            productivity space tucked directly under the MacBook notch that keeps tasks, quick
            notes, a timer, and a schedule accessible without clutter.
          </p>
        </div>
      </section>

      {/* Design Process */}
      <section className="cs-section" aria-labelledby="heading-process">
        <div className="cs-narrow cs-heading-row">
          <h2 id="heading-process" className="cs-h2">
            Design Process
          </h2>
          <div className="cs-tool-pills">
            <span className="cs-pill cs-pill--icon">
              <AntigravityMiniIcon size={20} />
              <span>Antigravity</span>
            </span>
            <span className="cs-pill cs-pill--icon">
              <img src="/assets/tool-figma.svg" alt="" width={20} height={20} />
              <span>Figma</span>
            </span>
          </div>
        </div>

        <figure className="cs-wide cs-framed-figure">
          <img
            src="/assets/taskly-process-mockups.png"
            alt="Initial Figma mockups of Taskly showing Task, Notes, Timer, and Calendar views"
            className="cs-full-img"
            loading="lazy"
          />
        </figure>

        <div className="cs-narrow cs-prose">
          <p>
            I started the design process by designing an initial mockup in about 15–30 minutes using
            Figma. It wasn&apos;t a detailed design concept, but it was close enough to validate the
            core direction.
          </p>
          <p>
            At first, I focused on four core features: Tasks, Notes, Timer, and Calendar. As the
            iterations progressed, I expanded Taskly to include a Board view and Settings. These
            additions significantly shaped how the app is used day-to-day.
          </p>
        </div>

        <figure className="cs-diagram-figure">
          <div className="cs-diagram-card">
            <img
              src="/assets/taskly-workflow-diagram.png"
              alt="Workflow diagram: Figma connected via MCP to Antigravity for Prototyping to Desktop with continuous Iteration"
              className="cs-full-img"
              loading="lazy"
            />
          </div>
          <figcaption className="cs-caption">Workflow</figcaption>
        </figure>

        <div className="cs-narrow">
          <h3 className="cs-h3">Iteration process</h3>
          <div className="cs-prose">
            <p>
              Instead of spending weeks polishing static screens, I jumped straight into Antigravity
              to iterate directly on a working prototype. While I understand the basics of SwiftUI
              styling structure, installing the full Xcode suite wasn&apos;t practical given my
              MacBook&apos;s storage limits, so I used Antigravity to generate the codebase.
            </p>
            <p>
              After testing the first prototype, I refined the overall UI, integrated the Board
              view, and generated the Settings page for user customization.{' '}
              <strong>
                This process was made possible by connecting Figma MCP → Antigravity
              </strong>{' '}
              (as shown in the diagram above).
            </p>
          </div>

          <p className="cs-prompts-lead">
            A couple examples of my prompts during the initial iteration process...
          </p>
        </div>

        <div className="cs-wide cs-prompts-grid">
          <figure className="cs-prompt-card">
            <img
              src="/assets/taskly-prompt-1.png"
              alt="Initial iteration prompt example 1"
              loading="lazy"
            />
          </figure>
          <figure className="cs-prompt-card">
            <img
              src="/assets/taskly-prompt-2.png"
              alt="Initial iteration prompt example 2"
              loading="lazy"
            />
          </figure>
          <figure className="cs-prompt-card">
            <img
              src="/assets/taskly-prompt-3.png"
              alt="Initial iteration prompt example 3"
              loading="lazy"
            />
          </figure>
          <figure className="cs-prompt-card">
            <img
              src="/assets/taskly-prompt-4.png"
              alt="Initial iteration prompt example 4"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      {/* App Iconography */}
      <section className="cs-section" aria-labelledby="heading-iconography">
        <div className="cs-narrow cs-heading-row">
          <h2 id="heading-iconography" className="cs-h2">
            App Iconography
          </h2>
          <div className="cs-tool-pills">
            <span className="cs-pill cs-pill--icon">
              <img src="/assets/taskly-icon-pen.svg" alt="" width={18} height={18} />
              <span>Pen and paper</span>
            </span>
            <span className="cs-pill cs-pill--icon">
              <img src="/assets/tool-figma.svg" alt="" width={20} height={20} />
              <span>Figma</span>
            </span>
            <span className="cs-pill cs-pill--icon">
              <img
                src="/assets/taskly-icon-iconsim.png"
                alt=""
                width={20}
                height={20}
                className="cs-iconsim-thumb"
              />
              <span>IconSim</span>
            </span>
          </div>
        </div>

        <div className="cs-narrow cs-prose">
          <p>
            I began the design process by sketching initial shapes around the letter &ldquo;T&rdquo;
            and a checkmark. From there, I explored several variations, including a checkmark shaped
            like a T, a T with a speed-motion effect, a T integrated with a clock hand, and a
            lowercase &ldquo;t&rdquo; paired with a notch silhouette.
          </p>
          <p>
            After testing these directions, I decided to move forward with the final concept: a
            notch rotated -90° combined with a checkmark. Depending on how a user looks at it, the
            mark visually hints at multiple meanings at once, referencing the MacBook notch, task
            completion, and the app&apos;s name. I crafted the final icon in Figma following
            Apple&apos;s app icon guidelines and validated its real-world appearance on macOS using
            Apple&apos;s IconSim tool.
          </p>
        </div>

        <div className="cs-wide cs-iconography-grid">
          <figure className="cs-sketch-card">
            <img
              src="/assets/taskly-sketches.png"
              alt="Hand-drawn Taskly app icon concept sketches"
              loading="lazy"
            />
          </figure>
          <figure className="cs-icongrid-card">
            <img
              src="/assets/taskly-icon-grid.png"
              alt="Final Taskly App icon and Menu bar icon shown on Apple icon grid"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      {/* Product Design */}
      <section className="cs-section" aria-labelledby="heading-product">
        <div className="cs-narrow">
          <h2 id="heading-product" className="cs-h2">
            Product Design
          </h2>

          <div className="cs-design-system">
            {/* Color Swatches */}
            <div className="cs-swatches-bar" role="list" aria-label="Color palette">
              {SWATCHES.map((swatch) => (
                <div
                  key={swatch.hex}
                  role="listitem"
                  className={`cs-swatch${swatch.lightText ? ' cs-swatch--light-text' : ''}${swatch.bordered ? ' cs-swatch--bordered' : ''}`}
                  style={{ backgroundColor: swatch.bg }}
                >
                  <span className="cs-swatch-hex">{swatch.hex}</span>
                </div>
              ))}
            </div>

            {/* Typography + Dock row */}
            <div className="cs-ds-middle">
              <div className="cs-type-card">
                <p className="cs-type-family">Geist</p>
                <hr className="cs-type-rule" />
                <div className="cs-type-rows">
                  {TYPE_SPECS.map((item) => (
                    <div key={item.label} className="cs-type-row">
                      <span className={item.className}>{item.label}</span>
                      <span className="cs-type-spec">{item.spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <figure className="cs-dock-card">
                <img
                  src="/assets/taskly-dock-preview.png"
                  alt="Taskly icon sitting in the macOS Dock"
                  loading="lazy"
                />
              </figure>
            </div>

            {/* Pink UI Component Bar */}
            <figure className="cs-components-card">
              <img
                src="/assets/taskly-components-bar.png"
                alt="Taskly navigation pill and action button components"
                loading="lazy"
              />
            </figure>
          </div>

          <div className="cs-prose cs-product-prose">
            <p>
              I believe there’s no such thing as a &ldquo;final&rdquo; product. As the world keeps
              changing, along with user tastes, workflows, and the way people think. Products have
              to evolve with them, and Taskly is no exception. In this release, users can rely on
              five core features: <strong>Tasks, Notes, Board, Timer, and Calendar</strong>.
            </p>
            <p>
              To keep Taskly fast, private, and truly personal, I made intentional architectural
              decisions, such as <strong>storing no external user data</strong> and maintaining an
              ultra-small footprint.
            </p>
            <div className="cs-metrics-block">
              <p>As of this release, Taskly keeps:</p>
              <ul className="cs-bullet-list">
                <li>2.6 MB .dmg installer size</li>
                <li>~27 MB RAM usage when idle</li>
                <li>0% CPU usage when idle</li>
              </ul>
            </div>
            <p>
              Taskly also comes with multiple visual themes: two core system modes, Dark (Default)
              and Light, plus a Spider-Verse theme inspired by the playful, customizable Winamp
              skins of the early 2000s.
            </p>
          </div>
        </div>

        {/* Interactive Light & Dark Theme Showcase */}
        <div className="cs-wide cs-themes-grid">
          <div className="cs-theme-card">
            <TasklyInteractive initialTheme="light" initialTab="tasks" label="Light" />
          </div>
          <div className="cs-theme-card">
            <TasklyInteractive initialTheme="dark" initialTab="notes" label="Dark" />
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="cs-section cs-impact-section" aria-labelledby="heading-impact">
        <div className="cs-narrow">
          <h2 id="heading-impact" className="cs-h2">
            Impact
          </h2>

          <div className="cs-prose">
            <p>
              Originally, I built Taskly purely as a personal utility and never planned to package a
              .dmg or release it publicly. However,{' '}
              <strong>it quickly became part of my daily workflow far more than I expected</strong>
              , especially the three core views: Tasks, Notes, and Board.
            </p>
            <p>
              For someone who previously struggled to keep a clear overview of shifting to-dos,{' '}
              <strong>
                Taskly lowered the activation energy to capture new tasks the moment they came up
              </strong>
              , helping me stay consistent with my daily workload instead of procrastinating.
            </p>
            <p>
              Seeing how well it stuck in my own routine, I packaged the build and published it
              openly on GitHub. Currently, 7 beta users are testing Taskly in their day-to-day
              workflows, giving me qualitative feedback on how different people organize their work
              inside the notch.
            </p>
          </div>

          <div className="cs-github-cta">
            <a
              href="https://github.com/nearfrhn21/Taskly/tree/main"
              target="_blank"
              rel="noopener noreferrer"
              className="cs-github-btn"
            >
              View on Github
            </a>
            <p className="cs-github-link-note">
              or visit{' '}
              <a
                href="https://github.com/nearfrhn21/Taskly"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://github.com/nearfrhn21/Taskly
              </a>
            </p>
          </div>

          <figure className="cs-github-preview">
            <img
              src="/assets/taskly-github-card.png"
              alt="Taskly GitHub README overview"
              loading="lazy"
            />
          </figure>

          <div className="cs-testimonial">
            <blockquote className="cs-quote-box">
              <img
                src="/assets/taskly-quote-open.svg"
                alt=""
                aria-hidden="true"
                className="cs-quote-mark cs-quote-mark--open"
                width={24}
                height={24}
              />
              <p className="cs-quote-text">To be honest, this app really useful for me... wkwk</p>
              <img
                src="/assets/taskly-quote-close.svg"
                alt=""
                aria-hidden="true"
                className="cs-quote-mark cs-quote-mark--close"
                width={24}
                height={24}
              />
            </blockquote>

            <div className="cs-quote-author">
              <img
                src="/assets/taskly-avatar-fakhri.png"
                alt="Fakhri Yuda"
                width={40}
                height={40}
                className="cs-quote-avatar"
              />
              <div className="cs-quote-author-text">
                <p className="cs-quote-author-name">Fakhri Yuda</p>
                <p className="cs-quote-author-role">Mobile Developer</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
