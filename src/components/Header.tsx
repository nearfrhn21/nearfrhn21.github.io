import { useEffect, useId, useRef } from 'react';

export type PageRoute =
  | 'works'
  | 'info'
  | 'articles'
  | 'taskly'
  | 'alterra-bills'
  | 'tren'
  | 'rahasia-gadis'
  | 'telkomsel';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  stickyBelowHero?: boolean;
}

const PAGE_TITLES: Record<PageRoute, string> = {
  works: 'Selected Works',
  info: 'Info / About',
  articles: 'Articles',
  taskly: 'Taskly',
  'alterra-bills': 'Alterra Bills',
  tren: 'Tren: Stock Trading',
  'rahasia-gadis': 'Rahasia Gadis',
  telkomsel: 'Telkomsel Omnichannel',
};

const NAV_ITEMS: { id: PageRoute; label: string; href: string }[] = [
  { id: 'works', label: 'Works', href: '/' },
  { id: 'info', label: 'Info', href: '/info' },
  { id: 'articles', label: 'Articles', href: '/articles' },
];

export function Header({ currentPage, onNavigate, stickyBelowHero = false }: HeaderProps) {
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastWidthRef = useRef<number>(0);

  useEffect(() => {
    if (typeof HTMLElement !== 'undefined' && !Object.hasOwn(HTMLElement.prototype, 'popover')) {
      import('@oddbird/popover-polyfill');
    }
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const updateLayout = (force = false) => {
      const currentWidth = header.clientWidth;
      const wasWide = header.classList.contains('is-wide');

      if (!force && !wasWide && currentWidth <= lastWidthRef.current) {
        lastWidthRef.current = currentWidth;
        return;
      }

      const wasOpen = !wasWide && menu.matches(':popover-open');

      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fitsInline = inner.scrollWidth <= inner.clientWidth;

      if (fitsInline) {
        header.classList.add('is-wide');
        menu.removeAttribute('popover');
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // Popover already open or not yet upgraded
          }
        }
      }

      lastWidthRef.current = currentWidth;
      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    updateLayout(true);

    const observer = new ResizeObserver(() => {
      updateLayout(false);
    });
    observer.observe(header);
    observer.observe(menu);

    return () => observer.disconnect();
  }, [currentPage]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    const menu = menuRef.current;
    if (menu && menu.hasAttribute('popover') && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // Ignore if not currently open
      }
    }

    onNavigate(page);
  };

  const isCaseStudy =
    currentPage === 'taskly' ||
    currentPage === 'alterra-bills' ||
    currentPage === 'tren' ||
    currentPage === 'rahasia-gadis' ||
    currentPage === 'telkomsel';

  return (
    <header
      ref={headerRef}
      className={stickyBelowHero ? 'site-header site-header--sticky' : 'site-header'}
    >
      <div ref={innerRef} className="header-inner">
        <div className="brand-pill">
          {isCaseStudy ? (
            <>
              <a
                href="/"
                className="brand-back-link"
                aria-label="Back to Selected Works"
                onClick={(e) => handleLinkClick(e, 'works')}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M19 12H5m0 0l6 6m-6-6l6-6"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <div className="brand-divider" aria-hidden="true" />
              <a
                href="/"
                className="brand-logo-link"
                aria-label="Nugi Farhan — Home"
                onClick={(e) => handleLinkClick(e, 'works')}
              >
                <img
                  src="/assets/nugi-farhan-logo.svg"
                  alt="nugi farhan"
                  className="brand-logo-img"
                  width={85}
                  height={16}
                />
              </a>
            </>
          ) : (
            <>
              <a
                href="/"
                className="brand-logo-link"
                aria-label="Nugi Farhan — Home"
                onClick={(e) => handleLinkClick(e, 'works')}
              >
                <img
                  src="/assets/nugi-farhan-logo.svg"
                  alt="nugi farhan"
                  className="brand-logo-img"
                  width={85}
                  height={16}
                />
              </a>
              <div className="brand-divider" aria-hidden="true" />
              <p className="brand-page-title">{PAGE_TITLES[currentPage]}</p>
            </>
          )}
        </div>

        <div className="nav-pill">
          <nav className="site-nav" aria-label="Primary">
            <button
              className="menu-button"
              type="button"
              popoverTarget={menuId}
              popoverTargetAction="toggle"
              aria-controls={menuId}
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <span>Menu</span>
            </button>

            <ul
              ref={menuRef}
              id={menuId}
              className="site-menu"
              {...({ popover: 'auto' } as Record<string, string>)}
            >
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="nav-link"
                    aria-current={currentPage === item.id ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-divider" aria-hidden="true" />

          <a className="email-button" href="mailto:nugifarhan@gmail.com">
            Email
          </a>
        </div>
      </div>
    </header>
  );
}
