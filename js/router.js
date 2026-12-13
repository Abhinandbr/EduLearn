/* EduLearn Hash Router & Multi-Level Back Stack */
window.EduLearn = window.EduLearn || {};

window.EduLearn.router = (function () {
  const historyStack = [];
  let onRouteChange = null;
  let currentRoute = 'home';

  function parseHash() {
    const raw = (window.location.hash || '').replace(/^#\/?/, '').trim();
    return raw || 'home';
  }

  function getParentRoute(route) {
    if (route.startsWith('course/')) return 'batches';
    if (route.startsWith('batch/')) return 'home';
    return 'home';
  }

  function navigate(route, options = {}) {
    const target = route || 'home';
    if (target === currentRoute && !options.force) return;

    if (!options.fromHashChange) {
      if (target !== 'home') {
        historyStack.push(currentRoute);
      } else {
        historyStack.length = 0;
      }
      const nextHash = target === 'home' ? '#home' : '#' + target;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
        return;
      }
    }

    currentRoute = target;
    if (typeof onRouteChange === 'function') {
      onRouteChange(target);
    }
  }

  function goBack() {
    if (historyStack.length > 0) {
      const prev = historyStack.pop();
      currentRoute = prev;
      const nextHash = prev === 'home' ? '#home' : '#' + prev;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
        return;
      }
      if (typeof onRouteChange === 'function') {
        onRouteChange(prev);
      }
      return;
    }

    const parent = getParentRoute(currentRoute);
    navigate(parent);
  }

  function init(handler) {
    onRouteChange = handler;

    window.addEventListener('hashchange', () => {
      const next = parseHash();
      if (next !== currentRoute) {
        if (next === 'home') {
          historyStack.length = 0;
        }
        currentRoute = next;
        if (typeof onRouteChange === 'function') {
          onRouteChange(next);
        }
      }
    });

    currentRoute = parseHash();
    if (typeof onRouteChange === 'function') {
      onRouteChange(currentRoute);
    }
  }

  return {
    init,
    navigate,
    goBack,
    getCurrentRoute: () => currentRoute
  };
})();
