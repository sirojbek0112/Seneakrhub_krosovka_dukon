export const STORAGE_KEYS = {
  THEME: 'sneakerhub_theme',
  CART: 'sneakerhub_cart',
  WISHLIST: 'sneakerhub_wishlist',
  INTRO_SEEN: 'sneakerhub_intro_seen',
  NEWSLETTER: 'sneakerhub_newsletter_email',
  NEWSLETTER_LIST: 'sneakerhub_newsletter_list',
  ORDERS: 'sneakerhub_demo_orders',
  COMPARE: 'sneakerhub_compare',
  RECENTLY_VIEWED: 'sneakerhub_recently_viewed',
  REVIEWS: 'sneakerhub_demo_reviews',
  DROP_ALERTS: 'sneakerhub_drop_alerts',
  PROFILE: 'sneakerhub_profile',
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode failures
  }
}
