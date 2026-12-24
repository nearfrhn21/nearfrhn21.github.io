import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Header, type PageRoute } from './components/Header';
import { Rulers } from './components/Rulers';
import { WorksPage } from './pages/WorksPage';
import { InfoPage } from './pages/InfoPage';
import { ArticlesPage } from './pages/ArticlesPage';
import {
  PROJECT_WINDOW_META,
  type ProjectWindowId,
} from './components/ProjectWindow';

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

function stripBase(pathname: string): string {
  if (BASE_PATH && pathname.startsWith(BASE_PATH)) {
    const rest = pathname.slice(BASE_PATH.length);
    return rest || '/';
  }
  return pathname;
}

function projectFromPath(pathname: string): ProjectWindowId | null {
  const clean = stripBase(pathname);
  if (clean.startsWith('/works/taskly')) return 'taskly';
  if (clean.startsWith('/works/apdf')) return 'apdf';
  if (clean.startsWith('/works/rahasia')) return 'rahasia';
  if (clean.startsWith('/works/alterra-bills')) return 'alterra-bills';
  if (clean.startsWith('/works/baliverse')) return 'baliverse';
  if (clean.startsWith('/works/tren')) return 'tren';
  if (clean.startsWith('/works/telkomsel')) return 'telkomsel';
  return null;
}

function routeFromPath(pathname: string): PageRoute {
  const clean = stripBase(pathname);
  if (clean.startsWith('/info')) return 'info';
  if (clean.startsWith('/articles')) return 'articles';
  return 'works';
}

function pathFromRoute(route: PageRoute, project: ProjectWindowId | null = null): string {
  if (route === 'works' && project) {
    return `${BASE_PATH}/works/${PROJECT_WINDOW_META[project].slug}`;
  }
  if (route === 'info') return `${BASE_PATH}/info`;
  if (route === 'articles') return `${BASE_PATH}/articles`;
  return `${BASE_PATH}/`;
}

const DOCUMENT_TITLES: Record<PageRoute, string> = {
  works: 'Nugi Farhan | Selected Works',
  info: 'Nugi Farhan | Info / About',
  articles: 'Nugi Farhan | Articles',
};

export function App() {
  const [page, setPage] = useState<PageRoute>(() => routeFromPath(window.location.pathname));
  const [activeProject, setActiveProject] = useState<ProjectWindowId | null>(() =>
    projectFromPath(window.location.pathname),
  );
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (page === 'works' && activeProject) {
      document.title = PROJECT_WINDOW_META[activeProject].docTitle;
    } else {
      document.title = DOCUMENT_TITLES[page];
    }
  }, [page, activeProject]);

  const transitionToPage = useCallback((nextPage: PageRoute, pushHistory: boolean) => {
    const applyUpdate = () => {
      flushSync(() => {
        setPage(nextPage);
        setActiveProject(null);
      });
      if (pushHistory) {
        const nextPath = pathFromRoute(nextPage);
        if (window.location.pathname !== nextPath) {
          window.history.pushState({ page: nextPage, project: null }, '', nextPath);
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

    const transition = document.startViewTransition(() => {
      applyUpdate();
    });

    transition.finished.finally(() => {
      focusMain();
    });
  }, []);

  const handleNavigate = useCallback(
    (nextPage: PageRoute) => {
      if (nextPage === page && !activeProject) return;
      transitionToPage(nextPage, true);
    },
    [page, activeProject, transitionToPage],
  );

  const handleOpenProject = useCallback((projectId: ProjectWindowId) => {
    setPage('works');
    setActiveProject(projectId);
    const nextPath = pathFromRoute('works', projectId);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page: 'works', project: projectId }, '', nextPath);
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    const nextPath = pathFromRoute('works');
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page: 'works', project: null }, '', nextPath);
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const nextPage = routeFromPath(window.location.pathname);
      const nextProject = projectFromPath(window.location.pathname);
      setPage(nextPage);
      setActiveProject(nextProject);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <>
      <Rulers />
      <Header currentPage={page} onNavigate={handleNavigate} />
      <main ref={mainRef} className="page-main" tabIndex={-1}>
        {page === 'works' && (
          <WorksPage
            activeProject={activeProject}
            onOpenProject={handleOpenProject}
            onCloseProject={handleCloseProject}
          />
        )}
        {page === 'info' && <InfoPage />}
        {page === 'articles' && <ArticlesPage />}
      </main>
    </>
  );
}
