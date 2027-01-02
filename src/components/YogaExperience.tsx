"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Clock, Heart, Instagram, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { gsap, registerGsap } from "@/lib/gsap";
import {
  CLASS_LEVELS,
  YOGA_BUSINESS,
  YOGA_FAQS,
  YOGA_MENU,
  YOGA_MODES,
  YOGA_STEPS,
  type YogaModeId,
} from "@/data/yoga";
import {
  DummyChatbot,
  ModeBottomSheet,
  ModernFooter,
  ModernNavbar,
  useThemeAndLang,
} from "@/components/StudioWidgets";
import { RichSections } from "@/components/RichSections";

export function YogaExperience() {
  const [activeId, setActiveId] = useState<YogaModeId>("hatha");
  const [activeHotspotId, setActiveHotspotId] = useState<string>(YOGA_MODES[0].hotspots[0].id);
  const [selectedVariant, setSelectedVariant] = useState<number>(0);
  const [levelPref, setLevelPref] = useState<string>(CLASS_LEVELS[0].id);
  const [chapterIndex, setChapterIndex] = useState<number>(0);
  const [sheetOpen, setSheetOpen] = useState(false);

  const { dark, toggleDark, lang, toggleLang } = useThemeAndLang();

  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const washRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const ch1Ref = useRef<HTMLDivElement>(null);
  const ch2Ref = useRef<HTMLDivElement>(null);
  const ch3Ref = useRef<HTMLDivElement>(null);
  const ch4Ref = useRef<HTMLDivElement>(null);
  const ch5Ref = useRef<HTMLDivElement>(null);

  const mode = useMemo(
    () => YOGA_MODES.find((m) => m.id === activeId) ?? YOGA_MODES[0],
    [activeId]
  );

  const activeHotspot =
    mode.hotspots.find((h) => h.id === activeHotspotId) ?? mode.hotspots[0];

  const selectedLevelObj =
    CLASS_LEVELS.find((l) => l.id === levelPref) ?? CLASS_LEVELS[0];

  useEffect(() => {
    setActiveHotspotId(mode.hotspots[0].id);
    setSelectedVariant(0);
    if (rootRef.current) {
      rootRef.current.style.setProperty("--ry-accent", mode.accent);
      rootRef.current.style.setProperty("--ry-accent-soft", mode.accentSoft);
    }
    if (visualRef.current) {
      gsap.fromTo(
        visualRef.current,
        { scale: 0.96, opacity: 0.85 },
        { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" }
      );
    }
  }, [mode]);

  const handleSelectMode = (nextId: YogaModeId) => {
    setActiveId(nextId);
    window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    registerGsap();
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    // DESKTOP 5-CHAPTER PINNED CHOREOGRAPHY
    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
          onUpdate: (self) => {
            const p = self.progress;
            if (progressRef.current) progressRef.current.style.width = `${p * 100}%`;
            setChapterIndex(Math.min(4, Math.floor(p * 5)));
          },
        },
      });

      gsap.set(visualRef.current, { left: "73%", top: "50%", width: "36vw", height: "68vh", scale: 1, rotate: 0, borderRadius: 28, opacity: 1 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2Ref.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], { opacity: 0, y: 28, pointerEvents: "none" });
      gsap.set(washRef.current, { opacity: 0, scale: 0.88 });

      tl.to(ch1Ref.current, { opacity: 0, y: -32, pointerEvents: "none", duration: 0.14 }, 0.12)
        .to(visualRef.current, { left: "50%", top: "53%", width: "26vw", height: "54vh", borderRadius: 24, duration: 0.22, ease: "power2.inOut" }, 0.14)
        .to(ch2Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.16 }, 0.24)
        .to(ch2Ref.current, { opacity: 0, y: -28, pointerEvents: "none", duration: 0.13 }, 0.42)
        .to(visualRef.current, { left: "74%", top: "52%", width: "34vw", height: "66vh", scale: 1.07, rotate: -1.6, borderRadius: 30, duration: 0.22, ease: "power2.inOut" }, 0.44)
        .to(washRef.current, { opacity: 0.34, scale: 1.15, duration: 0.22 }, 0.44)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.16 }, 0.52)
        .to(ch3Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.12 }, 0.68)
        .to(washRef.current, { opacity: 0.12, scale: 1, duration: 0.18 }, 0.68)
        .to(visualRef.current, { left: "61%", top: "52%", width: "36vw", height: "64vh", scale: 1, rotate: 0, borderRadius: 26, duration: 0.2, ease: "power2.inOut" }, 0.7)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.15 }, 0.76)
        .to(ch4Ref.current, { opacity: 0, y: -24, pointerEvents: "none", duration: 0.11 }, 0.88)
        .to(visualRef.current, { left: "26%", top: "53%", width: "32vw", height: "62vh", borderRadius: 28, duration: 0.18, ease: "power2.inOut" }, 0.88)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.14 }, 0.92);
    });

    // MOBILE 5-CHAPTER PINNED CHOREOGRAPHY
    mm.add("(max-width: 1023px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
          onUpdate: (self) => {
            const p = self.progress;
            if (progressRef.current) progressRef.current.style.width = `${p * 100}%`;
            setChapterIndex(Math.min(4, Math.floor(p * 5)));
          },
        },
      });

      gsap.set(visualRef.current, { left: "50%", top: "74%", width: "86vw", height: "35svh", scale: 1, rotate: 0, borderRadius: 24, opacity: 1 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2Ref.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], { opacity: 0, y: 24, pointerEvents: "none" });
      gsap.set(washRef.current, { opacity: 0, scale: 0.9 });

      tl.to(ch1Ref.current, { opacity: 0, y: -24, pointerEvents: "none", duration: 0.13 }, 0.12)
        .to(visualRef.current, { left: "50%", top: "43%", width: "74vw", height: "27svh", borderRadius: 22, duration: 0.22, ease: "power2.inOut" }, 0.14)
        .to(ch2Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.16 }, 0.24)
        .to(ch2Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.12 }, 0.42)
        .to(visualRef.current, { left: "50%", top: "62%", width: "92vw", height: "44svh", scale: 1.06, rotate: -1.4, borderRadius: 28, opacity: 0.34, duration: 0.22, ease: "power2.inOut" }, 0.44)
        .to(washRef.current, { opacity: 0.4, scale: 1.12, duration: 0.22 }, 0.44)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.16 }, 0.52)
        .to(ch3Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.12 }, 0.68)
        .to(washRef.current, { opacity: 0.12, scale: 1, duration: 0.16 }, 0.68)
        .to(visualRef.current, { left: "50%", top: "44%", width: "86vw", height: "35svh", scale: 1, rotate: 0, borderRadius: 24, opacity: 1, duration: 0.2, ease: "power2.inOut" }, 0.7)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.15 }, 0.76)
        .to(ch4Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.11 }, 0.87)
        .to(visualRef.current, { left: "50%", top: "24%", width: "82vw", height: "20svh", borderRadius: 20, opacity: 0.9, duration: 0.18, ease: "power2.inOut" }, 0.88)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.14 }, 0.92);
    });

    return () => mm.revert();
  }, []);

  const scrollToChapter = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const total = track.offsetHeight - window.innerHeight;
    const targets = [0, 0.3, 0.58, 0.82, 0.99];
    window.scrollTo({ top: track.offsetTop + total * (targets[idx] ?? 0), behavior: "smooth" });
  };

  const switcherItems = YOGA_MODES.map((m) => ({
    id: m.id,
    name: m.name,
    subtitle: m.specsLeft[0].sub,
    badge: m.badge,
    image: m.image,
    accent: m.accent,
  }));

  const igInquiryUrl = `${YOGA_BUSINESS.instagramHref}?utm_source=website_demo&class=${encodeURIComponent(
    `${mode.name} - ${mode.variants[selectedVariant]?.label} (${selectedLevelObj.label})`
  )}`;

  return (
    <div ref={rootRef} className="relative min-h-screen bg-blush text-plum">
      {/* MODERN FLOATING GLASS NAVBAR */}
      <ModernNavbar
        brandName={YOGA_BUSINESS.shortName}
        locationBadge="CBD Jababeka · Ladies-Only"
        accent={mode.accent}
        modes={YOGA_MODES.map((m) => ({ id: m.id, label: m.shortLabel, accent: m.accent }))}
        activeModeId={activeId}
        onSelectMode={(id) => handleSelectMode(id as YogaModeId)}
        onOpenMobileSheet={() => setSheetOpen(true)}
        dark={dark}
        onToggleDark={toggleDark}
        lang={lang}
        onToggleLang={toggleLang}
        ctaLabel={lang === "id" ? "Daftar Kelas" : "Join Class"}
        onCtaClick={() => scrollToChapter(4)}
        progressRef={progressRef}
      />

      {/* UNIFIED 5-CHAPTER PINNED SCROLL STAGE */}
      <section id="top" ref={trackRef} className="relative h-[460vh] lg:h-[520vh]">
        <div className="ry-stage-bg sticky top-0 h-[100svh] w-full overflow-hidden">
          <div
            ref={washRef}
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(60% 65% at 50% 55%, ${mode.accent} 0%, transparent 72%)` }}
          />

          {/* GLIDING CENTERPIECE VISUAL */}
          <div
            ref={visualRef}
            className="pointer-events-auto absolute z-10 -translate-x-1/2 -translate-y-1/2 overflow-hidden shadow-[0_24px_60px_-20px_rgba(35,20,27,0.35)] ring-1 ring-black/10"
          >
            <img src={mode.image} alt={mode.imageAlt} className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />

            <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-petal/92 px-2.5 py-1 backdrop-blur-md sm:top-4 sm:left-4 sm:px-3">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: mode.accent }} />
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-plum sm:text-[10px]">
                {mode.code} · {mode.name}
              </span>
            </div>

            {chapterIndex === 3 &&
              mode.hotspots.map((hs) => {
                const isSelected = hs.id === activeHotspot.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    data-active={isSelected}
                    onClick={() => setActiveHotspotId(hs.id)}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    className="ry-hs z-20 cursor-pointer"
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: mode.accent }} />
                    <span>{hs.label}</span>
                  </button>
                );
              })}

            <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between text-white sm:right-4 sm:bottom-4 sm:left-4">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/80 sm:text-[10px]">
                  {YOGA_BUSINESS.instagramHandle} · Jababeka
                </div>
                <div className="text-xs font-bold sm:text-sm">{mode.badge}</div>
              </div>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[9px] backdrop-blur-md sm:text-[10px]">
                Ladies Only
              </span>
            </div>
          </div>

          {/* CHAPTER 1: HERO */}
          <div ref={ch1Ref} className="absolute inset-0 z-20 mx-auto flex max-w-[1440px] items-start px-5 pt-24 sm:px-10 lg:items-center lg:pt-16">
            <div className="max-w-xl">
              <p className="ry-eyebrow mb-2.5 sm:mb-4">{mode.heroEyebrow}</p>
              <h1 className="text-[clamp(30px,7.5vw,76px)] font-extrabold leading-[0.98] tracking-[-0.04em]">
                {mode.heroHeadline}
              </h1>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-mauve sm:mt-5 sm:text-base">
                {mode.heroLead}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8">
                <button
                  type="button"
                  onClick={() => scrollToChapter(4)}
                  className="ry-accent-bg inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] sm:px-6 sm:py-3 sm:text-sm cursor-pointer"
                >
                  <span>{lang === "id" ? "Cek Jadwal & Daftar" : "View Schedule & Join"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToChapter(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-current/20 bg-petal/90 px-4 py-2.5 text-xs font-semibold transition-colors hover:border-current/40 sm:px-5 sm:py-3 sm:text-sm cursor-pointer"
                >
                  <span>{lang === "id" ? "Detail kelas" : "Class details"}</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* CHAPTER 2: SPECS */}
          <div ref={ch2Ref} className="absolute inset-0 z-20 mx-auto flex max-w-[1440px] flex-col justify-between px-5 pt-24 pb-8 sm:px-10 lg:grid lg:grid-cols-12 lg:items-center lg:pt-16 lg:pb-0">
            <div className="text-center lg:hidden">
              <p className="ry-eyebrow">02 — {mode.chapter2Title}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-current/10 bg-petal/95 p-4 backdrop-blur-md lg:hidden">
              {[...mode.specsLeft, ...mode.specsRight].map((sp) => (
                <div key={sp.label}>
                  <div className="ry-spec-dt">{sp.label}</div>
                  <div className="ry-spec-dd">{sp.value}</div>
                  <p className="mt-0.5 text-[11px] leading-snug text-mauve">{sp.sub}</p>
                </div>
              ))}
            </div>

            <div className="hidden space-y-10 lg:col-span-4 lg:block lg:pr-6">
              <p className="ry-eyebrow">02 — {mode.chapter2Title}</p>
              {mode.specsLeft.map((sp) => (
                <div key={sp.label} className="border-t border-current/10 pt-5">
                  <div className="ry-spec-dt">{sp.label}</div>
                  <div className="ry-spec-dd">{sp.value}</div>
                  <p className="mt-1.5 text-sm text-mauve">{sp.sub}</p>
                </div>
              ))}
            </div>
            <div className="hidden lg:col-span-4 lg:block" />
            <div className="hidden space-y-10 lg:col-span-4 lg:block lg:pl-6 lg:text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mauve">
                RUMAH YOGA · STUDIO {mode.code}
              </p>
              {mode.specsRight.map((sp) => (
                <div key={sp.label} className="border-t border-current/10 pt-5">
                  <div className="ry-spec-dt">{sp.label}</div>
                  <div className="ry-spec-dd">{sp.value}</div>
                  <p className="mt-1.5 text-sm text-mauve">{sp.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CHAPTER 3: MINDFUL BENEFITS */}
          <div ref={ch3Ref} className="absolute inset-0 z-20 mx-auto flex max-w-[1440px] items-center px-5 pt-16 sm:px-10">
            <div className="max-w-xl rounded-3xl bg-petal/90 p-5 backdrop-blur-md lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
              <p className="ry-eyebrow mb-3">{mode.chapter3Eyebrow}</p>
              <h2 className="text-[clamp(26px,6vw,60px)] font-extrabold leading-[1.02] tracking-[-0.035em]">
                {mode.chapter3Headline}
              </h2>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-mauve sm:mt-5 sm:text-base">
                {mode.chapter3Body}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {mode.chapter3Pills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-current/15 bg-petal/95 px-3 py-1 text-[11px] font-semibold sm:px-3.5 sm:py-1.5 sm:text-xs"
                  >
                    <Sparkles className="h-3 w-3 ry-accent-text" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CHAPTER 4: BODY FOCUS HOTSPOTS */}
          <div ref={ch4Ref} className="absolute inset-0 z-20 mx-auto flex max-w-[1440px] flex-col justify-between px-5 pt-24 pb-8 sm:px-10 lg:flex-row lg:items-center lg:pt-16 lg:pb-0">
            <div className="max-w-md">
              <p className="ry-eyebrow mb-2">{mode.chapter4Eyebrow}</p>
              <h2 className="text-[clamp(22px,5vw,44px)] font-extrabold leading-[1.04] tracking-[-0.03em]">
                {mode.chapter4Headline}
              </h2>
              <p className="mt-2 hidden text-sm leading-relaxed text-mauve lg:block">
                {mode.chapter4Sub}
              </p>
            </div>

            <div className="max-w-md lg:hidden">
              <div className="rounded-2xl border border-current/15 bg-petal/95 p-4 pr-14 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ry-accent-text">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{activeHotspot.label}</span>
                </div>
                <div className="mt-1 text-base font-bold">{activeHotspot.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-mauve">{activeHotspot.detail}</p>
              </div>
            </div>

            <div className="mt-6 hidden max-w-md rounded-2xl border border-current/15 bg-petal/95 p-5 shadow-sm lg:block">
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ry-accent-text">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{activeHotspot.label}</span>
              </div>
              <div className="mt-1.5 text-lg font-bold">{activeHotspot.title}</div>
              <p className="mt-1.5 text-sm leading-relaxed text-mauve">{activeHotspot.detail}</p>
            </div>
          </div>

          {/* CHAPTER 5: CLASS LEVEL & REGISTRATION */}
          <div ref={ch5Ref} className="absolute inset-0 z-20 mx-auto flex max-w-[1440px] items-end justify-center px-5 pb-6 sm:px-10 lg:items-center lg:justify-end lg:pt-16 lg:pb-0">
            <div className="w-full max-w-lg rounded-3xl border border-current/15 bg-petal/95 p-5 shadow-xl backdrop-blur-md sm:p-8">
              <p className="ry-eyebrow mb-1.5">05 — {lang === "id" ? "PENDAFTARAN KELAS" : "CLASS REGISTRATION"}</p>
              <h2 className="text-xl font-extrabold tracking-[-0.03em] sm:text-3xl">{mode.bookingTitle}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-mauve sm:text-sm">{mode.bookingNote}</p>

              {/* Class Level & Time Selector */}
              <div className="mt-3.5">
                <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-mauve">
                  <Heart className="h-3.5 w-3.5 ry-accent-text" />
                  <span>{lang === "id" ? "Preferensi Level & Waktu" : "Level & Time Preference"}</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {CLASS_LEVELS.map((lv) => {
                    const active = lv.id === levelPref;
                    return (
                      <button
                        key={lv.id}
                        type="button"
                        onClick={() => setLevelPref(lv.id)}
                        className={`rounded-xl border px-2.5 py-2 text-left transition-all cursor-pointer ${
                          active
                            ? "border-plum bg-plum text-petal"
                            : "border-current/15 bg-blush hover:border-current/35"
                        }`}
                      >
                        <div className="text-[11px] font-bold leading-tight">{lv.label}</div>
                        <div className={`mt-0.5 truncate text-[10px] ${active ? "text-white/75" : "text-mauve"}`}>
                          {lv.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Class Variant Selector */}
              <div className="mt-3 space-y-1.5">
                {mode.variants.map((v, idx) => {
                  const chosen = idx === selectedVariant;
                  return (
                    <button
                      key={v.label}
                      type="button"
                      onClick={() => setSelectedVariant(idx)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                        chosen ? "border-plum bg-plum text-petal" : "border-current/15 bg-blush hover:border-current/35"
                      }`}
                    >
                      <span className="text-xs font-bold sm:text-sm">{v.label}</span>
                      <span className={`font-mono text-[10px] sm:text-xs ${chosen ? "text-white/80" : "text-mauve"}`}>
                        {v.duration}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={igInquiryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ry-accent-bg inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-white transition-transform hover:scale-[1.01] sm:text-sm"
                >
                  <Instagram className="h-4 w-4" />
                  <span>{lang === "id" ? "Daftar via Instagram" : "Register via Instagram"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#lokasi"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-current/20 bg-petal px-4 py-3 text-xs font-semibold hover:border-current/45 sm:text-sm"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT CHAPTER DOTS */}
          <div className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 flex-col gap-2.5 sm:right-5 sm:flex">
            {["01", "02", "03", "04", "05"].map((num, idx) => (
              <button
                key={num}
                type="button"
                onClick={() => scrollToChapter(idx)}
                aria-label={`Bab ${num}`}
                className="group flex items-center gap-2 cursor-pointer"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${
                    chapterIndex === idx ? "w-5 ry-accent-bg" : "w-2 bg-current/25 group-hover:bg-current/50"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* RICH SECTIONS: TRUST, FULL CLASS MENU, 3-STEP FLOW, ILLUSTRATED FAQ */}
      <RichSections
        accent={mode.accent}
        businessName={YOGA_BUSINESS.name}
        ratingLabel="Ladies-Only Yoga & Wellness Community · CBD Jababeka, Cikarang Utara"
        trustHighlights={[
          { value: "100%", label: "Studio Khusus Wanita · Nyaman & Hijab-Friendly" },
          { value: "4 Kelas", label: "Hatha Beginner, Vinyasa Flow, Prenatal & Core Posture" },
          { value: "60 Mnt", label: "Sesi terpandu lengkap hingga relaksasi Savasana" },
        ]}
        menuCategories={["Hatha & Pemula", "Vinyasa Flow", "Gentle & Prenatal", "Core & Posture"]}
        menuItems={YOGA_MENU}
        steps={YOGA_STEPS}
        faqs={YOGA_FAQS}
        onQuickBook={(itemName) => {
          const lower = itemName.toLowerCase();
          if (lower.includes("vinyasa") || lower.includes("flow")) setActiveId("vinyasa");
          else if (lower.includes("prenatal") || lower.includes("restorative")) setActiveId("prenatal");
          else if (lower.includes("core") || lower.includes("private")) setActiveId("core");
          else setActiveId("hatha");
          scrollToChapter(4);
        }}
      />

      {/* EMBEDDED GOOGLE MAPS */}
      <section id="lokasi" className="border-t border-current/10 bg-petal py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="ry-eyebrow mb-3">STUDIO &amp; LOKASI</p>
              <h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                {YOGA_BUSINESS.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mauve">
                {YOGA_BUSINESS.address}
              </p>

              <div className="mt-6 space-y-3 border-t border-current/10 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 ry-accent-text" />
                  <span>{YOGA_BUSINESS.locationShort}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 ry-accent-text" />
                  <span>{YOGA_BUSINESS.hours}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 ry-accent-text" />
                  <a
                    href={YOGA_BUSINESS.instagramHref}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline underline-offset-4"
                  >
                    {YOGA_BUSINESS.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={YOGA_BUSINESS.mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="ry-accent-bg inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-white sm:text-sm"
                >
                  <span>Buka di Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={YOGA_BUSINESS.instagramHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-current/20 px-5 py-3 text-xs font-semibold sm:text-sm"
                >
                  <span>DM {YOGA_BUSINESS.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-current/10 shadow-lg">
                <iframe
                  title="Lokasi Rumah Yoga Jababeka Cikarang"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(YOGA_BUSINESS.mapsQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="h-[360px] w-full border-0 sm:h-[430px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODERN EDITORIAL FOOTER */}
      <ModernFooter
        brandWordmark={YOGA_BUSINESS.shortName}
        fullName={YOGA_BUSINESS.name}
        tagline="Studio yoga khusus wanita di CBD Jababeka — Hatha Beginner, Vinyasa Flow, Prenatal & Core Posture."
        address={YOGA_BUSINESS.address}
        hours={YOGA_BUSINESS.hours}
        ratingBadge="Ladies-Only Yoga Studio · CBD Jababeka"
        accent={mode.accent}
        modes={YOGA_MODES.map((m) => ({ id: m.id, name: m.name, badge: m.badge }))}
        onSelectMode={(id) => handleSelectMode(id as YogaModeId)}
        primaryCtaLabel={lang === "id" ? "Cek Jadwal di Instagram" : "Check Schedule on Instagram"}
        primaryCtaHref={YOGA_BUSINESS.instagramHref}
        mapsHref={YOGA_BUSINESS.mapsLink}
        contactLabel={`Instagram ${YOGA_BUSINESS.instagramHandle}`}
        lang={lang}
      />

      {/* BOTTOM-SHEET MODE SWITCHER */}
      <ModeBottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={lang === "id" ? "PILIH KELAS YOGA" : "CHOOSE YOGA CLASS"}
        items={switcherItems}
        activeId={activeId}
        onSelect={(id) => handleSelectMode(id as YogaModeId)}
      />

      {/* MODERN AI MASCOT CHATBOT */}
      <DummyChatbot
        lang={lang}
        config={{
          studioName: YOGA_BUSINESS.name,
          location: YOGA_BUSINESS.locationShort,
          hours: YOGA_BUSINESS.hours,
          whatsappDisplay: YOGA_BUSINESS.instagramHandle,
          whatsappHref: YOGA_BUSINESS.instagramHref,
          accent: mode.accent,
          quickPrompts: [
            { id: "Apakah cocok untuk pemula?", en: "Is it beginner friendly?" },
            { id: "Apakah khusus wanita?", en: "Is it ladies-only?" },
            { id: "Lokasi & jadwal kelas", en: "Location & schedule" },
          ],
          replyBuilder: (input, currentLang) => {
            const q = input.toLowerCase();
            if (q.includes("pemula") || q.includes("kaku") || q.includes("beginner")) {
              return currentLang === "id"
                ? "Sangat cocok! Kelas Hatha & Beginner dirancang khusus untuk yang baru pertama kali mencoba yoga, lengkap dengan panduan bertahap dan alat bantu props."
                : "Absolutely! Our Hatha & Beginner class is designed specifically for first-timers with step-by-step guidance and supportive props.";
            }
            if (q.includes("wanita") || q.includes("hijab") || q.includes("ladies")) {
              return currentLang === "id"
                ? "Betul, Rumah Yoga Jababeka adalah studio 100% khusus wanita yang aman, privat, dan nyaman bagi peserta berhijab."
                : "Yes, Rumah Yoga Jababeka is a 100% ladies-only studio — private, welcoming, and hijab-friendly.";
            }
            if (q.includes("lokasi") || q.includes("jadwal") || q.includes("location") || q.includes("schedule")) {
              return currentLang === "id"
                ? `Studio berada di ${YOGA_BUSINESS.locationShort}. Jadwal mingguan dan pendaftaran kelas terbaru tersedia di Instagram ${YOGA_BUSINESS.instagramHandle}.`
                : `We are located at ${YOGA_BUSINESS.locationShort}. Weekly schedules and class booking are updated on Instagram ${YOGA_BUSINESS.instagramHandle}.`;
            }
            return currentLang === "id"
              ? "Kami menyediakan kelas Hatha Beginner, Vinyasa Flow, Gentle & Prenatal Yoga, serta Core & Posture khusus wanita di CBD Jababeka. Mau coba kelas yang mana?"
              : "We offer Hatha Beginner, Vinyasa Flow, Gentle & Prenatal Yoga, and Core & Posture for women in CBD Jababeka. Which class would you like to try?";
          },
        }}
      />
    </div>
  );
}
