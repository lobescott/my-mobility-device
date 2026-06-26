export type ActivityEventType =
  | "page_view"
  | "cart_add"
  | "order_placed"
  | "checkout_started";

export interface ActivityEvent {
  id: string;
  timestamp: number;
  event: ActivityEventType;
  detail: string;
  meta?: string;
}

const KEY = "mmd_activity";
const MAX = 500;

export function trackActivity(
  event: ActivityEventType,
  detail: string,
  meta?: string
) {
  try {
    const list: ActivityEvent[] = JSON.parse(localStorage.getItem(KEY) || "[]");
    list.unshift({
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: Date.now(),
      event,
      detail,
      meta,
    });
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX)));
  } catch {}
}

export function getActivities(): ActivityEvent[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
}

export function clearActivities() {
  localStorage.removeItem(KEY);
}
