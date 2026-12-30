/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { 
  Check, 
  Music, 
  FileText, 
  Zap, 
  Layers, 
  Clock, 
  ShieldCheck, 
  CreditCard, 
  Lock, 
  ThumbsUp,
  Hash,
  ArrowRight,
  Flame,
  Sliders,
  Target
} from "lucide-react";

import VideoPlayerMock from "./components/VideoPlayerMock";
import FaqSection from "./components/FaqSection";
import SocialProofToast from "./components/SocialProofToast";
import CheckoutModal from "./components/CheckoutModal";
import TestimonialsSection from "./components/TestimonialsSection";
import { BenefitCard } from "./types";

const benefitsData: BenefitCard[] = [
  {
    id: "frases",
    title: "PRO MUSICAL LICKS",
    description: "Carefully curated bass licks and fills engineered to add flavor, color, and melodic sophistication to your basslines.",
    label: "Direct & Practical",
    iconName: "music"
  },
  {
    id: "impacto",
    title: "HIGH-IMPACT CHOPS",
    description: "Expressive, head-turning fills designed for standout moments that elevate your playing and surprise the crowd.",
    label: "Phrasing & Timing",
    iconName: "flame"
  },
  {
    id: "ritmicas",
    title: "🥁 GROOVE & POCKET RUNS",
    description: "Rhythmically locked patterns focused on timing, ghost notes, and pocket feel to glue your tone directly to the kick drum.",
    label: "Rhythmic Precision",
    iconName: "target"
  },
  {
    id: "versoes",
    title: "3 PRACTICE TEMPOS & TRACKS",
    description: "Every single lick comes with:\n\n• Full Backing Track to hear the lick in a real musical mix.\n• Metronome Track to lock in the exact entrance and tempo.\n• Slow Motion Breakdown to master every note effortlessly.",
    label: "Accelerated Mastery",
    iconName: "sliders"
  },
  {
    id: "tablaturas",
    title: "FULL BASS TABLATURES (PDF)",
    description: "Note-for-note bass tabs for every lick, making it easier to learn the notes, fingerings, and fretboard positions.",
    label: "Accurate Tabs Included",
    iconName: "fileText"
  },
  {
    id: "acesso",
    title: "INSTANT DIGITAL ACCESS",
    description: "As soon as your order is confirmed, you get immediate access to the full library delivered straight to your inbox.",
    label: "Lifetime Access",
    iconName: "clock"
  },
  {
    id: "membros",
    title: "EXCLUSIVE MEMBER PORTAL",
    description: "Stream video breakdown lessons, download tabs, and access audio backing tracks organized in a clean, modern, high-speed portal.",
    label: "Private Member Portal",
    iconName: "lock"
  }
];

function YearEndRibbon({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full bg-[#1a0507] border-y border-yellow-400/40 py-2.5 overflow-hidden select-none shadow-lg shadow-black/50 ${className}`}>
      <div className="animate-promo-marquee">
        {[0, 1].map((loopIdx) => (
          <div key={loopIdx} className="flex items-center shrink-0">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={`${loopIdx}-${i}`}
                className="inline-flex items-center gap-3 px-4 font-display font-black text-xs sm:text-sm uppercase tracking-[0.18em] whitespace-nowrap"
              >
                <span className="text-red-400">LAST DAY</span>
                <span className="text-yellow-400">•</span>
                <span className="text-yellow-400">50% OFF</span>
                <span className="text-red-400">•</span>
                <span className="text-white">YEAR-END SPECIAL</span>
                <span className="text-yellow-400">•</span>
                <span className="text-amber-200">START 2027 PLAYING AT A WHOLE NEW LEVEL</span>
                <span className="text-yellow-400 ml-2">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const buildHotmartUrl = () => {
    const baseHotmart = "https://pay.hotmart.com/T107153142I";
    try {
      const currentParams = window.location.search;
      if (currentParams && currentParams.length > 1) {
        const cleanParams = currentParams.startsWith("?")
          ? currentParams.substring(1)
          : currentParams;
        return `${baseHotmart}?${cleanParams}`;
      }
    } catch {
      // fallback silencioso
    }
    return baseHotmart;
  };

  // Helper to render lucide icons dynamically
  const renderIcon = (name: string) => {
    const props = { className: "w-6 h-6 text-brand-orange" };
    switch (name) {
      case "music": return <Music {...props} />;
      case "flame": return <Flame {...props} />;
      case "sliders": return <Sliders {...props} />;
      case "hash": return <Hash {...props} />;
      case "fileText": return <FileText {...props} />;
      case "zap": return <Zap {...props} />;
      case "layers": return <Layers {...props} />;
      case "clock": return <Clock {...props} />;
      case "target": return <Target {...props} />;
      case "lock": return <Lock {...props} />;
      default: return <Music {...props} />;
    }
  };

  const handleOpenCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const handleScrollToOffer = () => {
    const ctaSection = document.getElementById("cta-section");
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-slate-100 font-sans selection:bg-brand-orange selection:text-white relative overflow-hidden">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] ambient-glow-orange pointer-events-none opacity-40" />
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] ambient-glow-amber pointer-events-none opacity-30" />
      <div className="absolute bottom-[20%] left-[-15%] w-[600px] h-[600px] ambient-glow-orange pointer-events-none opacity-30" />

      {/* Header Announcement Badge */}
      <div className="w-full bg-gradient-to-r from-[#3a0709] via-[#6b0f13] to-[#3a0709] border-b border-yellow-400/45 py-2.5 px-3 sm:px-4 text-center relative z-50">
        <p className="text-[11px] sm:text-xs md:text-sm font-display font-extrabold tracking-[0.06em] sm:tracking-[0.14em] uppercase text-white flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 leading-snug">
          <span aria-hidden="true">⏳</span>
          <span>LAST DAY OF OUR YEAR-END SPECIAL OFFER!</span>
        </p>
      </div>

      {/* Year-End Scrolling Ribbon below top bar */}
      <YearEndRibbon className="relative z-40 border-t-0" />

      <main className="w-full space-y-24 py-12 md:py-20">
        
        {/* ================= HERO SECTION ================= */}
        <section id="hero-section" className="text-center space-y-8 max-w-6xl mx-auto px-6">
          {/* Main Headings */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h2 className="text-lg md:text-xl font-mono uppercase tracking-[0.25em] text-slate-400 font-medium">
              Every great bassist has one secret weapon:
            </h2>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-extrabold italic tracking-tight text-white uppercase leading-none">
              A massive repertoire of <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber drop-shadow-[0_2px_15px_rgba(249,115,22,0.3)] px-2">PRO LICKS</span> ready to go.
            </h1>
          </div>

          {/* Cover Artwork directly below headline with subtle golden year-end lights around the frame */}
          <div className="w-full max-w-sm md:max-w-md mx-auto aspect-square relative group">
            {/* Soft golden ambient glows on edges */}
            <div className="pointer-events-none absolute -top-5 -left-5 w-24 h-24 rounded-full bg-yellow-400/20 blur-2xl" />
            <div className="pointer-events-none absolute -top-4 -right-6 w-24 h-24 rounded-full bg-amber-400/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-5 -left-4 w-24 h-24 rounded-full bg-amber-500/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-4 -right-5 w-28 h-28 rounded-full bg-yellow-300/20 blur-2xl" />

            {/* Subtle twinkling golden light dots around the artwork */}
            <span aria-hidden="true" className="pointer-events-none absolute -top-3 left-6 w-1.5 h-1.5 rounded-full bg-yellow-300 shadow-[0_0_10px_rgba(253,224,71,0.95)] animate-gold-twinkle" />
            <span aria-hidden="true" className="pointer-events-none absolute -top-2 right-12 w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.9)] animate-gold-twinkle [animation-delay:0.8s]" />
            <span aria-hidden="true" className="pointer-events-none absolute top-10 -left-3.5 w-2 h-2 rounded-full bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.9)] animate-gold-twinkle [animation-delay:1.5s]" />
            <span aria-hidden="true" className="pointer-events-none absolute top-1/3 -right-3 w-1.5 h-1.5 rounded-full bg-yellow-200 shadow-[0_0_10px_rgba(254,240,138,0.95)] animate-gold-twinkle [animation-delay:0.4s]" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-14 -left-3 w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.9)] animate-gold-twinkle [animation-delay:2.1s]" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-10 -right-3.5 w-2 h-2 rounded-full bg-yellow-300 shadow-[0_0_12px_rgba(253,224,71,0.9)] animate-gold-twinkle [animation-delay:1.1s]" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-3 left-14 w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_12px_rgba(253,230,138,0.9)] animate-gold-twinkle [animation-delay:1.8s]" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-2.5 right-10 w-1.5 h-1.5 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.95)] animate-gold-twinkle [animation-delay:2.6s]" />

            {/* Subtle golden corner sparkles */}
            <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute -top-3.5 -right-3.5 w-6 h-6 text-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.9)] animate-gold-twinkle [animation-delay:0.6s] z-20" fill="currentColor">
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute -bottom-3 -left-3 w-5 h-5 text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.9)] animate-gold-twinkle [animation-delay:1.7s] z-20" fill="currentColor">
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>

            {/* Glowing border frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400/50 via-brand-orange/35 to-amber-300/50 rounded-2xl blur-md opacity-45 group-hover:opacity-65 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400/60 via-amber-200/30 to-brand-orange/50 rounded-2xl p-[1.5px]">
              <div className="h-full w-full bg-brand-dark rounded-2xl overflow-hidden relative">
                <img
                  src="/hero-artwork.webp"
                  alt="The Bass Lick Library"
                  width={600}
                  height={600}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Headline description paragraph */}
          <div className="space-y-6">
            <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto font-sans leading-relaxed px-4">
              An exclusive library of <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber font-extrabold">HIGH-IMPACT</span> bass licks, fills, and runs designed for you to practice, adapt, and craft basslines that command attention.
            </p>
            
            <div className="flex flex-col items-center gap-3">
              <button 
                onClick={handleScrollToOffer}
                className="px-6 sm:px-8 py-4 rounded-xl bg-gradient-to-r from-brand-orange to-brand-amber font-extrabold text-white text-xs sm:text-sm tracking-wide uppercase hover:opacity-90 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/25 group"
              >
                <span>GET MY BASS LICK LIBRARY</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 shrink-0" />
              </button>
              <p className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-[#4f0b0e]/90 border border-yellow-400/50 text-yellow-300 font-mono text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-center max-w-full shadow-md shadow-black/40">
                <span aria-hidden="true">⏳</span>
                <span>LAST DAY TO CLAIM YOUR 50% DISCOUNT!</span>
              </p>
            </div>
          </div>
        </section>

        {/* ================= DEMO VIDEO SECTION ================= */}
        <section id="video-section" className="text-center space-y-10 py-10 max-w-6xl mx-auto px-6">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-5xl font-display font-extrabold italic tracking-tight text-white uppercase">
              Battle-tested licks ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber px-2">practice and apply</span>
            </h2>
          </div>

          {/* Styled Demo Image */}
          <div className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/[0.08] bg-brand-card shadow-2xl shadow-brand-orange/5 group">
            {/* Glowing border effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange to-brand-amber rounded-2xl blur opacity-10 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
            <img
              src="/sample-licks-fills.webp"
              alt="Sample Licks & Fills"
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-cover rounded-2xl relative z-10 transition-transform duration-500 hover:scale-[1.01]"
            />
          </div>
        </section>

        {/* ================= GRID / BENEFITS SECTION ================= */}
        <section className="space-y-14 py-10 relative max-w-6xl mx-auto px-6">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] ambient-glow-orange pointer-events-none opacity-20" />
          
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-orange">
              HD Video Lessons + Backing Tracks + Full Bass Tabs
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold italic tracking-tight text-white uppercase">
              Everything Included <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber px-2">Inside</span>
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {benefitsData.map((item) => (
              <div
                key={item.id}
                className="group relative p-6 md:p-8 rounded-2xl bg-brand-card/40 border border-white/[0.05] hover:border-brand-orange/30 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-6 hover:shadow-xl hover:shadow-brand-orange/5"
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-orange/0 via-brand-orange/30 to-brand-orange/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="space-y-4">
                  {/* Icon Container */}
                  <div className="w-12 h-12 rounded-xl bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shadow-inner">
                    {renderIcon(item.iconName)}
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-lg font-bold text-white uppercase font-display tracking-tight group-hover:text-brand-orange transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-400 leading-relaxed whitespace-pre-line">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Badge Bottom label */}
                <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between">
                  <span className="text-xs font-mono text-brand-amber font-semibold tracking-wide uppercase flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-brand-orange" />
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= TESTIMONIALS SECTION ================= */}
        <div className="!mt-8 md:!mt-12 w-full">
          <TestimonialsSection />
        </div>

        {/* ================= WHY STUDY PHRASES SECTION ================= */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="py-16 md:py-24 relative z-10 border-t border-b border-white/[0.04] overflow-hidden w-full bg-gradient-to-b from-brand-dark via-brand-orange/[0.04] to-brand-dark"
        >
          {/* Subtle background ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] ambient-glow-orange pointer-events-none opacity-10 blur-3xl" />
          
          <div className="max-w-3xl mx-auto px-6 space-y-8 relative z-10">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-orange flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping" />
                WHY STUDY PRO LICKS & FILLS?
              </span>
              
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-white uppercase italic tracking-tight leading-none">
                THE FASTEST SHORTCUT TO A <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-amber drop-shadow-[0_2px_10px_rgba(249,115,22,0.2)] px-2">PRO BASS SOUND</span>
              </h3>

              <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed pt-2">
                <p>
                  Great bassists don't create every single idea from scratch on stage or in the studio.
                </p>
                <p>
                  They build a deep mental library of licks, adapt proven phrases on the fly, and weave them naturally into their own musical style.
                </p>
                <p>
                  The larger your repertoire of fills and licks, the more effortlessly you'll build captivating basslines, improvise with rock-solid confidence, and sound seasoned.
                </p>
                <p className="text-white font-semibold border-l-2 border-brand-orange pl-3 py-0.5">
                  The Bass Lick Library was created specifically to accelerate this exact process—giving you practical, battle-tested ideas you can study, adapt, and apply today.
                </p>
              </div>
            </div>

            {/* Três pequenos benefícios com ícones */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-brand-orange/15 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0 shadow-inner">
                  <Music className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base uppercase font-display tracking-wide">
                    Expand Your Musical Vocabulary
                  </h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                    Discover melodic pathways and rhythmic hooks that turn simple root-note grooves into pro-level basslines.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-brand-orange/15 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0 shadow-inner">
                  <Zap className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base uppercase font-display tracking-wide">
                    Never Run Out of Ideas Again
                  </h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                    Say goodbye to "bassist's block" and repetitive patterns when creating bass parts or taking a solo.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-brand-orange/15 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center shrink-0 shadow-inner">
                  <Target className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base uppercase font-display tracking-wide">
                    Study Ready Licks & Adapt Them
                  </h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-0.5">
                    Absorb authentic musical phrasing quickly and integrate it directly into your own signature sound.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ================= CTA BUY SECTION ================= */}
        <section id="cta-section" className="py-12 relative z-10 w-full">
          {/* Full-bleed Scrolling Year-End Ribbon above card */}
          <YearEndRibbon className="py-3 mb-10" />

          <div className="max-w-xl mx-auto px-6 text-center relative">
            {/* Subtle golden & warm year-end ambient glow behind card */}
            <div className="pointer-events-none absolute -inset-4 bg-gradient-to-r from-[#5a0d11]/30 via-yellow-400/15 to-[#5a0d11]/30 rounded-3xl blur-2xl -z-10" />

            {/* Subtle twinkling golden lights around the offer card */}
            <span aria-hidden="true" className="pointer-events-none hidden sm:block absolute -top-3 left-10 w-2 h-2 rounded-full bg-yellow-300 shadow-[0_0_12px_rgba(253,224,71,0.95)] animate-gold-twinkle z-20" />
            <span aria-hidden="true" className="pointer-events-none hidden sm:block absolute top-16 left-2 w-1.5 h-1.5 rounded-full bg-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.9)] animate-gold-twinkle [animation-delay:1.2s] z-20" />
            <span aria-hidden="true" className="pointer-events-none hidden sm:block absolute -top-2 right-12 w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.95)] animate-gold-twinkle [animation-delay:0.7s] z-20" />
            <span aria-hidden="true" className="pointer-events-none hidden sm:block absolute bottom-20 right-2 w-1.5 h-1.5 rounded-full bg-yellow-300 shadow-[0_0_10px_rgba(253,224,71,0.9)] animate-gold-twinkle [animation-delay:1.9s] z-20" />
            <span aria-hidden="true" className="pointer-events-none hidden sm:block absolute -bottom-2.5 left-16 w-2 h-2 rounded-full bg-yellow-200 shadow-[0_0_10px_rgba(254,240,138,0.9)] animate-gold-twinkle [animation-delay:0.4s] z-20" />
            <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute -top-3.5 right-3 sm:right-2 w-6 h-6 text-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.9)] animate-gold-twinkle [animation-delay:0.9s] z-20" fill="currentColor">
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute -bottom-3 left-3 sm:left-2 w-5 h-5 text-amber-300 drop-shadow-[0_0_8px_rgba(252,211,77,0.9)] animate-gold-twinkle [animation-delay:1.6s] z-20" fill="currentColor">
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>

            {/* Year-End Gold-Bordered Offer Card */}
            <div className="relative rounded-2xl bg-gradient-to-b from-[#160a12]/95 via-[#0d1020]/95 to-[#0b0d18]/95 border border-yellow-400/45 shadow-[0_0_50px_rgba(234,179,8,0.12)] overflow-hidden">
              <div className="h-1 w-full bg-gradient-to-r from-[#5a0d11] via-yellow-400 to-[#5a0d11]" />
              <div className="p-6 sm:p-8 md:p-12 space-y-7">
                <div className="flex flex-col items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-1.5 rounded-full bg-gradient-to-r from-[#4b090c] via-[#6e0f14] to-[#4b090c] border border-yellow-400/60 text-white font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] shadow-md shadow-black/50 whitespace-nowrap">
                    <span aria-hidden="true">⏳</span>
                    <span>YEAR-END SPECIAL</span>
                  </span>

                  <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed max-w-md mx-auto">
                    Start 2027 with an arsenal of new bass licks at your fingertips, more creativity, and more freedom to take your bass lines to the next level.
                  </p>

                  <p className="font-display font-black uppercase tracking-[0.12em] text-sm sm:text-base text-red-400 drop-shadow-[0_0_10px_rgba(248,113,113,0.3)]">
                    LAST DAY OF THE SPECIAL OFFER!
                  </p>

                  <span className="inline-flex items-center px-4 py-1 rounded-full bg-[#5a0c10] border border-yellow-400/50 text-yellow-300 font-mono text-xs font-black uppercase tracking-[0.18em] shadow-inner">
                    50% OFF
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="pt-1 space-y-3">
                    <p className="text-slate-400 text-sm font-medium flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                      <span>Regular Price:</span>
                      <span className="line-through text-red-400 font-bold text-base">$40.00</span>
                    </p>
                    <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-yellow-300 font-bold">
                      Now Only:
                    </p>
                    <div className="flex items-baseline justify-center gap-2 pt-1">
                      <span className="text-3xl md:text-4xl font-extrabold text-yellow-400">$</span>
                      <span className="text-6xl sm:text-7xl md:text-8xl font-black font-display text-transparent bg-clip-text bg-gradient-to-b from-white via-amber-50 to-amber-200 leading-none drop-shadow-[0_2px_18px_rgba(250,204,21,0.22)]">
                        20.00
                      </span>
                      <span className="text-lg md:text-xl font-bold font-mono text-yellow-400 tracking-wider ml-2 sm:ml-2.5">
                        USD
                      </span>
                    </div>
                    <p className="text-2xs font-mono text-brand-amber uppercase tracking-widest pt-2">
                      ONE-TIME PAYMENT IN USD. LIFETIME ACCESS. NO SUBSCRIPTIONS.
                    </p>
                  </div>

                  <div className="pt-6 pb-4 border-t border-yellow-400/15 text-left max-w-xs md:max-w-sm mx-auto space-y-2.5">
                    {[
                      "The Bass Lick Library",
                      "Instant Private Member Portal Access",
                      "Pro Musical Licks & Fills",
                      "High-Impact Lead Chops & Runs",
                      "Complete Note-for-Note Bass Tabs (PDF)",
                      "Rhythmic Grooves & Pocket Exercises",
                      "Full High-Quality Backing Tracks",
                      "Metronome Practice Speed Tracks",
                      "Slow Motion Breakdown Video Lessons",
                      "Complete High-Definition Video Lessons",
                      "Direct Member Support"
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-slate-300 text-sm">
                        <span className="text-brand-orange font-bold text-base select-none leading-none shrink-0">✔</span>
                        <span className="font-medium text-slate-200 leading-tight">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Big Action Button */}
                <div className="space-y-4">
                  <a
                    id="btn-checkout-hotmart"
                    href="https://pay.hotmart.com/T107153142I"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.currentTarget.href = buildHotmartUrl();
                    }}
                    className="btn-checkout go-to-checkout utmify-btn w-full py-5 px-4 rounded-2xl bg-gradient-to-r from-brand-orange to-brand-amber font-extrabold text-white text-sm sm:text-base tracking-wider uppercase hover:opacity-95 transition-all cursor-pointer shadow-xl shadow-brand-orange/25 flex justify-center items-center gap-2 group relative overflow-hidden"
                  >
                    {/* Simple shine effect */}
                    <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-shine" />
                    
                    <span>GET MY BASS LICK LIBRARY NOW</span>
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1 shrink-0" />
                  </a>

                  <div className="flex items-center justify-center">
                    <p className="w-full py-2.5 px-3 sm:px-4 rounded-xl bg-[#4f0b0e]/85 border border-yellow-400/45 text-yellow-300 font-mono text-[11px] sm:text-sm font-extrabold uppercase tracking-wider shadow-inner">
                      ⏳ CLAIM YOUR DISCOUNT BEFORE THE SPECIAL OFFER ENDS!
                    </p>
                  </div>

              {/* Secure checkout seals */}
              <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-[10px] font-mono text-slate-400 pt-2 border-t border-white/[0.04]">
                <span className="flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-brand-orange" />
                  100% Secure Checkout
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-brand-orange" />
                  Instant Access
                </span>
                <span className="flex items-center gap-1">
                  <ThumbsUp className="w-3.5 h-3.5 text-brand-orange" />
                  Satisfaction Guarantee
                </span>
              </div>
            </div>
            </div>
          </div>
          </div>
        </section>

        {/* ================= FAQ SECTION ================= */}
        <FaqSection />

      </main>

      {/* ================= FOOTER ================= */}
      <footer className="w-full border-t border-white/[0.05] bg-black/40 py-10 px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-1.5 text-slate-400 text-sm">
          <p className="font-bold text-white font-display tracking-wider uppercase">THE BASS LICK LIBRARY</p>
          <p className="text-xs text-slate-500">All rights reserved © 2026. Made for bass players, by bass players.</p>
        </div>
      </footer>

      {/* ================= POPUP / PORTAL WIDGETS ================= */}
      <SocialProofToast />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        price={20.0}
      />
    </div>
  );
}
