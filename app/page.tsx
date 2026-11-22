
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown, ArrowLeft, ArrowUpLeft, ArrowUpRight, Clock3,
  Cpu, Gamepad2, Headphones, Menu, Mouse, MoveUpRight,
  ShieldCheck, Trophy, Users, X, Zap, ChevronDown,
} from "lucide-react";

const photos = {
  hero: "https://images.pexels.com/photos/4317157/pexels-photo-4317157.jpeg?auto=compress&cs=tinysrgb&w=2200",
  arena: "https://images.pexels.com/photos/33888375/pexels-photo-33888375.jpeg?auto=compress&cs=tinysrgb&w=1800",
  pc: "https://images.pexels.com/photos/33050958/pexels-photo-33050958.jpeg?auto=compress&cs=tinysrgb&w=1200",
  detail: "https://images.pexels.com/photos/33050960/pexels-photo-33050960.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

const navItems = [
  ["خانه", "home"],
  ["امکانات", "features"],
  ["فضای ما", "arena"],
  ["تعرفه‌ها", "pricing"],
  ["تماس", "contact"],
];

const rgb = [
  "#FF1744", "#FF9100", "#EFFF00", "#00E676",
  "#00E5FF", "#2979FF", "#A855F7", "#FF2D75",
];

const features = [
  {
    number: "01",
    title: "POWER",
    fa: "قدرت بدون مکث",
    text: "سخت‌افزار قدرتمند برای اجرای روان، واکنش سریع و تجربه‌ای بدون وقفه.",
    icon: Cpu,
    color: "#00E5FF",
    tag: "PERFORMANCE",
  },
  {
    number: "02",
    title: "PRECISION",
    fa: "کنترل در اوج دقت",
    text: "تجهیزات حرفه‌ای و دقیق؛ برای وقتی که هر حرکت و هر میلی‌ثانیه اهمیت دارد.",
    icon: Mouse,
    color: "#FF2D75",
    tag: "CONTROL",
  },
  {
    number: "03",
    title: "IMMERSION",
    fa: "غرق در دنیای بازی",
    text: "نورپردازی RGB و فضایی طراحی‌شده برای جدا شدن از دنیای روزمره.",
    icon: Headphones,
    color: "#A855F7",
    tag: "ATMOSPHERE",
  },
];

const plans = [
  {
    name: "STARTER",
    title: "شروع بازی",
    duration: "۱ ساعت",
    price: "استعلام قیمت",
    desc: "برای یک تجربه کوتاه و پرانرژی",
  },
  {
    name: "PRO",
    title: "تجربه حرفه‌ای",
    duration: "۳ ساعت",
    price: "استعلام قیمت",
    desc: "برای وقتی که هنوز بهترین لحظه‌ها در راه‌اند",
    featured: true,
  },
  {
    name: "ULTIMATE",
    title: "تجربه کامل",
    duration: "۵ ساعت",
    price: "استعلام قیمت",
    desc: "زمان بیشتر برای رقابت، رفاقت و هیجان",
  },
];

export default function Home() {
    const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activePlan, setActivePlan] = useState("PRO");
  const [scrolled, setScrolled] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("18:00");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = bookingOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [bookingOpen]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setMenuOpen(false);
  };

  const book = (plan = "PRO") => {
    setActivePlan(plan);
    setMessage("");
    setBookingOpen(true);
  };

  const submitBooking = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !date) {
      setMessage("لطفاً نام، شماره تماس و تاریخ را وارد کن.");
      return;
    }

    setMessage(
      `درخواستت آماده شد؛ ${name}، سانس ${activePlan} در تاریخ ${date} ساعت ${time}. برای ثبت نهایی باید فرم به سیستم رزرو متصل شود.`
    );
  };

  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-[#07080C] text-white">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          margin: 0;
          background: #07080C;
          font-family: 'Vazirmatn', sans-serif;
        }
        button, input, select { font: inherit; }
        button { cursor: pointer; }
        ::selection { background: #FF2D75; color: white; }

        .latin { font-family: Arial, Helvetica, sans-serif; }

        .rgb-text {
          background: linear-gradient(
            100deg,
            #ff1744 0%,
            #ff9100 16%,
            #efff00 31%,
            #00e676 46%,
            #00e5ff 61%,
            #2979ff 76%,
            #a855f7 89%,
            #ff2d75 100%
          );
          background-size: 300% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: rgbFlow 9s linear infinite;
        }

        .rgb-line {
          background: linear-gradient(
            90deg,
            #ff1744,
            #ff9100,
            #efff00,
            #00e676,
            #00e5ff,
            #2979ff,
            #a855f7,
            #ff2d75
          );
          background-size: 250% 100%;
          animation: rgbFlow 8s linear infinite;
        }

        .rgb-border {
          position: relative;
          isolation: isolate;
        }

        .rgb-border::before {
          content: "";
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(
            120deg,
            #ff1744,
            #ff9100,
            #efff00,
            #00e676,
            #00e5ff,
            #2979ff,
            #a855f7,
            #ff2d75
          );
          background-size: 250% 250%;
          animation: rgbFlow 8s linear infinite;
          -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
          z-index: -1;
        }

        .noise {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.15'/%3E%3C/svg%3E");
          opacity: .16;
          pointer-events: none;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font: 700 10px Arial, sans-serif;
          letter-spacing: .24em;
          color: #999;
        }

        .eyebrow::before {
          content: "";
          width: 25px;
          height: 2px;
          background: linear-gradient(90deg, #ff2d75, #00e5ff);
        }

        .nav-item { position: relative; }
        .nav-item::after {
          content: "";
          position: absolute;
          bottom: -8px;
          right: 0;
          height: 2px;
          width: 0;
          background: linear-gradient(90deg, #ff2d75, #00e5ff);
          transition: width .3s ease;
        }
        .nav-item:hover::after { width: 100%; }

        .glass {
          background: rgba(255,255,255,.055);
          border: 1px solid rgba(255,255,255,.13);
          backdrop-filter: blur(20px);
        }

        .hero-image {
          background-size: cover;
          background-position: center;
          transform: scale(1.03);
          animation: heroZoom 18s ease-in-out infinite alternate;
        }

        .orbit { animation: orbit 35s linear infinite; }
        .float { animation: float 6s ease-in-out infinite; }
        .pulse { animation: pulse 5s ease-in-out infinite; }

        .section-grid {
          background-image:
            linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
          background-size: 58px 58px;
        }

        .thin-scroll::-webkit-scrollbar { display: none; }
        .thin-scroll { scrollbar-width: none; }

        @keyframes rgbFlow {
          to { background-position: 300% 50%; }
        }
        @keyframes orbit {
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: .35; transform: scale(.92); }
          50% { opacity: .8; transform: scale(1.08); }
        }
        @keyframes heroZoom {
          from { transform: scale(1.03); }
          to { transform: scale(1.12); }
        }

        @media (max-width: 768px) {
          .mobile-title { letter-spacing: -.085em; }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* HEADER */}
      <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 md:px-7">
        <div className={`mx-auto flex max-w-[1480px] items-center justify-between rounded-2xl bg-[#F7F7F8] px-4 text-[#101116] shadow-[0_12px_45px_rgba(0,0,0,.28)] transition-all duration-500 md:px-7 ${
          scrolled ? "py-2" : "py-3"
        }`}>
          <button onClick={() => go("home")} className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-[#101116]">
              <span className="latin text-[27px] font-black italic text-white">H</span>
              <span className="absolute bottom-1 right-1 h-2 w-2 rounded-full rgb-line" />
            </div>
            <div className="text-right">
              <div className="latin text-[22px] font-black tracking-[-.09em]">
                HAMIX<span className="text-[#FF2D75]">.</span>
              </div>
              <div className="latin -mt-1 text-[8px] font-bold tracking-[.27em] text-gray-500">
                GAMING ARENA
              </div>
            </div>
          </button>

          <nav className="hidden items-center gap-8 text-[12px] font-bold lg:flex">
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => go(id)} className="nav-item">
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => book()}
              className="hidden items-center gap-3 rounded-xl bg-[#101116] px-5 py-3 text-[11px] font-bold text-white transition-all hover:bg-[#292B36] sm:flex"
            >
              رزرو سانس <MoveUpRight size={14} />
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="باز کردن منو"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9E9ED] lg:hidden"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mx-auto mt-2 max-w-[1480px] rounded-2xl bg-[#F7F7F8] p-5 text-[#101116] shadow-xl lg:hidden"
            >
              {navItems.map(([label, id]) => (
                <button
                  key={id}
                  onClick={() => go(id)}
                  className="block w-full border-b border-black/10 py-3 text-right text-sm font-bold last:border-0"
                >
                  {label}
                </button>
              ))}
              <button
                onClick={() => { setMenuOpen(false); book(); }}
                className="mt-4 w-full rounded-xl bg-black py-3 text-sm font-bold text-white"
              >
                رزرو سانس
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section id="home" className="relative flex min-h-[850px] items-center overflow-hidden pt-28 md:min-h-[950px]">
        <div className="absolute inset-0">
          <div
            className="hero-image absolute inset-0 opacity-65"
            style={{ backgroundImage: `url('${photos.hero}')` }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#07080C_0%,rgba(7,8,12,.93)_25%,rgba(7,8,12,.55)_58%,rgba(7,8,12,.18)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080C] via-transparent to-[#07080C]/60" />
          <div className="noise absolute inset-0" />
        </div>

        <div className="pulse absolute -right-40 top-28 h-[480px] w-[480px] rounded-full bg-[#FF1744]/15 blur-[140px]" />
        <div className="pulse absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full bg-[#00E5FF]/15 blur-[140px]" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1480px] items-center gap-10 px-5 pb-28 pt-24 md:px-10 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .9 }}
          >
            <div className="mb-8 flex items-center gap-3">
              <span className="h-[2px] w-9 rgb-line" />
              <span className="latin text-[10px] font-bold tracking-[.35em] text-white/70">
                WELCOME TO HAMIX
              </span>
              <span className="rounded-full border border-[#00E676]/30 bg-[#00E676]/10 px-3 py-1 text-[9px] font-bold text-[#00E676]">
                GAME ON
              </span>
            </div>

            <h1 className="latin mobile-title text-[clamp(5.1rem,12vw,10.5rem)] font-black leading-[.73] tracking-[-.105em]">
              GAME
              <br />
              <span className="rgb-text">WITHOUT</span>
              <br />
              LIMITS<span className="text-white">.</span>
            </h1>

            <div className="mt-12 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-[410px]">
                <h2 className="text-xl font-black leading-9 md:text-2xl">
                  بازی رو زندگی کن.
                  <span className="text-[#00E5FF]"> فراتر از همیشه.</span>
                </h2>
                <p className="mt-3 text-sm leading-8 text-gray-400">
                  وارد فضایی شو که نور، قدرت و هیجان کنار هم قرار می‌گیرن.
                  اینجا قراره تجربه بازی، شکل تازه‌ای داشته باشه.
                </p>
              </div>
              <button
                onClick={() => go("features")}
                aria-label="رفتن به امکانات"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/30 transition-all hover:border-[#00E5FF] hover:bg-[#00E5FF]/10"
              >
                <ArrowDown size={19} />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <button
                onClick={() => book()}
                className="group flex items-center gap-6 rounded-xl bg-white px-7 py-4 text-xs font-black text-black transition-all hover:bg-[#00E5FF]"
              >
                رزرو تجربه
                <ArrowUpLeft size={17} className="transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
              </button>
              <button
                onClick={() => go("arena")}
                className="flex items-center gap-3 rounded-xl border border-white/20 px-6 py-4 text-xs font-bold text-white transition-colors hover:border-white/60 hover:bg-white/5"
              >
                فضای HAMIX <ArrowLeft size={15} />
              </button>
            </div>
          </motion.div>

          {/* HERO VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: .92, x: -25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.1, delay: .2 }}
            className="relative mx-auto hidden h-[590px] w-full max-w-[600px] lg:block"
          >
            <div className="absolute right-1/2 top-1/2 h-[480px] w-[480px] -translate-y-1/2 translate-x-1/2 rounded-full border border-white/10" />
            <div className="orbit absolute right-1/2 top-1/2 h-[420px] w-[420px] -translate-y-1/2 translate-x-1/2 rounded-full border border-dashed border-white/20" />
            <div className="absolute right-1/2 top-1/2 h-[340px] w-[340px] -translate-y-1/2 translate-x-1/2 rounded-full bg-gradient-to-br from-[#FF1744]/20 via-[#A855F7]/20 to-[#00E5FF]/20 blur-3xl" />

            <div className="absolute right-1/2 top-1/2 h-[330px] w-[330px] -translate-y-1/2 translate-x-1/2 overflow-hidden rounded-full border border-white/20 shadow-[0_0_100px_rgba(0,229,255,.13)]">
              <img
                src={photos.arena}
                alt="فضای گیمینگ با نورهای رنگی"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Gamepad2 size={100} strokeWidth={.8} className="text-white drop-shadow-[0_0_25px_rgba(0,229,255,.8)]" />
              </div>
            </div>

            <div className="glass float absolute right-0 top-10 flex items-center gap-3 rounded-2xl p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00E5FF]/15 text-[#00E5FF]">
                <Zap size={20} />
              </div>
              <div>
                <div className="latin text-xs font-black">HIGH PERFORMANCE</div>
                <div className="mt-1 text-[10px] text-gray-400">Ready for the next level</div>
              </div>
            </div>

            <div
              className="glass float absolute bottom-16 left-0 flex items-center gap-3 rounded-2xl p-4"
              style={{ animationDelay: "1.5s" }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF2D75]/15 text-[#FF2D75]">
                <Trophy size={20} />
              </div>
              <div>
                <div className="latin text-xs font-black">PLAY YOUR WAY</div>
                <div className="mt-1 text-[10px] text-gray-400">Your arena. Your rules.</div>
              </div>
            </div>

            <div className="absolute bottom-0 right-1/2 translate-x-1/2 latin text-[9px] tracking-[.4em] text-white/40">
              HAMIX / RGB EXPERIENCE
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10">
          <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-10">
            <span className="latin text-[9px] tracking-[.3em] text-gray-500">
              ENGINEERED FOR GAMERS
            </span>
            <div className="flex flex-wrap gap-5 text-[9px] font-bold text-gray-400 md:gap-9">
              {["POWER", "PRECISION", "IMMERSION", "COMMUNITY"].map((item, i) => (
                <span key={item} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: rgb[i * 2] }} />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#2979FF]/10 blur-[130px]" />
        <div className="relative mx-auto grid max-w-[1480px] gap-12 px-5 md:px-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <span className="eyebrow">THE HAMIX STANDARD</span>
            <h2 className="mt-7 text-4xl font-black leading-[1.5] md:text-6xl">
              یک فضای متفاوت.
              <br />
              <span className="rgb-text">یک سطح بالاتر.</span>
            </h2>
          </div>
          <div className="max-w-[530px] lg:mr-auto">
            <p className="text-sm leading-9 text-gray-400">
              HAMIX برای کسانی ساخته شده که از یک تجربه معمولی راضی نمی‌شن.
              فضایی با طراحی مدرن، تجهیزات حرفه‌ای و حال‌وهوایی که از لحظه ورود حسش می‌کنی.
            </p>
            <div className="mt-8 grid grid-cols-3 border-t border-white/10 pt-7">
              <div>
                <div className="latin text-3xl font-black">RGB<span className="text-[#00E5FF]">+</span></div>
                <div className="mt-2 text-[9px] tracking-wider text-gray-500">LIGHT EXPERIENCE</div>
              </div>
              <div>
                <div className="latin text-3xl font-black">PRO<span className="text-[#FF2D75]">.</span></div>
                <div className="mt-2 text-[9px] tracking-wider text-gray-500">GAMING GEAR</div>
              </div>
              <div>
                <div className="latin text-3xl font-black">NEXT<span className="text-[#B6FF00]">.</span></div>
                <div className="mt-2 text-[9px] tracking-wider text-gray-500">LEVEL DESIGN</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative scroll-mt-28 overflow-hidden border-y border-white/10 bg-[#0C0E14] py-28 md:py-36">
        <div className="absolute -left-32 top-10 h-[400px] w-[400px] rounded-full bg-[#A855F7]/10 blur-[130px]" />
        <div className="relative mx-auto max-w-[1480px] px-5 md:px-10">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">BUILT FOR THE EXPERIENCE</span>
              <h2 className="mt-6 text-4xl font-black md:text-6xl">جزئیات، تفاوت می‌سازن.</h2>
            </div>
            <p className="max-w-[350px] text-sm leading-8 text-gray-500">
              هر چیزی که برای یک تجربه گیمینگ بهتر نیاز داری، در طراحی HAMIX دیده شده.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {features.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: .2 }}
                  transition={{ delay: i * .12 }}
                  className="group relative min-h-[340px] overflow-hidden rounded-[26px] border border-white/10 bg-[#11141D] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-white/25 md:p-9"
                >
                  <div
                    className="absolute -left-16 -top-16 h-52 w-52 rounded-full opacity-10 blur-[80px] transition-opacity group-hover:opacity-40"
                    style={{ background: item.color }}
                  />
                  <div className="relative flex items-start justify-between">
                    <div>
                      <span className="latin text-[11px] font-bold tracking-[.3em]" style={{ color: item.color }}>
                        {item.number} / {item.title}
                      </span>
                      <div className="mt-3 text-[9px] tracking-[.2em] text-gray-600">{item.tag}</div>
                    </div>
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 transition-all group-hover:scale-110"
                      style={{ color: item.color, background: `${item.color}12` }}
                    >
                      <Icon size={25} />
                    </div>
                  </div>
                  <div className="relative mt-20">
                    <h3 className="text-2xl font-black">{item.fa}</h3>
                    <p className="mt-4 max-w-[300px] text-xs leading-8 text-gray-500">{item.text}</p>
                  </div>
                  <div className="absolute bottom-0 right-0 h-[2px] w-0 transition-all duration-700 group-hover:w-full" style={{ background: item.color }} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ARENA GALLERY */}
      <section id="arena" className="relative scroll-mt-28 py-28 md:py-36">
        <div className="mx-auto max-w-[1480px] px-5 md:px-10">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">STEP INSIDE</span>
              <h2 className="mt-6 text-4xl font-black md:text-6xl">
                فضای بازی، <span className="rgb-text">فضای تو.</span>
              </h2>
            </div>
            <p className="max-w-[340px] text-sm leading-8 text-gray-500">
              یک نگاه نزدیک‌تر به دنیایی که برای تجربه بهتر طراحی شده.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative min-h-[480px] overflow-hidden rounded-[28px] bg-[#141722] md:col-span-8"
            >
              <img
                src={photos.arena}
                alt="محیط گیمینگ با نورپردازی رنگی"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
              <div className="absolute right-7 top-7 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[9px] font-bold tracking-[.2em] backdrop-blur-md">
                THE ARENA
              </div>
              <div className="absolute bottom-8 right-8">
                <div className="latin text-[10px] tracking-[.3em] text-[#00E5FF]">YOUR NEW PLAYGROUND</div>
                <h3 className="mt-3 text-3xl font-black">جایی برای فراتر رفتن</h3>
              </div>
              <div className="absolute bottom-8 left-8 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-black/20 backdrop-blur-md transition-all group-hover:border-[#00E5FF] group-hover:bg-[#00E5FF]/20">
                <ArrowUpLeft size={19} />
              </div>
            </motion.div>

            <div className="grid gap-4 md:col-span-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group relative min-h-[230px] overflow-hidden rounded-[28px] bg-[#141722]"
              >
                <img
                  src={photos.pc}
                  alt="ستاپ گیمینگ با نورهای رنگی"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                <div className="absolute bottom-6 right-6">
                  <span className="latin text-[9px] tracking-[.3em] text-[#FF2D75]">HARDWARE</span>
                  <h3 className="mt-2 text-xl font-black">قدرت در جزئیات</h3>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: .12 }}
                className="group relative min-h-[230px] overflow-hidden rounded-[28px] bg-[#141722]"
              >
                <img
                  src={photos.detail}
                  alt="جزئیات تجهیزات گیمینگ"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                <div className="absolute bottom-6 right-6">
                  <span className="latin text-[9px] tracking-[.3em] text-[#B6FF00]">DETAILS</span>
                  <h3 className="mt-2 text-xl font-black">هر حرکت، دقیق‌تر</h3>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>


<section className="relative overflow-hidden border-y border-white/[0.07] bg-[#08090D] py-24 md:py-32">
  <div className="mx-auto max-w-[1480px] px-5 md:px-10">

    <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
      <div>
        <span className="eyebrow">INSIDE HAMIX</span>
        <h2 className="mt-6 text-4xl font-black leading-[1.4] md:text-6xl">
          فقط بازی نیست،
          <br />
          <span className="text-white/35">یه فضای متفاوت.</span>
        </h2>
      </div>

      <p className="max-w-sm text-sm leading-8 text-gray-400">
        از نورپردازی محیط تا جزئیات هر ستاپ؛ همه‌چیز برای ساختن یک تجربه
        متفاوت از بازی طراحی شده.
      </p>
    </div>

    <div className="grid gap-5 lg:grid-cols-12">

      {/* Main Visual */}
      <div className="group relative min-h-[420px] overflow-hidden rounded-[30px] border border-white/10 lg:col-span-8 lg:min-h-[570px]">
        <img
          src="https://images.pexels.com/photos/33888375/pexels-photo-33888375/free-photo-of-rgb-gaming-setup-with-dual-monitors-and-pc.jpeg?auto=compress&cs=tinysrgb&w=2000"
          alt="فضای گیمینگ با ستاپ RGB"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/10" />

        <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-4 py-2 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#00E676]" />
          <span className="text-[9px] font-bold tracking-[0.2em] text-white">
            THE HAMIX ATMOSPHERE
          </span>
        </div>

        <div className="absolute bottom-7 left-7 right-7 flex flex-col justify-between gap-5 md:bottom-10 md:left-10 md:right-10 md:flex-row md:items-end">
          <div>
            <span className="text-[10px] font-bold tracking-[0.25em] text-white/50">
              MORE THAN GAMING
            </span>
            <h3 className="mt-3 text-3xl font-black text-white md:text-5xl">
              FEEL THE DIFFERENCE.
            </h3>
          </div>

          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:bg-white group-hover:text-black">
            <ArrowUpLeft size={21} />
          </span>
        </div>
      </div>

      {/* Side Content */}
      <div className="flex flex-col gap-5 lg:col-span-4">

        <div className="relative flex-1 overflow-hidden rounded-[30px] border border-white/10 bg-[#121319] p-7 md:p-9">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#A855F7]/10 blur-[70px]" />

          <div className="relative">
            <span className="text-[10px] font-bold tracking-[0.25em] text-white/35">
              01 / ATMOSPHERE
            </span>

            <h3 className="mt-12 text-3xl font-black text-white">
              نور، رنگ،
              <br />
              <span className="text-white/35">شخصیت.</span>
            </h3>

            <p className="mt-5 text-sm leading-8 text-gray-400">
              نورپردازی RGB در کنار طراحی تاریک محیط، فضای مخصوص خودش رو می‌سازه.
            </p>

            <div className="mt-9 flex gap-2">
              {["#FF1744", "#FF9100", "#EFFF00", "#00E676", "#00E5FF", "#A855F7"].map((color) => (
                <span
                  key={color}
                  className="h-2 flex-1 rounded-full"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="group relative min-h-[220px] overflow-hidden rounded-[30px] border border-white/10">
          <img
            src="https://images.pexels.com/photos/4317157/pexels-photo-4317157.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="محیط و تجهیزات گیمینگ"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6">
            <span className="text-[9px] font-bold tracking-[0.25em] text-white/50">
              02 / THE SETUP
            </span>
            <h3 className="mt-2 text-2xl font-black text-white">
              BUILT FOR GAMERS.
            </h3>
          </div>
        </div>

      </div>
    </div>

    {/* Bottom Statement */}
    <div className="mt-8 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 md:flex-row md:items-center">
      <p className="text-xs tracking-wide text-white/35">
        HAMIX — A DIFFERENT KIND OF GAMING EXPERIENCE
      </p>

      <button
        onClick={() => book()}
        className="group flex items-center gap-4 self-start rounded-full border border-white/20 px-6 py-4 text-xs font-bold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
      >
        تجربه فضای HAMIX
        <ArrowUpLeft
          size={16}
          className="transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1"
        />
      </button>
    </div>

  </div>
</section>

      {/* PRICING */}
      <section id="booking" className="relative overflow-hidden bg-[#08090D] py-24 md:py-32">
  <div className="mx-auto max-w-7xl px-5 md:px-10">

    <div className="mb-14 flex flex-col justify-between gap-7 md:mb-16 md:flex-row md:items-end">
      <div>
        <div className="mb-5 flex items-center gap-3 text-[10px] font-bold tracking-[0.3em] text-white/40">
          <span className="h-px w-8 bg-white/30" />
          CHOOSE YOUR SESSION
        </div>

        <h2 className="text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
          سانس خودت رو
          <br />
          <span className="text-white/35">انتخاب کن.</span>
        </h2>
      </div>

      <p className="max-w-xs text-sm leading-8 text-white/40">
        زمان مناسب خودت رو انتخاب کن و برای تجربه‌ای متفاوت آماده شو.
      </p>
    </div>

    <div className="grid gap-5 md:grid-cols-3">

      {[
        {
          id: "STARTER",
          number: "01",
          hours: "01",
          title: "STARTER",
          description: "برای یک شروع هیجان‌انگیز",
          detail: "QUICK SESSION",
        },
        {
          id: "PRO",
          number: "02",
          hours: "03",
          title: "PRO",
          description: "زمان بیشتر، تجربه عمیق‌تر",
          detail: "MOST POPULAR",
        },
        {
          id: "ULTIMATE",
          number: "03",
          hours: "05",
          title: "ULTIMATE",
          description: "برای تجربه بدون عجله",
          detail: "FULL EXPERIENCE",
        },
      ].map((plan) => {
        const active = selectedPlan === plan.id;

        return (
          <button
            key={plan.id}
            type="button"
            onClick={() => setSelectedPlan(plan.id)}
            className={`group relative overflow-hidden rounded-[28px] border p-7 text-left transition-all duration-500 md:p-9 ${
              active
                ? "border-white/50 bg-[#25262B]"
                : "border-white/[0.09] bg-[#111216] hover:-translate-y-1 hover:border-white/25 hover:bg-[#191A1F]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-[0.25em] text-white/30">
                {plan.number} / 03
              </span>

              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm transition-all ${
                  active
                    ? "border-white bg-white text-black"
                    : "border-white/15 text-white/50 group-hover:border-white/40 group-hover:text-white"
                }`}
              >
                {active ? "✓" : "↗"}
              </span>
            </div>

            <div className="my-14">
              <div className="mb-3 text-[9px] font-bold tracking-[0.25em] text-white/30">
                {plan.detail}
              </div>

              <h3 className="text-3xl font-black tracking-tight text-white md:text-4xl">
                {plan.title}
              </h3>

              <p className="mt-3 text-sm text-white/40">
                {plan.description}
              </p>
            </div>

            <div className="flex items-end justify-between border-t border-white/10 pt-6">
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-black tracking-tighter text-white">
                  {plan.hours}
                </span>
                <span className="text-sm text-white/40">ساعت</span>
              </div>

              <span className="text-[10px] font-bold tracking-widest text-white/40">
                {active ? "SELECTED" : "CHOOSE"}
              </span>
            </div>

            {active && (
              <div className="absolute inset-x-8 bottom-0 h-[2px] rounded-full bg-white/70" />
            )}
          </button>
        );
      })}
    </div>

    <div className="mt-8 flex flex-col justify-between gap-5 rounded-[24px] border border-white/[0.08] bg-[#111216] p-6 md:flex-row md:items-center md:px-8">
      <div>
        <p className="text-sm font-bold text-white">
          {selectedPlan
            ? `سانس ${selectedPlan} انتخاب شده`
            : "هنوز سانسی انتخاب نکردی"}
        </p>
        <p className="mt-2 text-xs text-white/35">
          {selectedPlan
            ? "برای ادامه، روی دکمه ثبت رزرو کلیک کن."
            : "یکی از سانس‌ها رو انتخاب کن تا ادامه بدیم."}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setBookingOpen(true)}
        disabled={!selectedPlan}
        className="flex items-center justify-center gap-6 rounded-full bg-white px-8 py-4 text-xs font-black text-black transition-all duration-300 hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-30"
      >
        ادامه و ثبت رزرو
        <span className="text-lg">←</span>
      </button>
    </div>

  </div>
</section>

      {/* CTA */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#0C0E14] py-28 md:py-40">
        <div className="absolute inset-0 rgb-line opacity-[.07] blur-[100px]" />
        <div className="noise absolute inset-0" />
        <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#FF1744]/10 blur-[120px]" />
        <div className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-[#00E5FF]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-[1100px] px-5 text-center">
          <span className="eyebrow">IT'S YOUR TURN</span>
          <h2 className="latin mt-9 text-[clamp(5rem,15vw,12rem)] font-black leading-[.75] tracking-[-.11em]">
            READY<span className="rgb-text">?</span>
            <br />
            <span className="text-white">LET'S</span>
            <br />
            <span className="rgb-text">PLAY.</span>
          </h2>
          <p className="mx-auto mt-10 max-w-[430px] text-sm leading-8 text-gray-400">
            وقتشه تجربه‌ای متفاوت رو شروع کنی. سانس خودت رو انتخاب کن و وارد دنیای HAMIX شو.
          </p>
          <button
            onClick={() => book()}
            className="mx-auto mt-9 flex items-center gap-5 rounded-xl bg-white px-8 py-5 text-sm font-black text-black transition-all hover:bg-[#00E5FF]"
          >
            رزرو تجربه <ArrowUpLeft size={18} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="scroll-mt-28 bg-[#07080C]">
        <div className="mx-auto max-w-[1480px] px-5 pb-8 pt-16 md:px-10">
          <div className="grid gap-12 md:grid-cols-[1.2fr_.8fr_.8fr]">
            <div>
              <div className="latin text-6xl font-black tracking-[-.11em]">
                HAMIX<span className="rgb-text">.</span>
              </div>
              <div className="latin mt-2 text-[9px] font-bold tracking-[.4em] text-gray-500">
                GAMING ARENA
              </div>
              <p className="mt-7 max-w-[330px] text-xs leading-8 text-gray-500">
                بازی رو زندگی کن. تجربه‌ای متفاوت، فضایی حرفه‌ای و لحظه‌هایی فراتر از انتظار.
              </p>
            </div>

            <div>
              <h4 className="mb-6 text-sm font-black">دسترسی سریع</h4>
              <div className="flex flex-col gap-4 text-xs text-gray-500">
                {navItems.map(([label, id]) => (
                  <button
                    key={id}
                    onClick={() => go(id)}
                    className="w-fit transition-colors hover:text-white"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-6 text-sm font-black">اطلاعات مجموعه</h4>
              <div className="flex flex-col gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-3">
                  <Clock3 size={15} className="text-[#00E5FF]" />
                  ساعات فعالیت: به‌زودی
                </div>
                <div className="flex items-center gap-3">
                  <Users size={15} className="text-[#FF2D75]" />
                  رزرو گروهی: به‌زودی
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck size={15} className="text-[#B6FF00]" />
                  پشتیبانی مجموعه
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-[10px] text-gray-600 sm:flex-row">
            <span className="latin tracking-widest">© 2026 HAMIX. ALL RIGHTS RESERVED.</span>
            <span className="latin tracking-widest">POWERED BY RGB.</span>
          </div>
        </div>
      </footer>

  {/* BOOKING MODAL */}
<AnimatePresence>
  {bookingOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setBookingOpen(false)}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-[540px] overflow-hidden rounded-[30px] border border-white/[0.09] bg-[#111216] shadow-2xl"
      >
        {/* Header */}
        <div className="relative border-b border-white/[0.08] px-7 pb-7 pt-8 md:px-10 md:pt-10">
          <button
            type="button"
            onClick={() => setBookingOpen(false)}
            aria-label="بستن فرم"
            className="absolute left-7 top-7 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>

          <span className="text-[10px] font-bold tracking-[0.3em] text-white/35">
            HAMIX / RESERVATION
          </span>

          <h3 className="mt-7 text-3xl font-black tracking-tight text-white md:text-4xl">
            وقتشه بازی رو
            <br />
            <span className="text-white/35">شروع کنی.</span>
          </h3>

          <p className="mt-4 text-xs leading-7 text-white/40">
            اطلاعاتت رو وارد کن تا درخواست رزروت آماده بشه.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={submitBooking} className="space-y-5 px-7 py-7 md:px-10 md:py-9">

          <div>
            <label className="mb-2.5 block text-xs font-medium text-white/60">
              نام و نام خانوادگی
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="نام خودت رو وارد کن"
              className="w-full rounded-2xl border border-white/[0.09] bg-[#191A20] px-5 py-4 text-sm text-white outline-none transition-all placeholder:text-white/20 focus:border-white/35 focus:bg-[#1D1E25]"
            />
          </div>

          <div>
            <label className="mb-2.5 block text-xs font-medium text-white/60">
              شماره تماس
            </label>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              dir="ltr"
              placeholder="09xxxxxxxxx"
              className="w-full rounded-2xl border border-white/[0.09] bg-[#191A20] px-5 py-4 text-left text-sm text-white outline-none transition-all placeholder:text-white/20 focus:border-white/35 focus:bg-[#1D1E25]"
            />
          </div>

          <div>
            <label className="mb-2.5 block text-xs font-medium text-white/60">
              سانس انتخابی
            </label>
            <select
              value={activePlan}
              onChange={(e) => setActivePlan(e.target.value)}
              className="w-full rounded-2xl border border-white/[0.09] bg-[#191A20] px-5 py-4 text-sm text-white outline-none transition-all focus:border-white/35"
            >
              {plans.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.title} - {p.duration}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-2.5 block text-xs font-medium text-white/60">
                تاریخ رزرو
              </label>
              <input
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full min-w-0 rounded-2xl border border-white/[0.09] bg-[#191A20] px-3 py-4 text-xs text-white outline-none transition-all focus:border-white/35"
              />
            </div>

            <div>
              <label className="mb-2.5 block text-xs font-medium text-white/60">
                ساعت پیشنهادی
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-2xl border border-white/[0.09] bg-[#191A20] px-3 py-4 text-xs text-white outline-none transition-all focus:border-white/35"
              >
                {["10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {message && (
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-xs leading-7 text-white/75">
              {message}
            </div>
          )}

          <button
            type="submit"
            className="group flex w-full items-center justify-between rounded-full bg-white px-6 py-5 text-sm font-black text-black transition-all duration-300 hover:bg-white/85"
          >
            <span>ثبت درخواست رزرو</span>
            <ArrowUpLeft
              size={19}
              className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
            />
          </button>

          <p className="text-center text-[10px] leading-6 text-white/25">
            این فرم فعلاً نمایشی است و هنوز به سیستم رزرو واقعی متصل نیست.
          </p>
        </form>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </main>
  );
}
