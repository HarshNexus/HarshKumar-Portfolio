import { useCallback } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useMotion } from "../../lib/motion";

interface Options {
  /** click position: circular reveal grows from here (otherwise a curtain wipe is used) */
  origin?: { x: number; y: number };
  /** element whose view-transition-name is shared with the destination title */
  titleEl?: HTMLElement | null;
}

type VTDocument = Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };

/**
 * Navigate with the View Transitions API (clip-path curtain / circular reveal).
 * Falls back to a plain navigation when unsupported or when motion is off.
 */
export function useTransitionNavigate() {
  const navigate = useNavigate();
  const motion = useMotion();

  return useCallback(
    (to: string, opts: Options = {}) => {
      const doc = document as VTDocument;
      if (!motion || !doc.startViewTransition) {
        navigate(to);
        return;
      }
      const root = document.documentElement;
      if (opts.origin) {
        root.style.setProperty("--vt-x", `${opts.origin.x}px`);
        root.style.setProperty("--vt-y", `${opts.origin.y}px`);
        root.dataset.vt = "circle";
      } else {
        root.dataset.vt = "wipe";
      }
      if (opts.titleEl) opts.titleEl.style.setProperty("view-transition-name", "project-title");

      const t = doc.startViewTransition(() => {
        flushSync(() => navigate(to));
      });
      t.finished.finally(() => {
        delete root.dataset.vt;
        root.style.removeProperty("--vt-x");
        root.style.removeProperty("--vt-y");
        opts.titleEl?.style.removeProperty("view-transition-name");
      });
    },
    [navigate, motion]
  );
}
