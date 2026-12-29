import { useState } from 'react';
import '../styles/info.css';

export function InfoPage() {
  const [tooltip, setTooltip] = useState<{ label: string; x: number; y: number } | null>(null);

  const tooltipHandlers = (label: string) => ({
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return;
      setTooltip({ label, x: e.clientX, y: e.clientY });
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return;
      setTooltip({ label, x: e.clientX, y: e.clientY });
    },
    onPointerLeave: () => {
      setTooltip((prev) => (prev?.label === label ? null : prev));
    },
  });

  return (
    <div className="info-page">
      <section className="info-header" aria-label="Biography">
        <h1 className="info-greeting">Hi! 👋</h1>

        <div className="info-bio">
          <p>
            I’m Nugi Farhan, a Product Designer based in Bogor, Indonesia. Over the past 6 years,
            I’ve focused on turning product vision into shipped experiences. My work blends
            observational research and user interviews, backed by a Computer Science background that
            lets me prototype and experiment directly using code or AI.
          </p>
          <p>
            Besides my design career, I co-own and manage a retail pharmacy, mentor students at
            Dicoding, and create content about chess. Recently, I continued my studies at BINUS,
            pursuing a master&apos;s degree in design.
          </p>
        </div>

        <div className="info-actions" aria-label="Social links and resume">
          <a
            href="https://drive.google.com/file/d/1VMLH-QqKR-1RVMt6wk0m4X2eQ62GyGIo/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="info-resume-btn"
          >
            Download Resume
          </a>
          <span className="info-actions-divider" aria-hidden="true" />
          <a
            href="https://www.linkedin.com/in/nearfrhn/"
            target="_blank"
            rel="noopener noreferrer"
            className="info-social-link"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <img src="/assets/icon-linkedin.svg" alt="" width={32} height={32} />
          </a>
          <a
            href="https://www.instagram.com/nearfrhn/"
            target="_blank"
            rel="noopener noreferrer"
            className="info-social-link"
            aria-label="Instagram"
            title="Instagram"
          >
            <img src="/assets/icon-instagram.svg" alt="" width={32} height={32} />
          </a>
          <a
            href="https://www.youtube.com/@nearfrhn"
            target="_blank"
            rel="noopener noreferrer"
            className="info-social-link"
            aria-label="YouTube"
            title="YouTube"
          >
            <img src="/assets/icon-youtube.svg" alt="" width={32} height={32} />
          </a>
        </div>
      </section>

      <section className="info-gallery" aria-label="Personal and work photos">
        {/* 1. Top-Left: My uni friends */}
        <figure className="gallery-cell gallery-cell--tinted" {...tooltipHandlers('My uni friends')}>
          <div className="gallery-selfie-frame">
            <img
              src="/assets/info-v2-selfie.png"
              alt="My uni friends"
              className="gallery-img-selfie-crop"
              fetchPriority="high"
            />
          </div>
        </figure>

        {/* 2. Top-Center: Grab gng <3 */}
        <figure className="gallery-cell gallery-cell--dark" {...tooltipHandlers('Grab gng <3')}>
          <div className="gallery-call-frame">
            <img
              src="/assets/info-v2-call.png"
              alt="Grab gng <3"
              className="gallery-img"
              fetchPriority="high"
            />
          </div>
        </figure>

        {/* 3. Right Column (row-span-2): PNJ Workshop */}
        <figure className="gallery-cell gallery-cell--tall" {...tooltipHandlers('PNJ Workshop')}>
          <img
            src="/assets/info-v2-tall.png"
            alt="PNJ Workshop"
            className="gallery-img"
            fetchPriority="high"
          />
        </figure>

        {/* 4. Bottom-Left: BI Digdaya x Hackathon */}
        <figure className="gallery-cell" {...tooltipHandlers('BI Digdaya x Hackathon')}>
          <img
            src="/assets/info-v2-bottom-left.png"
            alt="BI Digdaya x Hackathon"
            className="gallery-img"
            loading="lazy"
          />
        </figure>

        {/* 5. Bottom-Center: Mentoring hackathon team */}
        <figure className="gallery-cell" {...tooltipHandlers('Mentoring hackathon team')}>
          <img
            src="/assets/info-v2-bottom-mid-1.png"
            alt=""
            aria-hidden="true"
            className="gallery-img"
            loading="lazy"
          />
          <img
            src="/assets/info-v2-bottom-mid-2.png"
            alt="Mentoring hackathon team"
            className="gallery-img"
            loading="lazy"
          />
        </figure>
      </section>

      {tooltip && (
        <div
          className="info-tooltip"
          role="tooltip"
          style={{
            transform: `translate3d(${Math.min(tooltip.x + 14, window.innerWidth - 210)}px, ${tooltip.y + 16}px, 0)`,
          }}
        >
          {tooltip.label}
        </div>
      )}
    </div>
  );
}
