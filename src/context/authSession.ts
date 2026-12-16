import { useSyncExternalStore } from "react";

// Client-side navigation state only. The API must enforce authorization.
const eventName = "auth-session-change";
function notify() {
  window.dispatchEvent(new Event(eventName));
}
function subscribe(callback: () => void) {
  window.addEventListener(eventName, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(eventName, callback);
    window.removeEventListener("storage", callback);
  };
}
function snapshot() {
  return localStorage.getItem("id")
    ? localStorage.getItem("isAdmin") === "true" ? "admin" : "user"
    : "guest";
}
export function useAuthSession() {
  return useSyncExternalStore(subscribe, snapshot);
}
export function setAuthSession(id: string, isAdmin: boolean) {
  if (localStorage.getItem("id") !== id) {
    for (const key of ["cartContext", "FavContext", "checkout"]) localStorage.removeItem(key);
  }
  localStorage.removeItem("token");
  localStorage.setItem("id", id);
  localStorage.setItem("isAdmin", String(isAdmin));
  notify();
}
export function clearAuthSession() {
  for (const key of ["cartContext", "FavContext", "checkout"]) localStorage.removeItem(key);
  for (const key of ["id", "isAdmin", "token"]) localStorage.removeItem(key);
  notify();
}

export function useAccountKey() {
  return useSyncExternalStore(subscribe, () => localStorage.getItem("id") ?? "guest");
}
