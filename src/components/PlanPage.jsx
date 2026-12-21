import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Eye, EyeOff, Gift, Menu, Star, X } from "lucide-react";
import { defaultPlans } from "../data/plans";
import StepTracker from "./StepTracker";

// Pixels of page scroll over which all features get revealed
const SCROLL_RANGE = { mobile: 320, desktop: 480 };
const DURATIONS = ["6", "9", "12"];
const STEPS = ["Choose your plan", "Join the induction call", "Start your programme"];
const NAV = [["Plans", "#plans"], ["What’s included", "#included"], ["How it works", "#steps"]];

// Replace with your real offer (display only, no link)
const OFFER = {
  label: "Limited-time offer",
  title: "Save upto 35%",
  text: "Start your transformation today!",
};

// 2499 -> "Rs. 2,499.00"
const inr = (n) => `Rs. ${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const CSS = `
@keyframes fadeUp { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }
.fade-up { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) both }
button, a { -webkit-tap-highlight-color: transparent }
@media (prefers-reduced-motion: reduce) {
  .fade-up { animation: none }
  * { transition: none !important }
}
`;

export default function PlanPage({ plans = defaultPlans, brand = "FitMom Club" }) {
  const [index, setIndex] = useState(0);
  const [months, setMonths] = useState("6");
  const [menu, setMenu] = useState(false);
  const [show, setShow] = useState(true);
  const startX = useRef(0);
  const [progress, setProgress] = useState(0); // 0..1, driven by page scroll

  // Features are revealed one by one while the visitor scrolls the page (mobile and desktop)
  useEffect(() => {
    const onScroll = () => {
      const range = window.innerWidth >= 768 ? SCROLL_RANGE.desktop : SCROLL_RANGE.mobile;
      setProgress(Math.min(1, Math.max(0, window.scrollY / range)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const plan = plans[index];
  const price = plan.prices?.[months];
  const mrp = plan.mrp?.[months];
  const save = price && mrp && mrp > price ? Math.round((1 - price / mrp) * 100) : 0;
  const go = (n) => setIndex((i) => (i + n + plans.length) % plans.length);
  const count = Math.ceil(progress * plan.features.length);
  const swipeEnd = (e) => {
    const d = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(d) > 50) go(d < 0 ? 1 : -1);
  };
  const smooth = "transition-all duration-300 ease-out";
  const glass = `grid h-10 w-10 place-items-center rounded-full bg-white/90 text-brand shadow backdrop-blur hover:bg-white active:scale-95 ${smooth}`;

  return (
    <div className="min-h-screen bg-white pb-28 font-sans font-semibold text-slate-600 md:pb-16">
      <style>{CSS}</style>

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 py-3">
          <span className="font-display text-2xl font-extrabold text-brand">{brand}</span>
          <button className="p-2 text-brand md:hidden" onClick={() => setMenu(!menu)} aria-label="Toggle menu" aria-expanded={menu}>
            {menu ? <X /> : <Menu />}
          </button>
          <nav className={`${menu ? "flex" : "hidden"} w-full flex-col gap-3 pt-3 text-brand md:flex md:w-auto md:flex-row md:gap-8 md:pt-0`}>
            {NAV.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenu(false)} className={`hover:text-slate-500 ${smooth}`}>{label}</a>
            ))}
          </nav>
        </div>
      </header>

      <div id="plans" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-4">
        <div className="flex gap-2 overflow-x-auto p-1 [scrollbar-width:none] md:justify-center [&::-webkit-scrollbar]:hidden">
          {plans.map((p, i) => (
            <button key={p.name} onClick={() => setIndex(i)} aria-pressed={i === index}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-bold active:scale-95 ${smooth} ${i === index ? "bg-brand text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-slate-400"}`}>
              {p.tag}
            </button>
          ))}
        </div>
      </div>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-4 md:grid-cols-2 md:gap-12 md:py-8">
        <section className="min-w-0 md:sticky md:top-20 md:self-start">
          <div
            onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
            onTouchEnd={swipeEnd}
            className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-slate-100 shadow-xl shadow-slate-200 md:aspect-auto md:h-[calc(100dvh-7rem)] md:max-h-[760px]"
          >
            {plans.map((p, i) => (
              <picture key={p.name} aria-hidden={i !== index}
                className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${i === index ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}>
                <source media="(min-width: 768px)" srcSet={p.img} />
                <img src={p.mobimg} alt={p.name} className="h-full w-full object-cover" />
              </picture>
            ))}

            {/* Same position on mobile and desktop. Revealed only while the visitor scrolls. Desktop also has a Hide/Show button. */}
            <div className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black via-black/70 to-transparent transition-all duration-500 ease-out ${count === 0 ? "opacity-0" : show ? "visible opacity-100" : "invisible translate-y-6 opacity-0"}`}>
              <ul key={plan.name} className="space-y-0.5 p-3 md:max-h-[75%] md:space-y-2 md:overflow-y-auto md:p-6">
                {plan. shortFeatures.map((f, i) => (
                  <li key={f}
                    className={`flex gap-2 px-2 py-1 text-xs leading-snug text-white md:px-3 md:py-2 md:text-sm transition-all duration-300 ${i < count ? "opacity-100" : "translate-y-2 opacity-0"}`}>
                    <Check className="h-4 w-4 shrink-0 text-brand-light" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="absolute inset-x-3 top-3 flex items-center justify-between">
              <button onClick={() => go(-1)} aria-label="Previous plan" className={glass}><ChevronLeft /></button>
              
              <button onClick={() => go(1)} aria-label="Next plan" className={glass}><ChevronRight /></button>
            </div>
          </div>
        </section>

        <section className="min-w-0 space-y-5">
          <div key={plan.name} className="fade-up">
            <p className="max-w-sm text-sm text-slate-500">{plan.group} for {plan.for.charAt(0).toLowerCase() + plan.for.slice(1)}</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold leading-tight text-brand md:text-5xl">{plan.name}</h1>
          </div>

          {/* Rating + price */}
          <div className="space-y-2 border-y border-slate-200 py-4">
            <div key={`r-${plan.name}`} className="fade-up flex items-center gap-2">
              <div className="flex gap-0.5 text-emerald-400" role="img" aria-label={`${plan.rating} out of 5 stars`}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={22} strokeWidth={0} className={i < Math.round(plan.rating) ? "fill-current" : "fill-slate-200"} />
                ))}
              </div>
              <span className="text-slate-700">{plan.rating} ({plan.reviews} reviews)</span>
            </div>

            {price && (
              <div key={`p-${plan.name}-${months}`} className="fade-up flex flex-wrap items-center gap-3">
                <span className="font-display text-3xl font-extrabold text-brand md:text-4xl">{inr(price)}</span>
                {mrp && <s className="text-lg text-slate-400">{inr(mrp)}</s>}
                {save > 0 && (
                  <span className="rounded-full bg-red-100 px-[22px] py-[11px] text-[17px] font-extrabold uppercase tracking-wide text-red-600">
                    Save {save}%
                  </span>
                )}
              </div>
            )}
          </div>

          <fieldset>
            <legend className="mb-2 font-display text-lg font-bold text-brand ">Choose duration</legend>
            <div className="grid grid-cols-3 gap-3">
              {DURATIONS.map((d) => (
                <button key={d} onClick={() => setMonths(d)} aria-pressed={months === d}
                  className={`rounded-2xl border-2 bg-white py-4 active:scale-95 ${smooth} ${months === d ? "border-brand" : "border-slate-200 hover:border-slate-400"}`}>
                  <span className="block font-display text-3xl font-extrabold text-brand">{d}</span>
                  <span className="text-xs">months</span>
                  {plan.prices?.[d] && <span className="mt-1 block text-sm font-bold text-brand">{inr(plan.prices[d])}</span>}
                </button>
              ))}
            </div>
          </fieldset>

          <a href={plan.payLinks[months]} className={`group hidden items-center justify-center gap-2 rounded-2xl bg-brand-light py-4 text-lg font-bold text-brand hover:-translate-y-0.5 md:flex ${smooth}`}>
            Buy {months}-month plan <ArrowRight className={`group-hover:translate-x-1 ${smooth}`} />
          </a>

          {/* Static offer: display only, no link or button */}
          <div className="flex items-center gap-4 rounded-2xl border-2 border-red-200 bg-gradient-to-r from-red-50 to-rose-100 p-3">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-red-500 to-red-700 text-white">
              <Gift size={36} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="inline-block rounded-full bg-red-600 px-3 py-0.5 text-xs font-bold text-white">{OFFER.label}</span>
              <span className="mt-1 block font-display text-lg font-bold leading-tight text-red-900">{OFFER.title}</span>
              <span className="block text-sm text-red-600">{OFFER.text}</span>
            </span>
          </div>

          <StepTracker steps={STEPS} />

          <div id="included" key={`list-${plan.name}`} className="fade-up scroll-mt-24 rounded-2xl p-5 ring-1 ring-slate-200">
            <h2 className="font-display text-xl font-bold text-brand">What’s included</h2>
            <ul className="mt-2 divide-y divide-slate-100">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-3 py-3 text-sm md:text-base">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 p-3 backdrop-blur-lg md:hidden">
        <a href={plan.payLinks[months]} className={`flex items-center justify-center gap-2 rounded-2xl bg-brand-light py-3.5 font-bold text-brand active:scale-[.98] ${smooth}`}>
          Buy {plan.tag}, {months} months <ArrowRight size={18} />
        </a>
      </div>
    </div>
  );
}