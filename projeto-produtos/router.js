let currentRoute = 'products';

export function navigateTo(route) {
  currentRoute = route;
}

export function getCurrentRoute() {
  return currentRoute;
}