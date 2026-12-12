// Private pictures for the visual library (real app icons). They are served only to signed-in people
// and are never part of the public site bundle. Until they arrive, the drawn symbols are shown instead.
import { useSyncExternalStore } from "react";
import { academyRequest } from "@/lib/api.js";

let images = {};
let request;
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  request ??= academyRequest("/academy/assets/images").then((data) => {
    images = data?.images || {};
    listeners.forEach((notify) => notify());
  }).catch(() => {});
  return () => listeners.delete(listener);
}

export function useAcademyImages() {
  return useSyncExternalStore(subscribe, () => images);
}
