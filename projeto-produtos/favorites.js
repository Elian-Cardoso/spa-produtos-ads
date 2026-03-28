const STORAGE_KEY = 'fake_store_favorites';

export function getFavorites() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveFavorites(favorites) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

export function isFavorite(productId) {
  const favorites = getFavorites();
  return favorites.some((item) => item.id === productId);
}

export function toggleFavorite(product) {
  const favorites = getFavorites();
  const exists = favorites.some((item) => item.id === product.id);

  let updated;

  if (exists) {
    updated = favorites.filter((item) => item.id !== product.id);
  } else {
    updated = [...favorites, product];
  }

  saveFavorites(updated);
}