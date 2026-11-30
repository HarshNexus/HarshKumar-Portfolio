import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { isCoarsePointer, useMotion } from "../../lib/motion";

/** Small custom cursor: grows on links, shows a label for [data-cursor="..."]. Off on touch devices. */
export const Cursor: React.FC = () => {
  const wrap = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const motion = useMotion();

  useEffect(() => {
    if (!motion || isCoarsePointer() || !wrap.current || !dot.current || !label.current) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");
    const xTo = gsap.quickTo(wrap.current, "x", { duration: 0.25, ease: "power3" });
    const yTo = gsap.quickTo(wrap.current, "y", { duration: 0.25, ease: "power3" });

    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      wrap.current!.style.opacity = "1";
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button, summary, [role=button]");
      const text = t?.getAttribute("data-cursor") ?? "";
      label.current!.textContent = text;
      dot.current!.dataset.state = text ? "label" : t ? "link" : "idle";
    };
    const leave = () => {
      wrap.current!.style.opacity = "0";
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
    };
  }, [motion]);

  if (!motion || isCoarsePointer()) return null;
  return (
    <div ref={wrap} className="fixed top-0 left-0 z-[100] pointer-events-none opacity-0" aria-hidden="true">
      <div ref={dot} data-state="idle" className="cursor-dot">
        <span ref={label} className="cursor-label" />
      </div>
    </div>
  );
};
