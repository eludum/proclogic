import { useSyncExternalStore } from "react"

function subscribe(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true })
  return () => window.removeEventListener("scroll", onStoreChange)
}

// The server has no scroll position; false is what the previous implementation
// rendered before its effect ran, so nothing downstream sees a new value.
const getServerSnapshot = () => false

/**
 * Whether the page is scrolled past `threshold`.
 *
 * useSyncExternalStore rather than state kept in step by an effect: scroll
 * position is an external store, and subscribing to it directly means the first
 * client render already has the right answer instead of rendering the unscrolled
 * header and correcting itself.
 */
export default function useScroll(threshold: number) {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold,
    getServerSnapshot,
  )
}
