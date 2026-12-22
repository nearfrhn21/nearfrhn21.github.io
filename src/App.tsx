import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Header, type PageRoute } from './components/Header';
import { Rulers } from './components/Rulers';
import { WorksPage } from './pages/WorksPage';
import { InfoPage } from './pages/InfoPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { TasklyCaseStudyPage } from './pages/TasklyCaseStudyPage';

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

function stripBase(pathname: string): string {
  if (BASE_PATH && pathname.startsWith(BASE_PATH)) {
    const rest = pathname.slice(BASE_PATH.length);
    return rest || '/';
  }
  return pathname;
}

function routeFromPath(pathname: string): PageRoute {
  const clean = stripBase(pathname);
  if (clean.startsWith('/works/taskly')) return 'taskly';
  if (clean.startsWith('/info')) return 'info';
  if (clean.startsWith('/articles')) return 'articles';
  return 'works';
}

function pathFromRoute(route: PageRoute): string {
  if (route === 'taskly') return `${BASE_PATH}/works/taskly`;
  if (route === 'info') return `${BASE_PATH}/info`;
  if (route === 'articles') return `${BASE_PATH}/articles`;
  return `${BASE_PATH}/`;
}

const DOCUMENT_TITLES: Record<PageRoute, string> = {
  works: 'Nugi Farhan — Selected Works',
  info: 'Nugi Farhan — Info / About',
  articles: 'Nugi Farhan — Articles',
  taskly: 'Taskly: Your Mac’s everyday carry — Nugi Farhan',
};

const TASKLY_HERO_SRC = '/assets/taskly-hero-banner.png';

function preloadTasklyHero(): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = TASKLY_HERO_SRC;
    if (img.complete) {
      img.decode().catch(() => {}).finally(resolve);
      return;
    }
    img.onload = () => {
      img.decode().catch(() => {}).finally(resolve);
    };
    img.onerror = () => resolve();
  });
}

export function App() {
  const [page, setPage] = useState<PageRoute>(() => routeFromPath(window.location.pathname));
  const pageRef = useRef<PageRoute>(page);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    pageRef.current = page;
    document.title = DOCUMENT_TITLES[page];
  }, [page]);

  const transitionToPage = useCallback((nextPage: PageRoute, pushHistory: boolean) => {
    const fromPage = pageRef.current;
    const isTasklyHeroMorph =
      (fromPage === 'works' && nextPage === 'taskly') ||
      (fromPage === 'taskly' && nextPage === 'works');

    const applyUpdate = () => {
      flushSync(() => {
        setPage(nextPage);
      });
      if (pushHistory) {
        const nextPath = pathFromRoute(nextPage);
        if (window.location.pathname !== nextPath) {
          window.history.pushState({ page: nextPage }, '', nextPath);
        }
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    const focusMain = () => {
      mainRef.current?.focus({ preventScroll: true });
    };

    if (typeof document.startViewTransition !== 'function') {
      applyUpdate();
      focusMain();
      return;
    }

    if (isTasklyHeroMorph) {
      document.documentElement.dataset.transition = 'taskly';
    }

    const transition = document.startViewTransition(async () => {
      if (nextPage === 'taskly') {
        await preloadTasklyHero();
      }
      applyUpdate();
    });

    transition.finished.finally(() => {
      delete document.documentElement.dataset.transition;
      focusMain();
    });
  }, []);

  const handleNavigate = useCallback(
    (nextPage: PageRoute) => {
      if (nextPage === page) return;
      transitionToPage(nextPage, true);
    },
    [page, transitionToPage],
  );

  useEffect(() => {
    const handlePopState = () => {
      const next = routeFromPath(window.location.pathname);
      transitionToPage(next, false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [transitionToPage]);

  const isTaskly = page === 'taskly';

  return (
    <>
      <Rulers />
      {isTaskly && (
        <div className="taskly-hero-banner">
          <img
            src={TASKLY_HERO_SRC}
            alt="Taskly app sitting under the macOS notch"
            width={1416}
            height={283}
            fetchPriority="high"
          />
        </div>
      )}
      <Header currentPage={page} onNavigate={handleNavigate} stickyBelowHero={isTaskly} />
      <main ref={mainRef} className="page-main" tabIndex={-1}>
        {page === 'works' && <WorksPage onOpenTaskly={() => handleNavigate('taskly')} />}
        {page === 'info' && <InfoPage />}
        {page === 'articles' && <ArticlesPage />}
        {page === 'taskly' && <TasklyCaseStudyPage />}
      </main>
    </>
  );
}
