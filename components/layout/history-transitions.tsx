"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useReducer, useRef } from "react";
import { flushSync } from "react-dom";

type Traversal = { event: NavigateEvent; path: string; finish: () => void };

/**
 * Lets <ViewTransition> animate browser Back and Forward too. Where the browser can't
 * do that, they stay instant.
 */
export function HistoryTransitions() {
  const pathname = usePathname();
  const renderedPath = useRef(pathname);
  const traversal = useRef<Traversal>(undefined);
  const [, rerender] = useReducer((count: number) => count + 1, 0);

  // Runs before the browser captures the new page, so it's captured at the right scroll position.
  useLayoutEffect(() => {
    renderedPath.current = pathname;
    if (traversal.current?.path !== pathname) return;
    traversal.current.event.scroll();
    traversal.current.finish();
    traversal.current = undefined;
  }, [pathname]);

  useEffect(() => {
    const isSupported =
      window.navigation && CSS.supports("selector(:active-view-transition)");
    if (!isSupported) return;

    let isInterrupting = false;

    // Without this, the browser restores the scroll position while the old page still shows.
    const onNavigate = (event: NavigateEvent) => {
      // Next.js replaces the entry's state while it renders the page.
      if (event.navigationType === "replace") return;
      isInterrupting =
        event.navigationType === "traverse" && traversal.current !== undefined;
      traversal.current?.finish();
      traversal.current = undefined;

      const path = new URL(event.destination.url).pathname;
      if (
        event.navigationType !== "traverse" ||
        !event.canIntercept ||
        // Quick presses are instant, instead of waiting for each other's animation.
        isInterrupting ||
        document.documentElement.matches(":active-view-transition") ||
        // The browser already animated it, for example after a swipe.
        event.hasUAVisualTransition ||
        path === renderedPath.current
      ) {
        return;
      }
      event.intercept({
        scroll: "manual",
        focusReset: "manual",
        handler: () =>
          new Promise<void>((finish) => {
            if (traversal.current?.event === event) {
              traversal.current.finish = finish;
            } else {
              finish();
            }
          }),
      });
      traversal.current = { event, path, finish: () => {} };
    };

    // React doesn't animate updates made during an event of type "popstate", because the
    // browser would restore the scroll position too early. That is handled above.
    const onPopState = (event: PopStateEvent) => {
      if (traversal.current && !event.state) {
        // Next.js ignores entries without a state, such as the skip link's, so no page
        // will render.
        traversal.current.event.scroll();
        traversal.current.finish();
        traversal.current = undefined;
      } else if (traversal.current) {
        Object.defineProperty(event, "type", { value: "history-transition" });
      } else if (isInterrupting) {
        // The page before this one may still be waiting for its animation to start. Once
        // rendered, Next.js saves it to the current history entry, which is now this one.
        // So render it here and undo that, before Next.js handles this event.
        isInterrupting = false;
        const { href } = location;
        flushSync(rerender);
        // Next.js adds its own state in history.replaceState.
        History.prototype.replaceState.call(history, event.state, "", href);
      }
    };

    const { navigation } = window;
    navigation.addEventListener("navigate", onNavigate);
    window.addEventListener("popstate", onPopState, { capture: true });
    return () => {
      navigation.removeEventListener("navigate", onNavigate);
      window.removeEventListener("popstate", onPopState, { capture: true });
    };
  }, []);

  return null;
}
