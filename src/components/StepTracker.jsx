import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

export default function StepTracker({ steps }) {
  const ref = useRef(null);
  const [play, setPlay] = useState(false);

  // Start the animation when the tracker scrolls into view
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div id="steps" ref={ref} className="relative scroll-mt-24 py-2">
      {/* Light track, with the growing line inside it */}
      <div aria-hidden="true" className="absolute top-[22px] h-1 overflow-hidden rounded-full bg-slate-100"
        // Runs from the centre of the first circle to the centre of the last
        style={{ left: `${50 / steps.length}%`, right: `${50 / steps.length}%` }}
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-[1500ms] ease-linear motion-reduce:transition-none"
          style={{ width: play ? "100%" : "0%" }}
        />
      </div>

      <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((step, i) => {
          // Each circle fills as the line reaches it
          const delay = `${(1500 * i) / Math.max(steps.length - 1, 1)}ms`;
          return (
            <li key={step} className="flex flex-col items-center px-1 text-center">
              <span
                style={{ transitionDelay: delay }}
                className={`grid h-8 w-8 place-items-center rounded-full transition-all duration-300 motion-reduce:transition-none ${play ? "scale-100 bg-brand" : "scale-75 bg-slate-200"}`}
              >
                <Check
                  size={16}
                  strokeWidth={3}
                  style={{ transitionDelay: delay }}
                  className={`text-white transition-all duration-300 motion-reduce:transition-none ${play ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                />
              </span>
              <span className="mt-2 max-w-[100px] md:max-w-sm text-xs font-bold leading-snug text-slate-900 md:text-sm">{step}</span>
              <span className="mt-1text-xs text-slate-500">Step {i + 1}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}