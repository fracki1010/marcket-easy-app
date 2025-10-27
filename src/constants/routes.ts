export const ROUTES = {
  root: "/",
  home: "/home",
  settings: "/settings",
} as const;

export type AppRoute = typeof ROUTES[keyof typeof ROUTES];
