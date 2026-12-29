import { useEffect, useRef } from 'react';
import { TasklyCaseStudyPage } from '../pages/TasklyCaseStudyPage';
import {
  AlterraBillsCaseStudy,
  TrenCaseStudy,
  TelkomselCaseStudy,
} from '../pages/CaseStudyPages';
import '../styles/project-window.css';

export type ProjectWindowId =
  | 'taskly'
  | 'apdf'
  | 'rahasia'
  | 'alterra-bills'
  | 'baliverse'
  | 'tren'
  | 'telkomsel';
export type WindowMode = 'normal' | 'maximized' | 'minimized';

interface ProjectWindowProps {
  projectId: ProjectWindowId;
  mode: WindowMode;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onRestore: () => void;
}

export const PROJECT_WINDOW_META: Record<
  ProjectWindowId,
  { name: string; title: string; docTitle: string; slug: string; thumb: string }
> = {
  taskly: {
    name: 'Taskly',
    title: 'Taskly - Your Mac’s everyday carry',
    docTitle: 'Taskly: Your Mac’s everyday carry | Nugi Farhan',
    slug: 'taskly',
    thumb: '/assets/taskly-hero-banner.png',
  },
  apdf: {
    name: 'aPDF',
    title: 'aPDF - Brand & Icon Design',
    docTitle: 'aPDF | Nugi Farhan',
    slug: 'apdf',
    thumb: '/assets/work-apdf-icon.png',
  },
  rahasia: {
    name: 'Rahasia Gadis',
    title: 'Rahasia Gadis - Community Web & Landing Page',
    docTitle: 'Rahasia Gadis | Nugi Farhan',
    slug: 'rahasia-gadis',
    thumb: '/assets/work-laptop-community.png',
  },
  'alterra-bills': {
    name: 'Alterra Bills',
    title: 'Alterra Bills - Website Revamp',
    docTitle: 'Alterra Bills Website | Nugi Farhan',
    slug: 'alterra-bills',
    thumb: '/assets/work-alterra-bills.png?v=2',
  },
  baliverse: {
    name: 'Baliverse NFT',
    title: 'Baliverse NFT - Web & Visual Design',
    docTitle: 'Baliverse NFT | Nugi Farhan',
    slug: 'baliverse',
    thumb: '/assets/work-baliverse.png',
  },
  tren: {
    name: 'Tren: Stock Trading',
    title: 'Tren - Stock Trading App',
    docTitle: 'Tren: Stock Trading | Nugi Farhan',
    slug: 'tren',
    thumb: '/assets/work-stock-app.png',
  },
  telkomsel: {
    name: 'Telkomsel Omnichannel',
    title: 'Telkomsel Omnichannel - Growth Case Study',
    docTitle: 'Telkomsel Omnichannel | Nugi Farhan',
    slug: 'telkomsel-omnichannel',
    thumb: '/assets/work-sepulsa-app.png',
  },
};

const WINDOW_META = PROJECT_WINDOW_META;

function truncateLabel(label: string, maxChars = 16): string {
  if (label.length <= maxChars) return label;
  return `${label.slice(0, maxChars).trimEnd()}…`;
}

const APDF_PALETTE = [
  { hex: '#0360D9', bg: '#0360d9' },
  { hex: '#033D87', bg: '#033d87' },
  { hex: '#044EAF', bg: '#044eaf' },
  { hex: '#D9D9D9', bg: '#d9d9d9' },
];

const APDF_ICONS = [
  { src: '/assets/windows/apdf/icon-default.png', label: 'Default' },
  { src: '/assets/windows/apdf/icon-tinted-light.png', label: 'Tinted Light' },
  { src: '/assets/windows/apdf/icon-tinted-dark.png', label: 'Tinted Dark' },
  { src: '/assets/windows/apdf/icon-clear-dark.png', label: 'Clear Dark' },
  { src: '/assets/windows/apdf/icon-clear-light.png', label: 'Clear Light' },
  { src: '/assets/windows/apdf/icon-dark.png', label: 'Dark' },
];

const BALIVERSE_PALETTE = [
  { code: '2420', sub: 'XGC', bg: '#2ec162' },
  { code: '7544', sub: 'XGC', bg: '#758491' },
  { code: '7541', sub: 'XGC', bg: '#d9e0e3' },
  { code: '663', sub: 'XGC', bg: '#e8e7ea' },
];

const BALIVERSE_PERKS = [
  {
    icon: '/assets/windows/baliverse/perk-1.svg',
    title: "Chillin' & Clubbing",
    desc: 'Exclusive members-only clubs, parties in the paradise island of Bali.',
  },
  {
    icon: '/assets/windows/baliverse/perk-5.svg',
    title: 'Bali Art Spaces',
    desc: 'Art Lessons with Raka Jana and other local artists.',
  },
  {
    icon: '/assets/windows/baliverse/perk-6.svg',
    title: 'Soothe your Soul',
    desc: 'Yoga and Meditation in Ubud, Bali.',
  },
  {
    icon: '/assets/windows/baliverse/perk-2.svg',
    title: 'Awesome Sports Adventures',
    desc: 'Bali United Football Club perks, heart-pounding adventure water sports and many more.',
  },
  {
    icon: '/assets/windows/baliverse/perk-3.svg',
    title: 'Paradise Delicacy',
    desc: 'Wine and dine the nights away, Bali’s very best restaurants for serious foodies!',
  },
  {
    icon: '/assets/windows/baliverse/perk-4.svg',
    title: 'MoneyTalk',
    desc: 'Webinars, Investing news, Strategies, and Insights.',
  },
  {
    icon: '/assets/windows/baliverse/perk-7.svg',
    title: 'Launch Baliverse ERC-20 Token',
    desc: 'Utility to be announced! Stay excited.',
  },
  {
    icon: '/assets/windows/baliverse/perk-8.svg',
    title: 'Future NFT Drops',
    desc: 'Designed by Balinese artists, exclusive to holders.',
  },
  {
    icon: '/assets/windows/baliverse/perk-9.svg',
    title: 'Implementation of DAO',
    desc: 'Decentralized Autonomous Organization to enable founders to have a voice in this project.',
  },
  {
    icon: '/assets/windows/baliverse/perk-10.svg',
    title: 'Donations',
    desc: 'Supporting local creative industry.',
  },
  {
    icon: '/assets/windows/baliverse/perk-11.svg',
    title: 'All the excitement of Bali in the Metaverse',
    desc: 'Let’s build this together!',
  },
  {
    icon: '/assets/windows/baliverse/perk-12.svg',
    title: 'Virtual Art Festival',
    desc: 'To help our Balinese artists to show their talents.',
  },
];

function ApdfShowcase() {
  return (
    <div className="pw-deck pw-deck--apdf">
      {/* Slide 1: Hero */}
      <section className="pw-slide pw-slide--img">
        <img
          src="/assets/windows/apdf/slide-1.jpg"
          alt="aPDF hero visual showing PDF document and ruler icon"
          decoding="async"
        />
      </section>

      {/* Slide 2: Split Blue / Neutral CleanShot */}
      <section className="pw-slide pw-apdf-split">
        <img
          src="/assets/windows/apdf/slide-2-left.png"
          alt="aPDF blue icon showcase"
          loading="lazy"
          decoding="async"
        />
        <img
          src="/assets/windows/apdf/slide-2-right.png"
          alt="aPDF monochrome icon showcase"
          loading="lazy"
          decoding="async"
        />
      </section>

      {/* Slide 3: Color Palette */}
      <section className="pw-slide pw-apdf-palette" aria-label="aPDF color palette">
        <div className="pw-apdf-palette-row">
          {APDF_PALETTE.map((c) => (
            <div key={c.hex} className="pw-apdf-swatch">
              <span className="pw-apdf-swatch-box" style={{ backgroundColor: c.bg }} />
              <span className="pw-apdf-swatch-hex">{c.hex}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Slide 4: Sketch to Final Icon Anatomy */}
      <section className="pw-slide pw-apdf-anatomy" aria-label="aPDF icon anatomy">
        <div className="pw-apdf-sketch-col">
          <img
            src="/assets/windows/apdf/sketch.jpg"
            alt="Hand-drawn pencil sketch of the aPDF icon concept"
            loading="lazy"
            decoding="async"
          />
        </div>
        <span className="pw-apdf-arrow" aria-hidden="true">→</span>
        <div className="pw-apdf-final-col">
          <img
            src="/assets/windows/apdf/anatomy-diagram.png"
            alt="Final aPDF icon anatomy diagram explaining a Silhouette, Ruler, Document, and PDF label"
            className="pw-apdf-anatomy-img"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      {/* Slide 5: 6 iOS Icon Composer Variants */}
      <section className="pw-slide pw-apdf-icons-strip" aria-label="iOS icon variants">
        <div className="pw-apdf-icons-row">
          {APDF_ICONS.map((item) => (
            <figure key={item.label} className="pw-apdf-icon-item">
              <img
                src={item.src}
                alt={`aPDF iOS ${item.label} icon`}
                loading="lazy"
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </section>

      {/* Slide 6: 4 Real Phone Mockups (iOS & Android) */}
      <section className="pw-slide pw-apdf-devices" aria-label="iOS and Android device mockups">
        <div className="pw-apdf-devices-grid">
          {[
            { src: '/assets/windows/apdf/phone-ios-home.png', alt: 'aPDF icon on iOS Home Screen' },
            { src: '/assets/windows/apdf/phone-ios-store.png', alt: 'aPDF listing on iOS App Store' },
            { src: '/assets/windows/apdf/phone-android-home.png', alt: 'aPDF icon on Android Home Screen' },
            { src: '/assets/windows/apdf/phone-android-store.png', alt: 'aPDF listing on Google Play Store' },
          ].map((phone) => (
            <figure key={phone.src} className="pw-phone-mockup">
              <img
                src={phone.src}
                alt={phone.alt}
                loading="lazy"
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </section>

      {/* Slide 7: Promo Card + MacBook Pro Mockup */}
      <section className="pw-slide pw-apdf-desktop" aria-label="aPDF launch poster and macOS preview">
        <img
          src="/assets/windows/apdf/promo-card.png"
          alt="New app alert. Ready. Set. Get. aPDF on the App Store"
          className="pw-apdf-promo-img"
          loading="lazy"
          decoding="async"
        />
        <img
          src="/assets/windows/apdf/macbook-mockup.png"
          alt="aPDF icon inside the macOS desktop dock on MacBook Pro"
          className="pw-apdf-mac-img"
          loading="lazy"
          decoding="async"
        />
      </section>
    </div>
  );
}

function BaliverseShowcase() {
  return (
    <div className="pw-deck pw-deck--baliverse">
      {/* Slide 1: Split Hero */}
      <section className="pw-slide pw-slide--img">
        <img
          src="/assets/windows/baliverse/slide-1.jpg"
          alt="Baliverse generative NFT avatars and website preview"
          decoding="async"
        />
      </section>

      {/* Slide 2: Typeface & Palette */}
      <section className="pw-slide pw-bali-system" aria-label="Baliverse typography and palette">
        <div className="pw-bali-system-card">
          <div className="pw-bali-type-col">
            <span className="pw-bali-meta-label">Typeface</span>
            <span className="pw-bali-font-name">Poppins</span>
            <div className="pw-bali-type-scale">
              <div className="pw-bali-h1">Heading 1</div>
              <div className="pw-bali-h2">Heading 2</div>
              <div className="pw-bali-h3">Heading 3</div>
              <div className="pw-bali-body">Body Text</div>
              <div className="pw-bali-btn-text">Button</div>
            </div>
          </div>
          <div className="pw-bali-palette-col">
            <span className="pw-bali-meta-label">Palette</span>
            <div className="pw-bali-swatches">
              {BALIVERSE_PALETTE.map((p) => (
                <div key={p.code} className="pw-bali-swatch">
                  <span className="pw-bali-swatch-fill" style={{ backgroundColor: p.bg }} />
                  <span className="pw-bali-swatch-code">
                    {p.code}
                    <br />
                    {p.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Slide 3: Project Overview */}
      <section className="pw-slide pw-bali-overview" aria-label="Baliverse project overview">
        <div className="pw-bali-overview-grid">
          <div className="pw-bali-overview-meta">
            <div>
              <h3>Project Length</h3>
              <p>3 Mos</p>
            </div>
            <div>
              <h3>Deliverable</h3>
              <p>Desktop &amp; Mobile</p>
              <p>Prototype</p>
            </div>
          </div>
          <div className="pw-bali-overview-desc">
            <h3>Project Description</h3>
            <p>
              Baliverse is a collection of 8,000 generative avatars based on 120+ meticulously
              hand-drawn traits across 9 properties by Raka Jana, an up and coming Balinese artist.
              The traits are inspired by Balinese culture and are randomly chosen to construct each
              avatar. Each avatar is amazing and unique, but some are rarer than others.
            </p>
          </div>
        </div>
      </section>

      {/* Slide 5: 3-Column Dark Showcase Grid */}
      <section className="pw-slide pw-bali-mosaic" aria-label="Baliverse web screens mosaic">
        <div className="pw-bali-mosaic-grid">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="pw-bali-mosaic-card">
              <img
                src={`/assets/windows/baliverse/grid-${n}.png`}
                alt={`Baliverse interface screen ${n}`}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Slide 6: 4 Mobile Screens */}
      <section className="pw-slide pw-bali-mobile" aria-label="Baliverse mobile screens">
        <div className="pw-bali-mobile-row">
          {[1, 2, 3, 4].map((n) => (
            <img
              key={n}
              src={`/assets/windows/baliverse/mobile-${n}.png`}
              alt={`Baliverse mobile UI ${n}`}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </section>

      {/* Slide 7: Community Perks & Roadmap Icons */}
      <section className="pw-slide pw-bali-perks" aria-label="Baliverse holder utilities">
        <div className="pw-bali-perks-grid">
          {BALIVERSE_PERKS.map((perk) => (
            <div key={perk.title} className="pw-bali-perk">
              <img src={perk.icon} alt="" aria-hidden="true" loading="lazy" decoding="async" />
              <h4>{perk.title}</h4>
              <p>{perk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Slide 8: Thank You */}
      <section className="pw-slide pw-bali-thanks" aria-label="Thank you">
        <img
          src="/assets/windows/baliverse/thanks-bg.png"
          alt=""
          aria-hidden="true"
          className="pw-bali-thanks-bg"
          loading="lazy"
          decoding="async"
        />
        <p className="pw-bali-thanks-text">Thank You</p>
      </section>
    </div>
  );
}

function RahasiaGadisShowcase() {
  return (
    <div className="pw-deck pw-deck--rahasia-wrap">
      {/* Slide 1: Unified 16:9 Hero */}
      <div className="pw-case-hero pw-case-hero--rahasia">
        <img
          src="/assets/cases/rahasia/hero.jpg"
          alt="Rahasia Gadis community web platform on MacBook"
          decoding="async"
        />
      </div>

      <div className="pw-deck pw-deck--rahasia">
      {/* Slide 2: Intro */}
      <section className="pw-slide pw-rg-section pw-rg-section--tint" aria-label="Rahasia Gadis overview">
        <div className="pw-rg-meta">
          <span>UI Designer</span>
          <span>2022</span>
          <span>1 Year</span>
          <span>United Creative</span>
        </div>
        <p className="pw-rg-copy">
          When I first heard “Rahasia Gadis,” I thought, “Great, now I’m designing secrets.” Turns
          out, it’s not about secrets at all, it’s about creating a space that feels personal,
          welcoming, and tailored to its audience. This project pushed me to step outside my comfort
          zone and design for a perspective I don’t live every day.
        </p>
        <p className="pw-rg-copy">
          When designing this product, I paid close attention to visual design and emotional
          resonance to ensure it aligned with the target audience. I observed user behavior,
          explored what influences their choices, and analyzed the tones and styles they connect
          with. Part of this process involved diving into Rahasia Gadis’ social media to better
          understand their audience and characteristics.
        </p>
      </section>

      {/* Image 1: GirlFest Schedule Landing Page */}
      <section className="pw-slide pw-rg-media">
        <img
          src="/assets/cases/rahasia/tgf.jpg"
          alt="Rahasia Gadis GirlFest schedule landing page on MacBook"
          loading="lazy"
          decoding="async"
        />
      </section>

      {/* Project Scope */}
      <section className="pw-slide pw-rg-section" aria-label="Project Scope">
        <h2 className="pw-rg-heading">Project Scope</h2>
        <p className="pw-rg-copy">
          This project had two main phases. We started with the website, then moved on to the
          landing page, and eventually returned to the website. The landing page was created purely
          as a support to help drive an audience to the website.
        </p>
      </section>

      {/* A platform for private sharing */}
      <section className="pw-slide pw-rg-section pw-rg-section--tint" aria-label="A platform for private sharing">
        <h2 className="pw-rg-heading">A platform for private sharing</h2>
        <figure className="pw-rg-figure">
          <img
            src="/assets/cases/rahasia/confession.jpg"
            alt="Rahasia Gadis Confession Room mobile interface"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <p className="pw-rg-copy">
          The website was designed as a platform for private sharing. While it can be used by all
          genders, the primary target audience was women aged 18 to 32, including students and
          professionals.
        </p>
      </section>

      {/* My role */}
      <section className="pw-slide pw-rg-section" aria-label="My role">
        <h2 className="pw-rg-heading">My role</h2>
        <p className="pw-rg-copy">
          For this project, I work as a UI designer, focusing heavily on the visual aspects of the
          website. I also created the sitemap and wireframes for each page. But as the project
          progressed, there were many adjustments, especially in the sitemap. I decided not to
          include those details here to keep things clear and focused.
        </p>
      </section>

      {/* Image 3: Mobile Events */}
      <section className="pw-slide pw-rg-media">
        <img
          src="/assets/cases/rahasia/events.jpg"
          alt="Rahasia Gadis community events mobile page"
          loading="lazy"
          decoding="async"
        />
      </section>

      {/* Closing Reflection & CTA */}
      <section className="pw-slide pw-rg-outro">
        <p>
          The Rahasia Gadis project was a journey of understanding and adapting. From designing for
          a specific audience to balancing the website and landing page, it taught me the importance
          of observation and flexibility. While there were challenges, especially with iteration and
          adjustments, this project reinforced how design can shape experiences and connect with
          people on a personal level.
        </p>
        <a
          href="https://rahasiagadis.com/about-us"
          target="_blank"
          rel="noopener noreferrer"
          className="pw-rg-link"
        >
          Visit rahasiagadis.com ↗
        </a>
      </section>
      </div>
    </div>
  );
}

export function ProjectWindow({
  projectId,
  mode,
  onClose,
  onMinimize,
  onToggleMaximize,
  onRestore,
}: ProjectWindowProps) {
  const meta = WINDOW_META[projectId];
  const isMinimized = mode === 'minimized';
  const isMaximized = mode === 'maximized';
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [projectId]);

  // Close on Escape and lock body scroll while open (not minimized)
  useEffect(() => {
    if (isMinimized) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMinimized, onClose]);

  if (isMinimized) {
    const shortName = truncateLabel(meta.name, 16);
    return (
      <div className="pw-dock-pill" role="region" aria-label={`Minimized window: ${meta.name}`}>
        <button
          type="button"
          className="pw-dock-restore"
          onClick={onRestore}
          title={`Restore ${meta.name}`}
        >
          <img src={meta.thumb} alt="" className="pw-dock-thumb" />
          <span className="pw-dock-title">{shortName}</span>
        </button>
        <button
          type="button"
          className="pw-dock-close"
          onClick={onClose}
          aria-label={`Close ${meta.name}`}
          title="Close"
        >
          ×
        </button>
      </div>
    );
  }

  return (
    <div
      className={isMaximized ? 'pw-backdrop pw-backdrop--maximized' : 'pw-backdrop'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={isMaximized ? 'pw-window pw-window--maximized' : 'pw-window'}
        role="dialog"
        aria-modal="true"
        aria-label={meta.title}
      >
        <header
          className="pw-titlebar"
          onDoubleClick={onToggleMaximize}
        >
          <div className="pw-lights">
            <button
              type="button"
              className="pw-light pw-light--close"
              onClick={onClose}
              aria-label="Close window"
              title="Close"
            >
              <span className="pw-light-dot" aria-hidden="true">×</span>
            </button>
            <button
              type="button"
              className="pw-light pw-light--min"
              onClick={onMinimize}
              aria-label="Minimize window"
              title="Minimize"
            >
              <span className="pw-light-dot" aria-hidden="true">−</span>
            </button>
            <button
              type="button"
              className="pw-light pw-light--max"
              onClick={onToggleMaximize}
              aria-label={isMaximized ? 'Restore window size' : 'Maximize window'}
              title={isMaximized ? 'Restore' : 'Maximize'}
            >
              <span className="pw-light-dot" aria-hidden="true">+</span>
            </button>
          </div>

          <span className="pw-titlebar-label">{meta.title}</span>
          <span className="pw-titlebar-spacer" aria-hidden="true" />
        </header>

        <div ref={bodyRef} className="pw-body">
          {projectId === 'taskly' && (
            <div className="pw-case-study">
              <div className="pw-case-hero pw-case-hero--taskly">
                <img
                  src="/assets/taskly-hero-banner.png"
                  alt="Taskly app sitting under the macOS notch"
                  decoding="async"
                />
              </div>
              <TasklyCaseStudyPage />
            </div>
          )}
          {projectId === 'apdf' && <ApdfShowcase />}
          {projectId === 'rahasia' && <RahasiaGadisShowcase />}
          {projectId === 'alterra-bills' && (
            <div className="pw-case-study">
              <div className="pw-case-hero pw-case-hero--alterra">
                <img
                  src="/assets/cases/alterra/hero-laptop.jpg"
                  alt="Alterra Bills redesigned website on a laptop"
                  decoding="async"
                />
              </div>
              <AlterraBillsCaseStudy />
            </div>
          )}
          {projectId === 'baliverse' && <BaliverseShowcase />}
          {projectId === 'tren' && (
            <div className="pw-case-study">
              <div className="pw-case-hero pw-case-hero--tren">
                <img
                  src="/assets/cases/tren/hero-figma.jpg"
                  alt="Tren stock trading mobile app showcase"
                  decoding="async"
                />
              </div>
              <TrenCaseStudy />
            </div>
          )}
          {projectId === 'telkomsel' && (
            <div className="pw-case-study">
              <div className="pw-case-hero pw-case-hero--telkomsel">
                <img
                  src="/assets/cases/telkomsel/hero.png"
                  alt="Telkomsel Omnichannel campaign on Sepulsa mobile web"
                  decoding="async"
                />
              </div>
              <TelkomselCaseStudy />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
