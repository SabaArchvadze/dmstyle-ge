import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const NAV_ORDER = ['/', '/branches', '/services', '/about'];
const UNDERLINE_TRANSITION =
  'transform 480ms cubic-bezier(0.22, 1, 0.36, 1), width 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease';
const UNDERLINE_NAV_MS = 420;

const navIndex = (path: string) => {
  const clean = path.replace(/\/$/, '') || '/';
  if (clean === '/') return 0;
  const match = NAV_ORDER.findIndex(
    (item, index) => index > 0 && (clean === item || clean.startsWith(`${item}/`)),
  );
  return match === -1 ? 0 : match;
};

const pathMatchesHref = (path: string, href: string) => {
  const clean = path.replace(/\/$/, '') || '/';
  if (href === '/') return clean === '/';
  return clean === href || clean.startsWith(`${href}/`);
};

let lenis: Lenis | null = null;
let navigating = false;

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const destroyLenis = () => {
  lenis?.destroy();
  lenis = null;
};

const initLenis = () => {
  destroyLenis();
  if (prefersReducedMotion()) return;

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  const frame = (time: number) => {
    lenis?.raf(time);
    requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
};

const syncActiveNav = (path = window.location.pathname) => {
  document.querySelectorAll<HTMLAnchorElement>('.site-navigation a[href]').forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (href === '#contact' || href.startsWith('#')) return;
    link.classList.toggle('active', pathMatchesHref(path, href));
  });
};

const readUnderlineBox = () => {
  const nav = document.querySelector<HTMLElement>('.site-navigation');
  const active = nav?.querySelector<HTMLElement>('a.active');
  if (!nav || !active) return null;
  if (window.matchMedia('(max-width: 900px)').matches) return null;

  const navBox = nav.getBoundingClientRect();
  const linkBox = active.getBoundingClientRect();
  return {
    left: linkBox.left - navBox.left,
    width: linkBox.width,
  };
};

const placeUnderline = (immediate = false, syncPath?: string | false) => {
  if (syncPath !== false) {
    syncActiveNav(typeof syncPath === 'string' ? syncPath : window.location.pathname);
  }

  const line = document.querySelector<HTMLElement>('.nav-underline');
  if (!line) return;

  if (window.matchMedia('(max-width: 900px)').matches) {
    line.style.opacity = '0';
    return;
  }

  const box = readUnderlineBox();
  if (!box) return;

  if (immediate) {
    line.style.transition = 'none';
  } else {
    line.style.transition = UNDERLINE_TRANSITION;
  }

  line.style.opacity = '1';
  line.style.width = `${box.width}px`;
  line.style.transform = `translateX(${box.left}px)`;

  if (immediate) {
    line.getBoundingClientRect();
    line.style.transition = UNDERLINE_TRANSITION;
  }
};

const animateUnderlineToPath = (nextPath: string) => {
  if (window.matchMedia('(max-width: 900px)').matches) return;

  placeUnderline(true);
  syncActiveNav(nextPath);
  requestAnimationFrame(() => {
    placeUnderline(false, false);
  });
};

const directionFor = (fromPath: string, toPath: string) =>
  navIndex(toPath) >= navIndex(fromPath) ? 'forward' : 'back';

const goTo = (href: string, dir: 'forward' | 'back') => {
  if (navigating) return;
  navigating = true;

  const nextPath = new URL(href, window.location.origin).pathname;
  sessionStorage.setItem('dms-nav-dir', dir);
  document.documentElement.dataset.navDir = dir;
  sessionStorage.removeItem('dms-underline');

  if (prefersReducedMotion()) {
    window.location.assign(href);
    return;
  }

  animateUnderlineToPath(nextPath);

  document.documentElement.classList.remove(
    'page-enter-from-left',
    'page-enter-from-right',
    'page-exit-left',
    'page-exit-right',
  );
  document.documentElement.classList.add(dir === 'forward' ? 'page-exit-left' : 'page-exit-right');

  window.setTimeout(() => {
    window.location.assign(href);
  }, UNDERLINE_NAV_MS);
};

const bindInternalNavigation = () => {
  document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
    if (link.dataset.navMotionBound) return;
    link.dataset.navMotionBound = 'true';

    link.addEventListener('click', (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(link.href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.hash && url.pathname === window.location.pathname) return;

      const nextPath = url.pathname;
      const currentPath = window.location.pathname;
      if (nextPath === currentPath && !url.hash) {
        event.preventDefault();
        return;
      }

      const isSitePage =
        nextPath === '/' ||
        nextPath.startsWith('/branches') ||
        nextPath.startsWith('/services') ||
        nextPath.startsWith('/about');

      if (!isSitePage) return;

      event.preventDefault();
      goTo(`${nextPath}${url.search}${url.hash}`, directionFor(currentPath, nextPath));
    });
  });
};

const finishEnterAnimation = () => {
  window.setTimeout(() => {
    document.documentElement.classList.remove('page-enter-from-right', 'page-enter-from-left');
    sessionStorage.removeItem('dms-nav-dir');
  }, 400);
};

const warmPrefetch = () => {
  const routes = ['/', '/branches/', '/services/', '/about/'];
  routes.forEach((route) => {
    const current = window.location.pathname.replace(/\/$/, '') || '/';
    const target = route.replace(/\/$/, '') || '/';
    if (current === target) return;
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = route;
    link.as = 'document';
    document.head.appendChild(link);
  });
};

const boot = () => {
  finishEnterAnimation();
  initLenis();
  bindInternalNavigation();
  placeUnderline(true);
  warmPrefetch();
};

window.addEventListener('resize', () => placeUnderline(true));
window.addEventListener('dms:language-change', () => {
  requestAnimationFrame(() => placeUnderline(false));
});

boot();
