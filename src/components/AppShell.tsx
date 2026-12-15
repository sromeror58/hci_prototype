import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { paths } from '../lib/paths';
import { cx } from '../lib/styles';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function SiteHeader() {
  const { pathname } = useLocation();
  const onHome = pathname === '/';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <Link to={paths.home} className="flex min-h-11 items-center gap-2 no-underline">
          <span className="text-base font-semibold text-slate-900">LearnPath</span>
          <span className="rounded border border-slate-300 px-1.5 py-0.5 text-xs font-medium text-slate-600">
            Prototype
          </span>
        </Link>
        <nav aria-label="Site">
          <Link
            to={paths.home}
            aria-current={onHome ? 'page' : undefined}
            className={cx(
              'inline-flex min-h-11 items-center rounded-md px-2 text-sm no-underline',
              onHome ? 'font-semibold text-slate-900' : 'text-link underline underline-offset-2',
            )}
          >
            My Courses
          </Link>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200">
      <p className="mx-auto max-w-6xl px-4 py-4 text-sm leading-6 text-slate-600 md:px-6">
        Interactive coursework prototype · Sample data. Not the University of Edinburgh Learn platform,
        and not evaluated with students.
      </p>
    </footer>
  );
}

export function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f6f7] text-slate-900">
      <ScrollToTop />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
