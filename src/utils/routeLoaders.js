const routeLoaders = {
  "/": () => import("../pages/Home"),
  "/about": () => import("../pages/About"),
  "/projects": () => import("../pages/Projects"),
  "/contact": () => import("../pages/Contact"),
};

export function loadRoute(path) {
  return (routeLoaders[path] ?? (() => import("../pages/NotFound")))();
}

export function preloadRoute(path) {
  void loadRoute(path).catch((error) => {
    console.error(`Unable to preload route: ${path}`, error);
  });
}