import { useState } from 'react';
import {
  ProjectWindow,
  type ProjectWindowId,
  type WindowMode,
} from '../components/ProjectWindow';
import '../styles/works.css';

const WORKFLOW_STEPS = [
  {
    number: '1.',
    title: 'Analyze & Research',
    description:
      'First, I try to understand the core problem by reading the available documentation and conducting research to validate it.',
  },
  {
    number: '2.',
    title: 'Design & Iterate',
    description:
      'Then I do some visual exploration (mainly using Pinterest for references) before moving into Figma or straight into vibe coding. This phase usually involves a lot of back-and-forth iteration.',
  },
  {
    number: '3.',
    title: 'Ship & Validate',
    description:
      'In the final stage, I test the latest concept with users and hand it off to developers, though lately, I’ve just been vibe-coding it myself.',
  },
];

const SKILLS: { label: string; emphasis: boolean }[] = [
  { label: 'Product Design', emphasis: true },
  { label: 'Product Development', emphasis: false },
  { label: 'Concept Development', emphasis: false },
  { label: 'UX Research', emphasis: true },
  { label: 'Rapid Prototyping', emphasis: true },
  { label: 'Design System', emphasis: false },
  { label: 'Icon Design', emphasis: false },
  { label: 'Motion Design', emphasis: false },
];

interface WorksPageProps {
  onOpenTaskly: () => void;
  onOpenAlterra: () => void;
  onOpenTren: () => void;
  onOpenTelkomsel: () => void;
}

export function WorksPage({
  onOpenTaskly,
  onOpenAlterra,
  onOpenTren,
  onOpenTelkomsel,
}: WorksPageProps) {
  const [tooltip, setTooltip] = useState<{ label: string; x: number; y: number } | null>(null);
  const [openWindow, setOpenWindow] = useState<ProjectWindowId | null>(null);
  const [windowMode, setWindowMode] = useState<WindowMode>('normal');

  const handleOpenProjectWindow = (id: ProjectWindowId) => {
    setTooltip(null);
    setOpenWindow(id);
    setWindowMode('normal');
  };

  const tooltipHandlers = (label: string) => ({
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return;
      setTooltip({ label, x: e.clientX, y: e.clientY });
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return;
      setTooltip((prev) =>
        prev && prev.label === label
          ? { label, x: e.clientX, y: e.clientY }
          : { label, x: e.clientX, y: e.clientY },
      );
    },
    onPointerLeave: () => {
      setTooltip((prev) => (prev?.label === label ? null : prev));
    },
  });

  return (
    <div className="works-page">
      <h1 className="sr-only">Selected Works - Nugi Farhan</h1>

      <div className="works-layout">
        <aside className="works-sidebar" aria-label="Profile overview">
          <section className="sidebar-section">
            <h2 className="sidebar-heading">Workflow</h2>
            <ol className="workflow-list">
              {WORKFLOW_STEPS.map((step) => (
                <li key={step.number} className="workflow-item">
                  <span className="workflow-badge" aria-hidden="true">
                    {step.number}
                  </span>
                  <div className="workflow-copy">
                    <h3 className="workflow-title">{step.title}</h3>
                    <p className="workflow-desc">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <hr className="sidebar-divider" />

          <section className="sidebar-section">
            <h2 className="sidebar-heading">Skills</h2>
            <ul className="skills-list">
              {SKILLS.map((skill) => (
                <li
                  key={skill.label}
                  className={skill.emphasis ? 'skill-pill skill-pill--bold' : 'skill-pill'}
                >
                  {skill.label}
                </li>
              ))}
            </ul>
          </section>

          <hr className="sidebar-divider" />

          <section className="sidebar-section">
            <h2 className="sidebar-heading">Tools</h2>
            <ul className="tools-list" aria-label="Design and productivity tools">
              <li className="tool-item">
                <img src="/assets/tool-figma.svg" alt="Figma" width={32} height={32} />
              </li>
              <li className="tool-item">
                <img src="/assets/tool-photoshop.svg" alt="Adobe Photoshop" width={32} height={32} />
              </li>
              <li className="tool-item tool-item--wide">
                <img
                  src="/assets/tool-illustrator.svg"
                  alt="Adobe Illustrator"
                  width={33}
                  height={32}
                />
              </li>
              <li className="tool-item">
                <img src="/assets/tool-lottielab.svg" alt="LottieLab" width={32} height={32} />
              </li>
              <li className="tool-item">
                <img src="/assets/tool-sketch.png" alt="Sketch" width={32} height={32} />
              </li>
              <li className="tool-item">
                <img src="/assets/tool-maze.svg" alt="Maze" width={32} height={32} />
              </li>
              <li className="tool-item tool-item--ag" aria-label="Google Antigravity" title="Google Antigravity">
                <div className="ag-mask-layer" aria-hidden="true">
                  <div className="ag-piece ag-piece-1">
                    <img src="/assets/tool-ag-1.svg" alt="" />
                  </div>
                  <div className="ag-piece ag-piece-2">
                    <img src="/assets/tool-ag-2.svg" alt="" />
                  </div>
                  <div className="ag-piece ag-piece-3">
                    <img src="/assets/tool-ag-3.svg" alt="" />
                  </div>
                  <div className="ag-piece ag-piece-3b">
                    <img src="/assets/tool-ag-3.svg" alt="" />
                  </div>
                  <div className="ag-piece ag-piece-4">
                    <img src="/assets/tool-ag-4.svg" alt="" />
                  </div>
                  <div className="ag-piece ag-piece-5">
                    <img src="/assets/tool-ag-5.svg" alt="" />
                  </div>
                  <div className="ag-piece ag-piece-6">
                    <img src="/assets/tool-ag-6.svg" alt="" />
                  </div>
                  <div className="ag-piece ag-piece-7">
                    <img src="/assets/tool-ag-7.svg" alt="" />
                  </div>
                  <div className="ag-piece ag-piece-8">
                    <img src="/assets/tool-ag-8.svg" alt="" />
                  </div>
                  <div className="ag-piece ag-piece-9">
                    <img src="/assets/tool-ag-9.svg" alt="" />
                  </div>
                  <div className="ag-piece ag-piece-10">
                    <img src="/assets/tool-ag-10.svg" alt="" />
                  </div>
                </div>
              </li>
              <li className="tool-item">
                <img src="/assets/tool-jira.svg" alt="Jira" width={32} height={32} />
              </li>
              <li className="tool-item">
                <img src="/assets/tool-hubspot.svg" alt="HubSpot" width={32} height={32} />
              </li>
            </ul>
          </section>

          <hr className="sidebar-divider" />

          <section className="sidebar-section">
            <h2 className="sidebar-heading">Clients</h2>
            <ul className="clients-list" aria-label="Clients and organizations">
              <li className="client-item">
                <img src="/assets/client-1.png" alt="Grab" width={32} height={32} />
              </li>
              <li className="client-item client-item--bordered">
                <img src="/assets/client-2.png" alt="Alterra" width={32} height={32} />
              </li>
              <li className="client-item">
                <img src="/assets/client-3.png" alt="Client 3" width={32} height={32} />
              </li>
              <li className="client-item client-item--bordered">
                <img src="/assets/client-4.png" alt="Client 4" width={32} height={32} />
              </li>
              <li className="client-item client-item--bordered">
                <img src="/assets/client-5.png" alt="Client 5" width={32} height={32} />
              </li>
              <li className="client-item client-item--layered">
                <img src="/assets/client-5.png" alt="" aria-hidden="true" className="client-layer-base" />
                <img src="/assets/client-6.png" alt="PNM" className="client-layer-top" />
              </li>
              <li className="client-item client-item--bordered client-item--masonpine">
                <span className="masonpine-mark" role="img" aria-label="Mason Pine">
                  <img src="/assets/client-7b.svg" alt="" className="masonpine-top" />
                  <img src="/assets/client-7a.svg" alt="" className="masonpine-bottom" />
                </span>
              </li>
              <li className="client-item client-item--bordered">
                <img src="/assets/client-8.png" alt="Elnusa" className="client-img-cover" width={32} height={32} />
              </li>
            </ul>
          </section>
        </aside>

        <section className="works-grid" aria-label="Selected projects">
          {/* Card 1: Board App Case Study (col-span-2) */}
          <article
            className="work-card work-card--wide work-card--board work-card--clickable"
            onClick={() => {
              setTooltip(null);
              onOpenTaskly();
            }}
            onPointerEnter={(e) => {
              const preload = new Image();
              preload.src = '/assets/taskly-hero-banner.png';
              tooltipHandlers('Taskly').onPointerEnter(e);
            }}
            onPointerMove={tooltipHandlers('Taskly').onPointerMove}
            onPointerLeave={tooltipHandlers('Taskly').onPointerLeave}
          >
            <div className="board-stage" aria-hidden="true">
              <div className="board-device">
                <div className="board-panel">
                  <div className="board-clear-btn">
                    <span className="board-clear-icon">
                      <img src="/assets/work-board-icon-trash.svg" alt="" />
                    </span>
                    <span>Clear</span>
                  </div>

                  <div className="board-content">
                    <div className="board-strip">
                      <div className="board-tile-green" />

                      <div className="board-tile-yt">
                        <div className="board-tile-yt-thumb">
                          <img
                            src="/assets/work-board-ytmusic.png"
                            alt=""
                            fetchPriority="high"
                          />
                        </div>
                        <div className="board-tile-yt-footer">
                          <span className="board-tile-yt-label">YouTube Music</span>
                          <img
                            src="/assets/work-board-icon-link.svg"
                            alt=""
                            className="board-small-icon"
                          />
                        </div>
                      </div>

                      <div className="board-tile-photo">
                        <img
                          src="/assets/work-board-backpack.png"
                          alt=""
                          fetchPriority="high"
                        />
                      </div>

                      <div className="board-tile-quote">
                        <p className="board-quote-text">
                          Design should not dominate things, should not dominate people. It should
                          help people. That’s its role.
                        </p>
                        <span className="board-quote-icon">
                          <img src="/assets/work-board-icon-note.svg" alt="" />
                        </span>
                      </div>

                      <div className="board-tile-blue" />
                    </div>
                  </div>

                  <div className="board-scrollbar">
                    <div className="board-scrollbar-thumb" />
                  </div>
                </div>

                <div className="board-menubar">
                  <div className="board-menubar-left">
                    <span className="board-tab">
                      <img src="/assets/work-board-menu-check.svg" alt="" className="board-menu-icon" />
                    </span>
                    <span className="board-tab">
                      <img src="/assets/work-board-menu-edit.svg" alt="" className="board-menu-icon board-menu-icon--inset" />
                    </span>
                    <span className="board-tab board-tab--active">
                      <img src="/assets/work-board-menu-board.svg" alt="" className="board-menu-icon board-menu-icon--inset" />
                      <span className="board-tab-label">Board</span>
                    </span>
                    <span className="board-tab">
                      <img src="/assets/work-board-menu-timer.svg" alt="" className="board-menu-icon" />
                    </span>
                    <span className="board-tab">
                      <img src="/assets/work-board-menu-cal.svg" alt="" className="board-menu-icon" />
                    </span>
                  </div>
                  <span className="board-menubar-right">
                    <img src="/assets/work-board-menu-settings.svg" alt="" className="board-menu-icon" />
                  </span>
                </div>
              </div>
            </div>
            <a
              href="/works/taskly"
              className="case-study-badge"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                e.stopPropagation();
                setTooltip(null);
                onOpenTaskly();
              }}
            >
              Case Study
            </a>
          </article>

          {/* Card 2: aPDF Icon */}
          <article
            className="work-card work-card--apdf work-card--clickable"
            role="button"
            tabIndex={0}
            aria-label="Open aPDF project showcase"
            onClick={() => handleOpenProjectWindow('apdf')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenProjectWindow('apdf');
              }
            }}
            {...tooltipHandlers('aPDF')}
          >
            <div className="apdf-icon-wrap">
              <img
                src="/assets/work-apdf-icon.png"
                alt="aPDF iOS App Icon"
                width={80}
                height={80}
              />
            </div>
          </article>

          {/* Card 3: Girl Community Laptop */}
          <article
            className="work-card work-card--laptop work-card--clickable"
            role="button"
            tabIndex={0}
            aria-label="Open Rahasia Gadis project showcase"
            onClick={() => handleOpenProjectWindow('rahasia')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenProjectWindow('rahasia');
              }
            }}
            {...tooltipHandlers('Rahasia Gadis')}
          >
            <img
              src="/assets/work-laptop-community.png"
              alt="Rahasia Gadis web design on laptop"
              className="work-card-img work-card-img--laptop"
            />
          </article>

          {/* Card 4: Alterra Bills (col-span-2) */}
          <article
            className="work-card work-card--wide work-card--alterra work-card--clickable"
            role="button"
            tabIndex={0}
            aria-label="Open Alterra Bills case study"
            onClick={() => {
              setTooltip(null);
              onOpenAlterra();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setTooltip(null);
                onOpenAlterra();
              }
            }}
            {...tooltipHandlers('Alterra Bills')}
          >
            <img
              src="/assets/work-alterra-bills.png"
              alt="Alterra Bills website redesign showcase"
              className="work-card-img"
            />
            <a
              href="/works/alterra-bills"
              className="case-study-badge"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                e.stopPropagation();
                setTooltip(null);
                onOpenAlterra();
              }}
            >
              Case Study
            </a>
          </article>

          {/* Card 5: Baliverse */}
          <article
            className="work-card work-card--media work-card--clickable"
            role="button"
            tabIndex={0}
            aria-label="Open Baliverse NFT project showcase"
            onClick={() => handleOpenProjectWindow('baliverse')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenProjectWindow('baliverse');
              }
            }}
            {...tooltipHandlers('Baliverse NFT')}
          >
            <img
              src="/assets/work-baliverse.png"
              alt="Baliverse NFT generative avatars website"
              className="work-card-img"
              loading="lazy"
            />
          </article>

          {/* Card 6: Mobile Stock App 1 */}
          <article
            className="work-card work-card--media work-card--clickable"
            role="button"
            tabIndex={0}
            aria-label="Open Tren: Stock Trading case study"
            onClick={() => {
              setTooltip(null);
              onOpenTren();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setTooltip(null);
                onOpenTren();
              }
            }}
            {...tooltipHandlers('Tren: Stock Trading')}
          >
            <img
              src="/assets/work-stock-app.png"
              alt="Tren: Stock Trading mobile investment app case study"
              className="work-card-img"
              loading="lazy"
            />
            <a
              href="/works/tren"
              className="case-study-badge"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                e.stopPropagation();
                setTooltip(null);
                onOpenTren();
              }}
            >
              Case Study
            </a>
          </article>

          {/* Card 7: Sepulsa / Telkomsel Mobile App */}
          <article
            className="work-card work-card--media work-card--clickable"
            role="button"
            tabIndex={0}
            aria-label="Open Telkomsel Omnichannel case study"
            onClick={() => {
              setTooltip(null);
              onOpenTelkomsel();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setTooltip(null);
                onOpenTelkomsel();
              }
            }}
            {...tooltipHandlers('Telkomsel Omnichannel')}
          >
            <img
              src="/assets/work-sepulsa-app.png"
              alt="Telkomsel Omnichannel mobile web case study"
              className="work-card-img"
              loading="lazy"
            />
            <a
              href="/works/telkomsel-omnichannel"
              className="case-study-badge"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                e.stopPropagation();
                setTooltip(null);
                onOpenTelkomsel();
              }}
            >
              Case Study
            </a>
          </article>
        </section>
      </div>

      {tooltip && (
        <div
          className="work-tooltip"
          role="tooltip"
          style={{
            transform: `translate3d(${Math.min(tooltip.x + 14, window.innerWidth - 190)}px, ${tooltip.y + 16}px, 0)`,
          }}
        >
          {tooltip.label}
        </div>
      )}

      {openWindow && (
        <ProjectWindow
          projectId={openWindow}
          mode={windowMode}
          onClose={() => {
            setOpenWindow(null);
            setWindowMode('normal');
          }}
          onMinimize={() => setWindowMode('minimized')}
          onToggleMaximize={() =>
            setWindowMode((prev) => (prev === 'maximized' ? 'normal' : 'maximized'))
          }
          onRestore={() => setWindowMode('normal')}
        />
      )}
    </div>
  );
}
