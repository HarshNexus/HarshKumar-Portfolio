import { setMotion, useMotion } from "../../lib/motion";

export const MotionToggle: React.FC = () => {
  const motion = useMotion();
  return (
    <button
      type="button"
      onClick={() => setMotion(!motion)}
      aria-pressed={motion}
      aria-label={`Motion ${motion ? "on" : "off"}. Toggle animations`}
      className="fixed bottom-4 right-4 z-[70] font-mono text-[11px] uppercase tracking-[0.18em] px-3 py-2 rounded-full border border-white/15 bg-black/60 backdrop-blur text-gray-300 hover:text-white hover:border-accent transition-colors"
    >
      Motion <span className={motion ? "text-accent" : "text-gray-500"}>{motion ? "On" : "Off"}</span>
    </button>
  );
};
