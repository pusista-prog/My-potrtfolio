import {
  Component,
  lazy,
  Suspense,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";

// This import runs only after the case has been opened, including its CSS chunk.
const MatchPointCase = lazy(() => import("./cases/MatchPointCase"));

class CaseLoadBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed)
      return (
        <p className="case-loading" role="alert">
          Couldn’t load this case. Please refresh the page and try again.
        </p>
      );
    return this.props.children;
  }
}

export default function CaseDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    const trigger = document.activeElement as HTMLElement | null;
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;
    const body = document.body;
    const root = document.documentElement;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    const previousRoot = {
      overflow: root.style.overflow,
      gutter: root.style.scrollbarGutter,
    };
    root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    let fixedBody = false;
    const applyScrollLock = () => {
      const needsFixedBody = window.matchMedia("(max-width: 1023px)").matches;
      if (needsFixedBody === fixedBody) return;
      if (needsFixedBody) {
        Object.assign(body.style, {
          position: "fixed",
          top: `-${scrollY}px`,
          left: `-${scrollX}px`,
          width: "100%",
          overflow: "hidden",
        });
      } else {
        // A fixed body would move the visible desktop sticky sidebar upward.
        Object.assign(body.style, previous);
        window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
      }
      fixedBody = needsFixedBody;
    };
    applyScrollLock();
    window.addEventListener("resize", applyScrollLock);
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      clearTimeout(closeTimer.current);
      window.removeEventListener("resize", applyScrollLock);
      dialog.close();
      Object.assign(body.style, previous);
      root.style.overflow = previousRoot.overflow;
      root.style.scrollbarGutter = previousRoot.gutter;
      window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  function requestClose() {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    dialogRef.current
      ?.querySelectorAll("video")
      .forEach((video) => video.pause());
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? 0
      : 240;
    closeTimer.current = setTimeout(onClose, duration);
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-label="Match Point project case"
      aria-modal="true"
      data-state={closing ? "closing" : "open"}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const focusable = [
          ...event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])',
          ),
        ].filter((element) => element.getClientRects().length > 0);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
    >
      <div className="case-panel">
        <button
          ref={closeRef}
          className="case-close"
          type="button"
          aria-label="Close Match Point case"
          onClick={requestClose}
        >
          <span aria-hidden="true" />
        </button>
        <div className="case-scroll" tabIndex={0} aria-label="Case content">
          <div className="case-content">
            <CaseLoadBoundary>
              <Suspense
                fallback={
                  <div className="case-loading" role="status">
                    <h1>Match Point</h1>
                    <p>Loading case…</p>
                  </div>
                }
              >
                <MatchPointCase />
              </Suspense>
            </CaseLoadBoundary>
          </div>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
