"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BookOpen,
  Search,
  Volume2,
  Bookmark,
  Award,
  ArrowRight,
  CheckCircle2,
  Mail,
  Star,
  Users,
  Clock,
  Globe,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  Play,
  Pause,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TOPIC_PILLS = [
  "Tajweed",
  "Quran Reading",
  "Tafseer",
  "Quran Recitation",
  "Noorani Qaida",
  "Arabic Basics",
  "Hifz (Memorization)",
];

const FEATURES = [
  {
    icon: BookOpen,
    title: "Uthmani Script & Beautiful Themes",
    description:
      "Crisp Amiri Arabic typography with adjustable font sizes. Light, Sepia, and Dark reading modes for comfortable study sessions.",
  },
  {
    icon: Volume2,
    title: "Audio Recitation & Hifz Loop",
    description:
      "Listen verse-by-verse from 8 world-renowned Qaris. Adjust speed, loop any Ayah, and click words to play from that position.",
  },
  {
    icon: Search,
    title: "Arabic-Aware Smart Search",
    description:
      "Search all 6,236 Ayahs in Arabic (diacritics normalized automatically), Tagalog, Indonesian, and English simultaneously.",
  },
  {
    icon: Bookmark,
    title: "Notes, Bookmarks & Progress",
    description:
      "Save favorite verses, write personal reflection notes, track your last-read position, and monitor Hifz memorization progress.",
  },
];

const STATS = [
  { value: "114", label: "Surahs", suffix: "" },
  { value: "6,236", label: "Ayahs", suffix: "" },
  { value: "16", label: "Reciters", suffix: "" },
  { value: "4", label: "Languages", suffix: "" },
];

const STEPS = [
  {
    step: "01",
    title: "Open the Reader",
    description: "Launch Al-Bayan and browse all 114 Surahs in the sidebar. Pick any Surah to begin reading.",
  },
  {
    step: "02",
    title: "Pick Your Language & Qari",
    description:
      "Choose from English, Tagalog, or Indonesian translations. Select your preferred reciter from 8 renowned Qaris.",
  },
  {
    step: "03",
    title: "Read, Listen & Memorize",
    description:
      "Follow the word-by-word Read Guide, loop Ayahs for Hifz practice, bookmark verses, and add personal notes.",
  },
];

const FEATURED_SURAHS = [
  { number: 1, name: "Al-Fatihah", arabic: "ٱلْفَاتِحَة", meaning: "The Opening", ayahs: 7 },
  { number: 18, name: "Al-Kahf", arabic: "ٱلْكَهْف", meaning: "The Cave", ayahs: 110 },
  { number: 36, name: "Ya-Sin", arabic: "يس", meaning: "Ya Sin", ayahs: 83 },
  { number: 55, name: "Ar-Rahman", arabic: "ٱلرَّحْمَٰن", meaning: "The Beneficent", ayahs: 78 },
  { number: 67, name: "Al-Mulk", arabic: "ٱلْمُلْك", meaning: "The Sovereignty", ayahs: 30 },
  { number: 112, name: "Al-Ikhlas", arabic: "ٱلْإِخْلَاص", meaning: "The Sincerity", ayahs: 4 },
];

const DAILY_QUOTES = [
  {
    text: "Recite the Quran, for on the Day of Resurrection it will come as an intercessor for its reciters.",
    source: "Sahih Muslim 804",
  },
  {
    text: "The best among you are those who learn the Quran and teach it.",
    source: "Sahih al-Bukhari 5027",
  },
  {
    text: "Verily, with hardship comes ease. Indeed, with hardship comes ease.",
    source: "Surah Ash-Sharh (94:5–6)",
  },
  {
    text: "And He found you lost and guided you.",
    source: "Surah Ad-Duhaa (93:7)",
  },
  {
    text: "So remember Me; I will remember you. And be grateful to Me and do not deny Me.",
    source: "Surah Al-Baqarah (2:152)",
  },
  {
    text: "Allah does not burden a soul beyond that it can bear.",
    source: "Surah Al-Baqarah (2:286)",
  },
  {
    text: "Unquestionably, by the remembrance of Allah hearts are assured.",
    source: "Surah Ar-Ra'd (13:28)",
  },
  {
    text: "And whoever relies upon Allah — then He is sufficient for him.",
    source: "Surah At-Talaq (65:3)",
  },
  {
    text: "This is the Book about which there is no doubt, a guidance for those conscious of Allah.",
    source: "Surah Al-Baqarah (2:2)",
  },
  {
    text: "Indeed, this Quran guides to that which is most suitable and gives good tidings to the believers.",
    source: "Surah Al-Isra (17:9)",
  },
  {
    text: "The one who is proficient in the recitation of the Quran will be with the honorable and obedient scribes.",
    source: "Sahih al-Bukhari 4937 & Muslim 798",
  },
  {
    text: "My mercy encompasses all things.",
    source: "Surah Al-A'raf (7:156)",
  },
  {
    text: "Call upon Me; I will respond to you.",
    source: "Surah Ghafir (40:60)",
  },
  {
    text: "If you are grateful, I will surely increase you in favor.",
    source: "Surah Ibrahim (14:7)",
  },
  {
    text: "And say: My Lord, increase me in knowledge.",
    source: "Surah Ta-Ha (20:114)",
  },
  {
    text: "Indeed, Allah is with the patient.",
    source: "Surah Al-Baqarah (2:153)",
  },
  {
    text: "Do not despair of the mercy of Allah. Indeed, Allah forgives all sins.",
    source: "Surah Az-Zumar (39:53)",
  },
  {
    text: "And We have certainly made the Quran easy for remembrance, so is there any who will remember?",
    source: "Surah Al-Qamar (54:17)",
  },
  {
    text: "Whoever reads a letter from the Book of Allah will receive a hasanah, and each hasanah is multiplied by ten.",
    source: "Jami` at-Tirmidhi 2910",
  },
  {
    text: "No fatigue, nor disease, nor sorrow, nor sadness befalls a Muslim, except that Allah expiates some of his sins for that.",
    source: "Sahih al-Bukhari 5641",
  },
  {
    text: "And He is with you wherever you are.",
    source: "Surah Al-Hadid (57:4)",
  },
];

const FAQS = [
  {
    q: "Is Al-Bayan completely free to use?",
    a: "Yes. Al-Bayan is 100% free with no subscriptions or paywalls. You can read all 114 Surahs, listen to reciters, save bookmarks, write notes, and track your Hifz progress freely.",
  },
  {
    q: "How does word-by-word slow pronunciation work?",
    a: "Inside the reader (in either Verse by Verse or Arabic Mushaf mode), simply click any individual Arabic word. Al-Bayan plays that word slowly at 0.78x speed for clear pronunciation and stops automatically without continuing the rest of the verse.",
  },
  {
    q: "Which Qur'an reciters are included?",
    a: "Al-Bayan includes 16 reciters—led by Saad Al-Ghamdi (default), Mishary Rashid Alafasy, Abdurrahman As-Sudais, Maher Al-Muaiqly, Yasser Al-Dosari, Salim Bahanan (21 Surahs), Muzammil Hasballah (43 Surahs), and more.",
  },
  {
    q: "Which translation languages are supported?",
    a: "You can read with English (Sahih International), Tagalog, Indonesian (Kemenag), paired views (English & Tagalog / English & Indonesian), or switch to Arabic-only Mushaf mode.",
  },
  {
    q: "Can I sign in with my Gmail / Google account?",
    a: "Yes! Click 'Sign in' in the top navigation bar to sign in with your Gmail / Google account or email.",
  },
];

function getDailyQuoteIndex(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  return dayOfYear % DAILY_QUOTES.length;
}

export default function LandingPage() {
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const quoteRef = useRef(null);
  const featuresRef = useRef(null);
  const stepsRef = useRef(null);
  const surahsRef = useRef(null);
  const ctaRef = useRef(null);
  const contactRef = useRef(null);

  const [quoteIdx, setQuoteIdx] = useState(0);
  const [todayLabel, setTodayLabel] = useState("");

  // Interactive Hero Preview state
  const [previewSize, setPreviewSize] = useState(30);
  const [previewMode, setPreviewMode] = useState("arabic"); // arabic | translation

  // Interactive Intro Video Walkthrough state
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoStep, setVideoStep] = useState(0); // 0, 1, 2
  const [videoProgress, setVideoProgress] = useState(0); // 0..100

  // FAQ & Footer subscribe state
  const [openFaq, setOpenFaq] = useState(0);
  const [footerEmail, setFooterEmail] = useState("");
  const [footerJoined, setFooterJoined] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) setAuthUser(data.user);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthUser(session?.user || null);
    });
    return () => listener?.subscription?.unsubscribe();
  }, []);

  const INTRO_CHAPTERS = [
    {
      title: "1. Choose a Surah & Reading Mode",
      duration: "0:00 – 0:15",
      caption: "Browse all 114 Surahs in the full-length sidebar and switch seamlessly between Verse by Verse, Arabic (Mushaf), or Translation.",
      badge: "Step 1 • Modes",
    },
    {
      title: "2. Tap Any Arabic Word to Pronounce Slowly",
      duration: "0:15 – 0:30",
      caption: "Click any individual Arabic word to hear it pronounced slowly at 0.78x speed for crystal-clear Tajweed practice—without auto-continuing.",
      badge: "Step 2 • Word-by-Word",
    },
    {
      title: "3. Play Full Surah & Customize Your Study",
      duration: "0:30 – 0:45",
      caption: "Press Play Surah to listen with Saad Al-Ghamdi (default), Salim Bahanan, Muzammil Hasballah, and 13 more Qaris—with Loop, Read Guide & Themes.",
      badge: "Step 3 • Full Recitation",
    },
  ];

  useEffect(() => {
    if (!videoPlaying) return;
    const interval = setInterval(() => {
      setVideoProgress((prev) => {
        const next = prev + 1;
        if (next >= 100) {
          setVideoPlaying(false);
          setVideoStep(0);
          return 0;
        }
        if (next < 34) setVideoStep(0);
        else if (next < 67) setVideoStep(1);
        else setVideoStep(2);
        return next;
      });
    }, 450); // 45s total walkthrough
    return () => clearInterval(interval);
  }, [videoPlaying]);

  useEffect(() => {
    const now = new Date();
    setQuoteIdx(getDailyQuoteIndex(now));
    setTodayLabel(
      now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    );
  }, []);

  const dailyQuote = DAILY_QUOTES[quoteIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Helper: animate elements into view on scroll
      const revealOnScroll = (selector, triggerEl, vars = {}) => {
        const defaults = {
          y: 50,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          ...vars,
        };
        const { y, x, scale, duration, ease, stagger, delay } = defaults;

        // Set initial hidden state
        gsap.set(selector, {
          opacity: 0,
          y: y || 0,
          x: x || 0,
          scale: scale || 1,
          visibility: "visible",
        });

        // Animate to final state
        gsap.to(selector, {
          scrollTrigger: {
            trigger: triggerEl,
            start: "top 88%",
            toggleActions: "play none none none",
          },
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration,
          ease,
          stagger,
          delay: delay || 0,
        });
      };

      // --- Hero Section (immediate timeline, no scroll trigger) ---
      gsap.set(
        [
          ".hero-nav",
          ".hero-title > span",
          ".hero-desc",
          ".hero-cta",
        ],
        { opacity: 0, y: 24, visibility: "visible" }
      );

      const heroTl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } });
      heroTl
        .to(".hero-nav", { y: 0, opacity: 1, duration: 0.5 })
        .to(".hero-title > span", { y: 0, opacity: 1, stagger: 0.08 }, 0.15)
        .to(".hero-desc", { y: 0, opacity: 1 }, 0.45)
        .to(".hero-cta", { y: 0, opacity: 1, stagger: 0.08 }, 0.6);

      // --- Stats Section ---
      revealOnScroll(".stat-card", statsRef.current, {
        y: 40,
        scale: 0.9,
        stagger: 0.1,
        ease: "back.out(1.5)",
      });

      // --- Quote Section ---
      revealOnScroll(".quote-line", quoteRef.current, {
        y: 35,
        stagger: 0.12,
        duration: 0.9,
      });
      revealOnScroll(".quote-source", quoteRef.current, {
        y: 20,
        delay: 0.4,
        duration: 0.6,
      });

      // --- Features Section ---
      revealOnScroll(".feature-heading", featuresRef.current, { y: 35 });
      revealOnScroll(".feature-card", featuresRef.current, {
        y: 50,
        stagger: 0.1,
        delay: 0.15,
      });

      // --- Steps Section ---
      revealOnScroll(".steps-heading", stepsRef.current, { y: 35 });
      revealOnScroll(".step-card", stepsRef.current, {
        x: -50,
        y: 0,
        stagger: 0.12,
        delay: 0.15,
      });

      // --- Surahs Section ---
      revealOnScroll(".surahs-heading", surahsRef.current, { y: 35 });
      revealOnScroll(".surah-card", surahsRef.current, {
        y: 40,
        scale: 0.95,
        stagger: 0.07,
        ease: "back.out(1.3)",
        delay: 0.15,
      });

      // --- CTA Section ---
      revealOnScroll(".cta-content", ctaRef.current, {
        y: 40,
        scale: 0.97,
        duration: 0.9,
      });

      // --- Contact Section ---
      revealOnScroll(".contact-heading", contactRef.current, { y: 35 });
      revealOnScroll(".contact-card", contactRef.current, {
        y: 35,
        stagger: 0.1,
        delay: 0.15,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917] overflow-x-hidden">
      {/* ========== HERO SECTION ========== */}
      <section ref={heroRef} className="relative bg-[#FAF7F2] text-[#1C1917] overflow-hidden border-b border-[#E8E1D5]">
        {/* Subtle dot-grid background */}
        <div
          className="absolute inset-0 opacity-60 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#D6CCB8 1.15px, transparent 1.15px)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* Top Navbar */}
        <header className="hero-nav relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
            <Link href="/" className="flex items-center gap-2.5 group min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0F5132] text-white flex items-center justify-center font-arabic text-lg sm:text-xl shadow-md shadow-[#0F5132]/20 group-hover:scale-105 transition-transform shrink-0">
                ق
              </div>
              <span className="font-bold text-lg sm:text-xl tracking-tight text-[#0F5132] truncate">
                al-bayan
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]">
              <a href="#intro-video" className="hover:text-[#0F5132] transition-colors">
                How to Use
              </a>
              <a href="#features" className="hover:text-[#0F5132] transition-colors">
                Features
              </a>
              <a href="#surahs" className="hover:text-[#0F5132] transition-colors">
                Surahs
              </a>
              <a href="#faq" className="hover:text-[#0F5132] transition-colors">
                FAQ
              </a>
            </nav>

            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              {authUser ? (
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setProfileMenuOpen((v) => !v)}
                      className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-white border border-[#E8E1D5] hover:border-[#0F5132] transition cursor-pointer shadow-2xs"
                      title={authUser.email}
                    >
                      {authUser.user_metadata?.avatar_url ? (
                        <img
                          src={authUser.user_metadata.avatar_url}
                          alt="Profile"
                          className="w-6 h-6 rounded-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <span className="w-6 h-6 rounded-full bg-[#0F5132] text-white text-xs font-bold flex items-center justify-center uppercase">
                          {(authUser.user_metadata?.full_name || authUser.email || "U")[0]}
                        </span>
                      )}
                      <span className="hidden sm:inline max-w-[130px] truncate text-xs font-semibold text-[#1C1917]">
                        {authUser.user_metadata?.full_name || authUser.email?.split("@")[0]}
                      </span>
                    </button>

                    {profileMenuOpen && (
                      <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-[#E8E1D5] shadow-xl p-2 z-50 text-left">
                        <div className="px-3 py-2 border-b border-[#E8E1D5] mb-1">
                          <div className="text-xs font-semibold text-[#1C1917] truncate">
                            {authUser.user_metadata?.full_name || "Signed in"}
                          </div>
                          <div className="text-[11px] text-[#57534E] truncate">
                            {authUser.email}
                          </div>
                        </div>
                        <Link
                          href="/read"
                          onClick={() => setProfileMenuOpen(false)}
                          className="block px-3 py-2 rounded-xl text-xs font-medium text-[#1C1917] hover:bg-[#FAF7F2] transition"
                        >
                          Open Qur&apos;an Reader
                        </Link>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={async () => {
                      await supabase?.auth.signOut();
                      setAuthUser(null);
                      setProfileMenuOpen(false);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-white border border-[#E8E1D5] hover:border-red-300 hover:text-red-600 text-xs font-semibold text-[#57534E] transition cursor-pointer"
                  >
                    Log out
                  </button>
                </div>
              ) : (
                <Link
                  href="/signin"
                  className="text-xs sm:text-sm font-semibold text-[#1C1917] hover:text-[#0F5132] transition-colors"
                >
                  Sign in
                </Link>
              )}
              <Link
                href="/read"
                className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#0F5132] text-white text-xs sm:text-sm font-semibold hover:bg-[#0c4128] transition-all shadow-md shadow-[#0F5132]/20 hover:scale-[1.02]"
              >
                {authUser ? "Open Reader" : "Start free"}
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 sm:pt-14 sm:pb-28">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <h1 className="hero-title text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight leading-[1.08] mb-6 text-[#181622]">
                <span className="block">Read &amp; learn the</span>
                <span className="inline-block relative mr-2">
                  Qur&apos;an
                  <svg
                    viewBox="0 0 180 14"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full h-3 text-[#E76F51]"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 10C45 3 130 2 177 8"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span className="text-[#0F5132]">word by word</span>
                <span className="block">with peace &amp; clarity</span>
              </h1>

              <p className="hero-desc text-base sm:text-lg text-[#57534E] max-w-xl leading-relaxed mb-8">
                Read all 114 Surahs in Uthmani script, tap any Arabic word to hear it
                pronounced slowly, and listen to 16 renowned Qaris with English,
                Tagalog &amp; Indonesian translations. Free forever, no account needed.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-5">
                <Link
                  href="/read"
                  className="hero-cta inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F5132] text-white font-semibold text-sm hover:bg-[#0c4128] transition-all shadow-lg shadow-[#0F5132]/25 hover:scale-[1.02]"
                >
                  Start reading free
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#surahs"
                  className="hero-cta inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FAF7F2] border border-[#1C1917]/20 text-[#1C1917] font-semibold text-sm hover:border-[#0F5132] hover:text-[#0F5132] transition-all"
                >
                  Browse Surahs
                </a>
              </div>

              <a
                href="#intro-video"
                onClick={() => setVideoPlaying(true)}
                className="hero-cta inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917] hover:text-[#0F5132] transition-colors"
              >
                <span className="w-6 h-6 rounded-full border border-[#0F5132]/40 text-[#0F5132] flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
                Watch the 45-second introduction
              </a>
            </div>

            {/* Right Column - Tilted Interactive Preview Card */}
            <div className="lg:col-span-6 relative mt-6 lg:mt-0">
              {/* Handwritten annotation */}
              <div className="hidden sm:flex items-center gap-1.5 justify-end pr-8 mb-2 text-[#0F5132] text-xs font-semibold italic select-none">
                <span>try it, it&apos;s live</span>
                <svg width="26" height="24" viewBox="0 0 26 24" fill="none" className="translate-y-2">
                  <path
                    d="M2 2C12 4 18 11 20 21M20 21L14 17M20 21L24 16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="relative bg-white border border-[#E8E1D5] rounded-3xl p-5 sm:p-7 shadow-2xl shadow-[#D6CCB8]/50 lg:rotate-1 hover:rotate-0 transition-transform duration-300">
                {/* Browser window bar */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E8E1D5]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E8E1D5]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E8E1D5]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E8E1D5]" />
                  </div>
                  <span className="text-[11px] font-mono text-[#78716C]">
                    albayan.quran/read
                  </span>
                </div>

                {/* Floating dark notification badge */}
                <div className="hidden sm:flex items-center gap-2.5 absolute -left-5 -top-5 bg-[#181622] text-white px-3.5 py-2.5 rounded-2xl shadow-xl border border-white/10 z-10">
                  <span className="w-7 h-7 rounded-lg bg-[#0F5132] flex items-center justify-center shrink-0">
                    <Volume2 className="w-3.5 h-3.5 text-white" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[11px] font-semibold">Saad Al-Ghamdi</div>
                    <div className="text-[10px] text-white/60">Word-by-Word Ready</div>
                  </div>
                </div>

                {/* Interactive Preview Body */}
                <div className="space-y-5 pt-2">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex rounded-xl bg-[#FAF7F2] border border-[#E8E1D5] p-1 text-xs font-medium">
                      <button
                        type="button"
                        onClick={() => setPreviewMode("arabic")}
                        className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                          previewMode === "arabic"
                            ? "bg-[#0F5132] text-white"
                            : "text-[#57534E]"
                        }`}
                      >
                        Arabic
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewMode("translation")}
                        className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                          previewMode === "translation"
                            ? "bg-[#0F5132] text-white"
                            : "text-[#57534E]"
                        }`}
                      >
                        Translation
                      </button>
                    </div>
                    <span className="text-xs font-mono text-[#78716C]">1 / 114</span>
                  </div>

                  <div className="rounded-2xl bg-[#FAF7F2] border border-[#E8E1D5] p-4 sm:p-5 text-center">
                    {previewMode === "arabic" ? (
                      <p
                        dir="rtl"
                        style={{ fontSize: `${previewSize}px` }}
                        className="font-arabic text-[#1C1917] leading-relaxed"
                      >
                        بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                      </p>
                    ) : (
                      <p className="text-sm sm:text-base text-[#1C1917] leading-relaxed">
                        <span className="font-semibold text-[#0F5132] mr-1.5">1.</span>
                        In the Name of Allah—the Most Compassionate, Most Merciful.
                      </p>
                    )}
                  </div>

                  {/* Interactive Arabic Size Slider */}
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#57534E] mb-1.5">
                      <span>Arabic Size</span>
                      <span className="font-mono font-semibold text-[#1C1917]">{previewSize}px</span>
                    </div>
                    <input
                      type="range"
                      min={22}
                      max={38}
                      value={previewSize}
                      onChange={(e) => setPreviewSize(Number(e.target.value))}
                      className="w-full accent-[#0F5132] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-[#78716C] mt-0.5">
                      <span>22px</span>
                      <span>38px</span>
                    </div>
                  </div>

                  <Link
                    href="/read"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F5132] text-white text-xs sm:text-sm font-semibold hover:bg-[#0c4128] transition"
                  >
                    Open Reader
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Floating bottom-right badge */}
                <div className="hidden sm:flex items-center gap-2.5 absolute -right-4 -bottom-4 bg-white px-3.5 py-2.5 rounded-2xl shadow-xl border border-[#E8E1D5]">
                  <span className="w-7 h-7 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[11px] font-semibold text-[#1C1917]">16 Qaris • 4 Languages</div>
                    <div className="text-[10px] text-[#57534E]">Arabic, English, Tagalog &amp; ID</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== STATS BAR ========== */}
      <section ref={statsRef} className="relative z-10 -mt-8 sm:-mt-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="stat-card flex flex-col items-center py-4 sm:py-6 px-3 sm:px-4 rounded-2xl bg-white border border-[#E8E1D5] shadow-lg shadow-[#E8E1D5]/40"
            >
              <span className="text-2xl sm:text-4xl font-bold text-[#0F5132]">
                {stat.value}
                <span className="text-[#C59B27]">{stat.suffix}</span>
              </span>
              <span className="text-xs sm:text-sm text-[#57534E] mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ========== INTRODUCTION VIDEO WALKTHROUGH ========== */}
      <section
        id="intro-video"
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14"
      >
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#0F5132] bg-white border border-[#E8E1D5] px-3.5 py-1.5 rounded-full mb-3 shadow-2xs">
            <Play className="w-3 h-3 fill-current" />
            45-Second Video Guide
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#1C1917]">
            How to Read &amp; Play the Qur&apos;an
          </h2>
          <p className="mt-3 text-[#57534E] text-sm sm:text-base">
            Watch how to switch between Arabic and Translation, tap any word to hear it slowly, and play full Surahs.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden bg-[#181622] text-white border border-[#E8E1D5] shadow-2xl shadow-[#D6CCB8]/60">
          {/* 16:9 Interactive Video Stage */}
          <div className="relative min-h-[290px] sm:aspect-video bg-gradient-to-br from-[#181622] via-[#1F2421] to-[#0F5132]/40 p-5 sm:p-10 flex flex-col justify-between overflow-hidden">
            {/* Top HUD */}
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] sm:text-xs font-medium text-emerald-300">
                <span className={`w-2 h-2 rounded-full ${videoPlaying ? "bg-emerald-400 animate-pulse" : "bg-white/50"}`} />
                {INTRO_CHAPTERS[videoStep].badge}
              </span>
              <span className="text-xs font-mono text-white/60">
                {INTRO_CHAPTERS[videoStep].duration}
              </span>
            </div>

            {/* Animated Visual Demo per Chapter */}
            <div className="my-auto py-4 flex flex-col items-center justify-center text-center">
              {videoStep === 0 && (
                <div className="w-full max-w-lg space-y-4">
                  <div className="inline-flex rounded-xl bg-white/10 p-1 text-xs sm:text-sm font-medium">
                    <span className="px-3 py-1.5 rounded-lg text-white/70">Verse by Verse</span>
                    <span className="px-3 py-1.5 rounded-lg bg-[#0F5132] text-white shadow-sm">Arabic</span>
                    <span className="px-3 py-1.5 rounded-lg text-white/70">Translation</span>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6">
                    <p dir="rtl" className="font-arabic text-2xl sm:text-4xl text-white leading-relaxed">
                      بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ{" "}
                      <span className="text-emerald-400 text-xl sm:text-2xl">﴿١﴾</span>
                    </p>
                    <p className="text-xs sm:text-sm text-white/60 mt-2">
                      In the Name of Allah—the Most Compassionate, Most Merciful
                    </p>
                  </div>
                </div>
              )}

              {videoStep === 1 && (
                <div className="w-full max-w-lg space-y-4">
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6">
                    <div dir="rtl" className="font-arabic text-2xl sm:text-4xl flex flex-wrap items-center justify-center gap-3">
                      <span className="px-3 py-1 rounded-xl bg-emerald-500/25 text-emerald-300 ring-2 ring-emerald-400/60">
                        بِسْمِ
                      </span>
                      <span className="text-white/70">ٱللَّهِ</span>
                      <span className="text-white/70">ٱلرَّحْمَـٰنِ</span>
                      <span className="text-white/70">ٱلرَّحِيمِ</span>
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-300 mt-4 font-medium">
                      🔊 Playing single word slowly (0.78x) — stops automatically after the word
                    </p>
                  </div>
                </div>
              )}

              {videoStep === 2 && (
                <div className="w-full max-w-lg space-y-4">
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3 text-left">
                      <div className="w-11 h-11 rounded-full bg-[#0F5132] flex items-center justify-center shrink-0">
                        <Volume2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm sm:text-base font-semibold">Al-Faatiha • Ayah 1</div>
                        <div className="text-xs text-white/60">Saad Al-Ghamdi • Loop &amp; Read Guide</div>
                      </div>
                    </div>
                    <Link
                      href="/read"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-[#181622] text-xs font-bold hover:bg-emerald-400 transition shrink-0"
                    >
                      Try It Live
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {/* Center Play Overlay when paused */}
              {!videoPlaying && (
                <button
                  type="button"
                  onClick={() => setVideoPlaying(true)}
                  className="mt-4 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0F5132] hover:bg-[#0c4128] text-white font-semibold text-sm shadow-xl transition hover:scale-105 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Play Introduction
                </button>
              )}
            </div>

            {/* Caption */}
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs sm:text-sm text-white/85 font-medium">
                {INTRO_CHAPTERS[videoStep].caption}
              </p>
            </div>
          </div>

          {/* Video Controls Bar */}
          <div className="bg-[#111018] px-4 sm:px-6 py-3.5 border-t border-white/10 space-y-3">
            {/* Progress Bar */}
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                setVideoProgress(pct);
                setVideoStep(pct < 34 ? 0 : pct < 67 ? 1 : 2);
              }}
              className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden cursor-pointer"
            >
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${videoProgress}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setVideoPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition cursor-pointer"
                >
                  {videoPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" /> Play
                    </>
                  )}
                </button>
                <span className="text-xs font-mono text-white/60">
                  0:{String(Math.floor((videoProgress / 100) * 45)).padStart(2, "0")} / 0:45
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {INTRO_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.title}
                    type="button"
                    onClick={() => {
                      setVideoStep(idx);
                      setVideoProgress(idx === 0 ? 5 : idx === 1 ? 40 : 72);
                      setVideoPlaying(true);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition cursor-pointer ${
                      videoStep === idx
                        ? "bg-[#0F5132] text-white"
                        : "bg-white/5 text-white/65 hover:bg-white/10"
                    }`}
                  >
                    {ch.badge}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== QUOTE OF THE DAY ========== */}
      <section
        ref={quoteRef}
        id="home"
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 text-center"
      >
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#0F5132] bg-white border border-[#E8E1D5] px-3.5 py-1.5 rounded-full shadow-2xs">
            <Star className="w-3.5 h-3.5 text-[#C59B27] fill-[#C59B27]" />
            Quote of the Day
            {todayLabel && (
              <span className="text-[#57534E] font-normal normal-case tracking-normal">
                • {todayLabel}
              </span>
            )}
          </span>
        </div>

        <div className="relative bg-white/70 border border-[#E8E1D5] rounded-3xl px-6 sm:px-12 py-10 sm:py-12 shadow-sm">
          <div className="text-4xl sm:text-5xl text-[#C59B27]/40 font-serif select-none leading-none mb-2">
            &ldquo;
          </div>
          <blockquote
            className="quote-line text-xl sm:text-3xl lg:text-4xl font-serif leading-snug text-[#1C1917] italic"
          >
            &ldquo;{dailyQuote.text}&rdquo;
          </blockquote>
          <p className="quote-source mt-5 sm:mt-6 text-sm sm:text-base text-[#0F5132] font-semibold tracking-wide">
            — {dailyQuote.source}
          </p>
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setQuoteIdx((prev) => (prev + 1) % DAILY_QUOTES.length)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#57534E] bg-[#FAF7F2] border border-[#E8E1D5] hover:border-[#0F5132] hover:text-[#0F5132] transition cursor-pointer"
              title="View another quote"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Next Quote
            </button>
          </div>
        </div>
      </section>

      {/* ========== FEATURES ========== */}
      <section
        ref={featuresRef}
        id="features"
        className="bg-[#FAF7F2] border-y border-[#E8E1D5]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="feature-heading text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#0F5132] bg-white border border-[#E8E1D5] px-3 py-1 rounded-full mb-4">
              Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917]">
              Dedicated to Teaching
              <br />
              the{" "}
              <span className="text-[#0F5132]">
                Words of Allah
              </span>
            </h2>
            <p className="mt-4 text-[#57534E] text-lg">
              Everything you need to read, listen, search, and memorize in one clean workspace.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="feature-card group rounded-2xl border border-[#E8E1D5] bg-white p-6 hover:border-[#0F5132]/40 hover:shadow-xl hover:shadow-[#E8E1D5]/50 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FAF7F2] border border-[#E8E1D5] text-[#0F5132] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base mb-2.5 text-[#1C1917] group-hover:text-[#0F5132] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS (3 Steps) ========== */}
      <section ref={stepsRef} id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24 overflow-hidden">
        <div className="steps-heading text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#0F5132] bg-white border border-[#E8E1D5] px-3 py-1 rounded-full mb-4">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917]">
            Start Your Qur&apos;an Journey in
            <br />
            <span className="text-[#C59B27]">
              3 Easy Steps
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <div
              key={step.step}
              className="step-card relative rounded-2xl border border-[#E8E1D5] bg-white p-7 hover:shadow-xl hover:shadow-[#E8E1D5]/50 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl font-bold text-[#C59B27]/40 group-hover:text-[#C59B27] transition-colors select-none">
                  {step.step}
                </span>
                {i < STEPS.length - 1 && (
                  <ChevronRight className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#C59B27]/50 z-10" />
                )}
              </div>
              <h3 className="font-bold text-lg mb-2 text-[#1C1917] group-hover:text-[#0F5132] transition-colors">
                {step.title}
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== FEATURED SURAHS ========== */}
      <section
        ref={surahsRef}
        id="surahs"
        className="bg-[#FAF7F2] border-y border-[#E8E1D5]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="surahs-heading flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#0F5132] bg-white border border-[#E8E1D5] px-3 py-1 rounded-full mb-4">
                Featured Surahs
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917]">
                Jump Directly to a Surah
              </h2>
              <p className="mt-2 text-[#57534E]">
                Start with frequently recited Surahs or browse all 114 inside the reader.
              </p>
            </div>
            <Link
              href="/read"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5132] hover:text-[#0c4128] group"
            >
              View all 114 Surahs
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURED_SURAHS.map((surah) => (
              <Link
                key={surah.number}
                href={`/read?surah=${surah.number}`}
                className="surah-card group rounded-2xl border border-[#E8E1D5] bg-white p-5 flex items-center justify-between gap-4 hover:border-[#0F5132] hover:shadow-lg hover:shadow-[#E8E1D5]/50 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-xl bg-[#0F5132] text-white font-bold text-sm flex items-center justify-center shadow-sm">
                    {surah.number}
                  </span>
                  <div>
                    <div className="font-bold text-[#1C1917] group-hover:text-[#0F5132] transition-colors">
                      {surah.name}
                    </div>
                    <div className="text-xs text-[#57534E]">
                      {surah.meaning} &bull; {surah.ayahs} Ayahs
                    </div>
                  </div>
                </div>
                <div className="font-arabic text-2xl text-[#C59B27] group-hover:text-[#0F5132] transition-colors">
                  {surah.arabic}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA BANNER ========== */}
      <section ref={ctaRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="cta-content relative overflow-hidden rounded-3xl bg-[#0F5132] text-white px-8 sm:px-14 py-14 sm:py-16 text-center shadow-2xl shadow-[#0F5132]/25">
          <div className="absolute inset-0 opacity-[0.05]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 38.59l2.83-2.83 1.41 1.41L1.41 40H0v-1.41zm0-9.9l11.9-11.9 1.41 1.41L1.41 30H0v-1.31zM0 20v-1.41l20-20 1.41 1.41L1.41 20H0zm18.59 20l20-20v1.41L20 40h-1.41zM40 1.41l-1.41-1.41-20 20v1.41L40 0v1.41z'/%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>
          <div className="relative z-10">
            <p dir="rtl" className="font-arabic text-2xl text-[#C59B27] mb-4">
              بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Begin Your Qur&apos;an Journey Today
            </h2>
            <p className="text-white/75 max-w-xl mx-auto mb-8 text-lg">
              Free, open-source, and built with love. Read, listen, and study the Noble Qur&apos;an
              with a clean, distraction-free workspace.
            </p>
            <Link
              href="/read"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C59B27] text-[#1C1917] font-semibold text-base hover:bg-[#d4aa32] transition-all shadow-lg hover:scale-[1.03]"
            >
              <BookOpen className="w-5 h-5" />
              Open Al-Bayan Reader
            </Link>
          </div>
        </div>
      </section>

      {/* ========== FAQ SECTION ========== */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#0F5132] bg-white border border-[#E8E1D5] px-3 py-1 rounded-full mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-[#57534E] text-sm sm:text-base">
            Everything you need to know about reading, listening, and studying on Al-Bayan.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-[#E8E1D5] bg-white overflow-hidden transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-semibold text-sm sm:text-base text-[#1C1917]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#0F5132] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-sm text-[#57534E] leading-relaxed border-t border-[#E8E1D5]/60 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ========== CONTACT US ========== */}
      <section
        ref={contactRef}
        id="contact"
        className="border-t border-[#E8E1D5] bg-[#FAF7F2]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <div className="contact-heading">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#0F5132] bg-white border border-[#E8E1D5] px-3 py-1 rounded-full mb-4">
              Get in Touch
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917]">
              Contact Us
            </h2>
            <p className="mt-2.5 text-[#57534E] max-w-xl mx-auto">
              Have feedback, suggestions, or questions about Al-Bayan? Reach out directly.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <a
              href="mailto:risslingasa@gmail.com"
              className="contact-card min-w-0 group rounded-2xl border border-[#E8E1D5] bg-white p-4 sm:p-6 flex items-center gap-3.5 sm:gap-4 hover:border-[#0F5132] hover:shadow-xl hover:shadow-[#E8E1D5]/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FAF7F2] border border-[#E8E1D5] text-[#0F5132] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-medium text-[#57534E]">Email</div>
                <div className="text-sm sm:text-base font-bold text-[#1C1917] group-hover:text-[#0F5132] truncate transition-colors">
                  risslingasa@gmail.com
                </div>
              </div>
            </a>

            <a
              href="https://www.facebook.com/norelriss.lingasa"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card min-w-0 group rounded-2xl border border-[#E8E1D5] bg-white p-4 sm:p-6 flex items-center gap-3.5 sm:gap-4 hover:border-[#0F5132] hover:shadow-xl hover:shadow-[#E8E1D5]/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FAF7F2] border border-[#E8E1D5] text-[#0F5132] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-medium text-[#57534E]">Facebook</div>
                <div className="text-sm sm:text-base font-bold text-[#1C1917] group-hover:text-[#0F5132] truncate transition-colors">
                  facebook.com/norelriss.lingasa
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="bg-[#12111A] text-white/75 pt-16 pb-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12">
            {/* Brand + Newsletter */}
            <div className="lg:col-span-4 space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0F5132] text-white flex items-center justify-center font-arabic text-lg shadow-md">
                  ق
                </div>
                <span className="font-bold text-xl tracking-tight text-white">
                  al-bayan
                </span>
              </Link>
              <p className="text-sm text-white/60 max-w-xs leading-relaxed">
                A distraction-free Qur&apos;an reader and study workspace with word-by-word
                pronunciation, 16 Qaris, and 4 languages.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (footerEmail.trim()) {
                    setFooterJoined(true);
                    setFooterEmail("");
                  }
                }}
                className="flex items-center max-w-xs rounded-xl bg-white/5 border border-white/10 p-1"
              >
                <input
                  type="email"
                  value={footerEmail}
                  onChange={(e) => {
                    setFooterEmail(e.target.value);
                    setFooterJoined(false);
                  }}
                  placeholder="Daily Ayah updates"
                  className="flex-1 min-w-0 bg-transparent px-3 py-2 text-xs text-white placeholder:text-white/40 outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#0F5132] hover:bg-[#136640] text-white text-xs font-semibold transition cursor-pointer shrink-0"
                >
                  {footerJoined ? "Joined ✓" : "Join"}
                </button>
              </form>
            </div>

            {/* 4 Link Columns */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
              <div>
                <h4 className="font-semibold text-white mb-4">Reader</h4>
                <ul className="space-y-2.5 text-white/60">
                  <li><Link href="/read" className="hover:text-white transition">Open Reader</Link></li>
                  <li><a href="#intro-video" className="hover:text-white transition">Video Guide</a></li>
                  <li><a href="#features" className="hover:text-white transition">Features</a></li>
                  <li><a href="#how-it-works" className="hover:text-white transition">How It Works</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4">Surahs</h4>
                <ul className="space-y-2.5 text-white/60">
                  <li><Link href="/read?surah=1" className="hover:text-white transition">Al-Faatiha</Link></li>
                  <li><Link href="/read?surah=2" className="hover:text-white transition">Al-Baqara</Link></li>
                  <li><Link href="/read?surah=18" className="hover:text-white transition">Al-Kahf</Link></li>
                  <li><Link href="/read?surah=36" className="hover:text-white transition">Ya-Sin</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4">Resources</h4>
                <ul className="space-y-2.5 text-white/60">
                  <li><a href="#home" className="hover:text-white transition">Quote of the Day</a></li>
                  <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
                  <li><Link href="/signin" className="hover:text-white transition">Sign in</Link></li>
                  <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-4">Preferences</h4>
                <ul className="space-y-2.5 text-white/60">
                  <li>
                    <button
                      type="button"
                      data-cc="show-preferencesModal"
                      aria-haspopup="dialog"
                      className="hover:text-white transition cursor-pointer text-left"
                    >
                      Cookie Settings
                    </button>
                  </li>
                  <li><a href="mailto:risslingasa@gmail.com" className="hover:text-white transition">Email Support</a></li>
                  <li>
                    <a
                      href="https://www.facebook.com/norelriss.lingasa"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition"
                    >
                      Facebook
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Giant Outlined Brand Watermark */}
          <div className="select-none pointer-events-none py-2 overflow-hidden">
            <div
              className="text-[18vw] sm:text-[13vw] lg:text-[11rem] font-extrabold leading-none tracking-tighter text-center"
              style={{
                color: "transparent",
                WebkitTextStroke: "1px rgba(255, 255, 255, 0.12)",
              }}
            >
              al-bayan
            </div>
          </div>

          {/* Bottom Legal / Copyright Row */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <div>
              &copy; 2026 Al-Bayan Qur&apos;an Workspace. Free &amp; open for all.
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                data-cc="show-preferencesModal"
                aria-haspopup="dialog"
                className="hover:text-white transition cursor-pointer"
              >
                Cookie settings
              </button>
              <Link href="/signin" className="hover:text-white transition">
                Sign in
              </Link>
              <a href="mailto:risslingasa@gmail.com" className="hover:text-white transition">
                risslingasa@gmail.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
