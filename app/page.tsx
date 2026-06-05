"use client";

import { useState, useEffect, useRef } from "react";
import {
  Moon,
  Sun,
  Menu,
  X,
  Heart,
  Gem,
  Sparkles,
  MapPin,
  QrCode,
  MessageCircle,
  Send,
  Share2,
  Music,
  Mail,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

// ============================================================
// TRANSLATION SYSTEM DICTIONARY
// ============================================================
const TRANSLATIONS = {
  en: {
    loaderMono: "A & P",
    togetherWithFamilies: "Together with their families",
    name1: "A Sarkar",
    name2: "P Roy",
    tagline: "Two souls, one beautiful journey begins…",
    date: "24 · July · 2026",
    confirmAttendance: "Confirm Attendance",
    viewInvitation: "View Invitation",
    scroll: "Scroll",
    daysUntilForever: "Days Until Forever",
    countingDown: "Counting Down…",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    saveTheDate: "Save the Date",
    celebrationEvents: "Celebration Events",
    theWedding: "The Wedding",
    weddingDate: "Friday, 24 July 2026",
    reception: "Reception",
    receptionDate: "Sunday, 26 July 2026",
    timeLabel: "Time:",
    venueLabel: "Venue:",
    dressCodeLabel: "Dress Code:",
    timeWedding: "11:00 AM onwards",
    venueWedding: "Orchid Banquets, 12, Park Street, Kolkata",
    dressWedding: "Traditional / Formal",
    timeReception: "7:00 PM onwards",
    venueReception: "Royal Pavilion, 45, Salt Lake Bypass, Kolkata",
    dressReception: "Festive / Semi-formal",
    getDirections: "Get Directions",
    showQRCode: "Show QR Code",
    hideQRCode: "Hide QR Code",
    ourStory: "Our Story",
    photoGallery: "Photo Gallery",
    caption1: "Where it all began…",
    caption2: "Every moment together…",
    caption3: "A love story for the ages…",
    caption4: "Forever and always…",
    willYouJoinUs: "Will You Join Us?",
    rsvp: "RSVP",
    kindlyRespond: "Kindly respond by 10 July 2026",
    yourFullName: "Your Full Name",
    mobileNumber: "Mobile Number",
    numberOfGuests: "Number of Guests",
    attendance: "Attendance",
    joyfullyAttending: "Joyfully Attending",
    regretfullyDecline: "Regretfully Decline",
    sendRSVP: "Send RSVP",
    whatsappRSVP: "WhatsApp RSVP",
    thankYouSuccess: "Thank you! We can't wait to celebrate with you.",
    leaveYourLove: "Leave Your Love",
    guestbook: "Guestbook",
    yourNamePlaceholder: "Your name…",
    yourWishesPlaceholder: "Your wishes for the couple…",
    sendWish: "Send",
    noWishesYet: "No wishes yet. Be the first to wish!",
    digitalCardVerse: "Together with the blessings of their families,\njoyfully request the pleasure of your company\nto celebrate their marriage.",
    viewDigitalCard: "View Digital Card",
    shareInvitation: "Share Invitation",
    toggleMusic: "Toggle Music",
    twoHeartsUnited: "Two hearts united, a lifetime of love awaits.\nThank you for being part of our story.",
    copyright: "© 2026 A Sarkar & P Roy · Made with Love",
    copiedToClipboard: "Invitation link copied to clipboard!"
  },
  bn: {
    loaderMono: "এ ও পি",
    togetherWithFamilies: "তাঁদের পরিবারের সাথে",
    name1: "এ সরকার",
    name2: "পি রায়",
    tagline: "দুটি আত্মা, একটি সুন্দর যাত্রার শুরু…",
    date: "২৪ · জুলাই · ২০২৬",
    confirmAttendance: "উপস্থিতি নিশ্চিত করুন",
    viewInvitation: "নিমন্ত্রণ দেখুন",
    scroll: "স্ক্রল করুন",
    daysUntilForever: "চিরকালের আগের দিনগুলো",
    countingDown: "গণনা চলছে…",
    days: "দিন",
    hours: "ঘণ্টা",
    minutes: "মিনিট",
    seconds: "সেকেন্ড",
    saveTheDate: "তারিখ সংরক্ষণ করুন",
    celebrationEvents: "উদযাপন অনুষ্ঠান",
    theWedding: "বিবাহ অনুষ্ঠান",
    weddingDate: "শুক্রবার, ২৪ জুলাই ২০২৬",
    reception: "বিবাহ সংবর্ধনা",
    receptionDate: "রবিবার, ২৬ জুলাই ২০২৬",
    timeLabel: "সময়:",
    venueLabel: "স্থান:",
    dressCodeLabel: "পোশাক কোড:",
    timeWedding: "সকাল ১১:০০ থেকে",
    venueWedding: "অরকিড ব্যাঙ্কুয়েটস, ১২, পার্ক স্ট্রিট, কলকাতা",
    dressWedding: "ঐতিহ্যবাহী / আনুষ্ঠানিক",
    timeReception: "সন্ধ্যা ৭:০০ থেকে",
    venueReception: "রয়্যাল প্যাভিলিয়ন, ৪৫, সল্টলেক বাইপাস, কলকাতা",
    dressReception: "উৎসবমুখর / আধা-আনুষ্ঠানিক",
    getDirections: "দিকনির্দেশনা পান",
    showQRCode: "QR কোড দেখুন",
    hideQRCode: "QR কোড বন্ধ করুন",
    ourStory: "আমাদের গল্প",
    photoGallery: "ফটো গ্যালারি",
    caption1: "যেখান থেকে সব শুরু হয়েছিল…",
    caption2: "একসাথে প্রতিটি মুহূর্ত…",
    caption3: "যুগের জন্য একটি প্রেমের গল্প…",
    caption4: "চিরকাল এবং সবসময়…",
    willYouJoinUs: "আপনি কি আমাদের সাথে যোগ দেবেন?",
    rsvp: "উপস্থিতি নিশ্চিত করুন",
    kindlyRespond: "১০ জুলাই ২০২৬ এর মধ্যে জানান",
    yourFullName: "আপনার পুরো নাম",
    mobileNumber: "মোবাইল নম্বর",
    numberOfGuests: "অতিথির সংখ্যা",
    attendance: "উপস্থিতি",
    joyfullyAttending: "আনন্দের সাথে আসব",
    regretfullyDecline: "দুঃখের সাথে পারব না",
    sendRSVP: "RSVP পাঠান",
    whatsappRSVP: "WhatsApp RSVP",
    thankYouSuccess: "ধন্যবাদ! আমরা আপনার সাথে উদযাপন করার অপেক্ষায় আছি।",
    leaveYourLove: "আপনার ভালোবাসা রেখে যান",
    guestbook: "অতিথি বই",
    yourNamePlaceholder: "আপনার নাম…",
    yourWishesPlaceholder: "দম্পতির জন্য আপনার শুভকামনা…",
    sendWish: "পাঠান",
    noWishesYet: "এখনও কোনো শুভেচ্ছা নেই। প্রথম শুভেচ্ছা জানান!",
    digitalCardVerse: "তাঁদের পরিবারের আশীর্বাদ সহ,\nআনন্দের সাথে আপনাকে তাঁদের বিবাহ অনুষ্ঠানে\nআমন্ত্রণ জানাচ্ছেন।",
    viewDigitalCard: "ডিজিটাল কার্ড দেখুন",
    shareInvitation: "লিঙ্ক শেয়ার করুন",
    toggleMusic: "মিউজিক চালান/বন্ধ করুন",
    twoHeartsUnited: "দুটি হৃদয় একত্রিত, ভালোবাসার এক জীবন অপেক্ষা করছে।\nআমাদের গল্পের অংশ হওয়ার জন্য ধন্যবাদ।",
    copyright: "© ২০২৬ এ সরকার এবং পি রায় · ভালোবাসা দিয়ে তৈরি",
    copiedToClipboard: "নিমন্ত্রণ লিংক ক্লিপবোর্ডে কপি করা হয়েছে!"
  }
};

// ============================================================
// IMAGE SLIDESHOW LIST
// ============================================================
const SLIDES = [
  {
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&auto=format&fit=crop",
    captionKey: "caption1" as const,
  },
  {
    url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=900&auto=format&fit=crop",
    captionKey: "caption2" as const,
  },
  {
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&auto=format&fit=crop",
    captionKey: "caption3" as const,
  },
  {
    url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900&auto=format&fit=crop",
    captionKey: "caption4" as const,
  },
];

// ============================================================
// MAIN PAGE COMPONENT
// ============================================================
export default function Home() {
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Music State
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Digital Modal
  const [digitalCardOpen, setDigitalCardOpen] = useState(false);

  // QR Codes State
  const [qrOpen, setQrOpen] = useState<{ [key: string]: boolean }>({
    qr1: false,
    qr2: false,
  });

  // Countdown State
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  // Gallery Slide State
  const [currentSlide, setCurrentSlide] = useState(0);

  // RSVP Form States
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpMobile, setRsvpMobile] = useState("");
  const [rsvpGuests, setRsvpGuests] = useState("1");
  const [rsvpAttendance, setRsvpAttendance] = useState("yes");
  const [rsvpSuccess, setRsvpSuccess] = useState(false);

  // Guestbook States
  const [wishName, setWishName] = useState("");
  const [wishText, setWishText] = useState("");
  const [wishes, setWishes] = useState<
    Array<{ name: string; text: string; time: string }>
  >([]);

  // Local helper for translation
  const t = (key: keyof typeof TRANSLATIONS.en) => {
    return TRANSLATIONS[lang][key];
  };

  // 1. Loading screen timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  // 2. Sync layout attributes for data-lang and data-theme
  useEffect(() => {
    document.documentElement.setAttribute("data-lang", lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // 3. Scroll observer for entrance animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".entrance");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [loading]); // Re-observe once loading finishes and DOM renders

  // 4. Countdown Timer logic
  useEffect(() => {
    const targetDate = new Date("2026-07-24T11:00:00").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({
        days: d.toString().padStart(2, "0"),
        hours: h.toString().padStart(2, "0"),
        minutes: m.toString().padStart(2, "0"),
        seconds: s.toString().padStart(2, "0"),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // 5. Slideshow Auto-play logic
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(slideInterval);
  }, []);

  // 6. Load wishes from LocalStorage on mount
  useEffect(() => {
    const savedWishes = localStorage.getItem("wedding_wishes");
    if (savedWishes) {
      try {
        setWishes(JSON.parse(savedWishes));
      } catch (e) {
        console.error("Failed to parse wishes", e);
      }
    }
  }, []);

  // 7. HTML5 Canvas Cherry/Rose Petals animation
  useEffect(() => {
    const canvas = document.getElementById("petals-canvas") as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const numPetals = 22;
    const petals: Array<{
      x: number;
      y: number;
      r: number;
      d: number;
      opacity: number;
      rotation: number;
      rotationSpeed: number;
      xSpeed: number;
      ySpeed: number;
    }> = [];

    for (let i = 0; i < numPetals; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        r: Math.random() * 8 + 6,
        d: Math.random() * 40 + 20,
        opacity: Math.random() * 0.4 + 0.35,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 1.5 - 0.75,
        xSpeed: Math.random() * 1.2 - 0.4,
        ySpeed: Math.random() * 1.1 + 0.7,
      });
    }

    const drawPetals = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < numPetals; i++) {
        const p = petals[i];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.7, 0, 0, 2 * Math.PI);

        const grad = ctx.createLinearGradient(-p.r, 0, p.r, 0);
        grad.addColorStop(0, `rgba(212, 118, 138, ${p.opacity})`);
        grad.addColorStop(1, `rgba(240, 184, 197, ${p.opacity})`);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();

        p.y += p.ySpeed;
        p.x += p.xSpeed + Math.sin(p.y / p.d) * 0.3;
        p.rotation += p.rotationSpeed;

        if (p.y > height) {
          p.y = -20;
          p.x = Math.random() * width;
          p.opacity = Math.random() * 0.4 + 0.35;
        }
        if (p.x > width) {
          p.x = -10;
        } else if (p.x < -10) {
          p.x = width;
        }
      }
      animationFrameId = requestAnimationFrame(drawPetals);
    };

    drawPetals();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [loading]);

  // Handle music toggle
  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch((err) => {
        console.log("Audio play blocked by browser policies", err);
      });
      setIsPlaying(true);
    }
  };

  // Switch slides
  const changeSlide = (offset: number) => {
    setCurrentSlide((prev) => {
      let next = prev + offset;
      if (next < 0) next = SLIDES.length - 1;
      if (next >= SLIDES.length) next = 0;
      return next;
    });
  };

  // Toggle QR Codes
  const toggleQR = (qrKey: string) => {
    setQrOpen((prev) => ({
      ...prev,
      [qrKey]: !prev[qrKey],
    }));
  };

  // Handle RSVP Submit
  const handleSubmitRSVP = () => {
    if (!rsvpName.trim()) {
      alert(lang === "en" ? "Please enter your name" : "অনুগ্রহ করে আপনার নাম লিখুন");
      return;
    }
    setRsvpSuccess(true);
  };

  // Handle WhatsApp RSVP Redirect
  const handleWhatsappRSVP = () => {
    if (!rsvpName.trim()) {
      alert(lang === "en" ? "Please enter your name" : "অনুগ্রহ করে আপনার নাম লিখুন");
      return;
    }

    const attendanceText =
      rsvpAttendance === "yes"
        ? lang === "en"
          ? "Joyfully Attending"
          : "আনন্দের সাথে আসব"
        : lang === "en"
        ? "Regretfully Decline"
          : "দুঃখের সাথে পারব না";

    const text =
      lang === "en"
        ? `Hello! I would like to send my RSVP.\n\nName: ${rsvpName}\nMobile: ${rsvpMobile || "N/A"}\nGuests: ${rsvpGuests}\nAttendance: ${attendanceText}`
        : `নমস্কার! আমি আমার RSVP পাঠাতে চাই।\n\nনাম: ${rsvpName}\nমোবাইল: ${rsvpMobile || "নেই"}\nঅতিথির সংখ্যা: ${rsvpGuests}\nউপস্থিতি: ${attendanceText}`;

    const phoneNumber = "919876543210"; // Placeholder phone number
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
  };

  // Handle guestbook submission
  const handleAddWish = () => {
    if (!wishName.trim() || !wishText.trim()) {
      alert(
        lang === "en"
          ? "Please fill in both your name and wishes"
          : "অনুগ্রহ করে নাম এবং শুভেচ্ছা দুটিই পূরণ করুন"
      );
      return;
    }

    const timeString = new Date().toLocaleDateString(lang === "en" ? "en-US" : "bn-BD", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

    const newWish = {
      name: wishName,
      text: wishText,
      time: timeString,
    };

    const updatedWishes = [newWish, ...wishes];
    setWishes(updatedWishes);
    localStorage.setItem("wedding_wishes", JSON.stringify(updatedWishes));

    setWishName("");
    setWishText("");
  };

  // Share invitation
  const shareInvitation = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: t("name1") + " & " + t("name2") + " Wedding Invitation",
          text: t("tagline"),
          url: window.location.href,
        });
      } catch (err) {
        console.log(err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert(t("copiedToClipboard"));
    }
  };

  // Helper to scroll to element
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* ============================================================
           LOADING SCREEN
      ============================================================ */}
      <div id="loading-screen" className={!loading ? "hidden" : ""}>
        <div className="loader-monogram">{t("loaderMono")}</div>
        <div className="loader-bar"></div>
      </div>

      {/* ============================================================
           PETALS CANVAS
      ============================================================ */}
      <canvas id="petals-canvas"></canvas>

      {/* ============================================================
           NAVBAR
      ============================================================ */}
      <nav id="navbar">
        <div className="nav-logo">{t("loaderMono")}</div>
        <ul className="nav-links">
          <li>
            <button onClick={() => scrollTo("events")}>{t("saveTheDate")}</button>
          </li>
          <li>
            <button onClick={() => scrollTo("gallery")}>{t("photoGallery")}</button>
          </li>
          <li>
            <button onClick={() => scrollTo("rsvp")}>{t("rsvp")}</button>
          </li>
          <li>
            <button onClick={() => scrollTo("guestbook")}>{t("guestbook")}</button>
          </li>
        </ul>
        <div className="nav-actions">
          <button
            className="lang-toggle"
            id="langToggle"
            title="Switch Language"
            onClick={() => setLang((prev) => (prev === "en" ? "bn" : "en"))}
          >
            {lang === "en" ? "বাং / EN" : "EN / বাং"}
          </button>
          <button
            className="nav-btn"
            id="themeToggle"
            title="Toggle Theme"
            onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          <button
            className="hamburger flex items-center justify-center"
            id="hamburger"
            aria-label="Menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[var(--gold)]" /> : <Menu className="w-6 h-6 text-[var(--gold)]" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`} id="mobileMenu">
        <button onClick={() => scrollTo("events")}>{t("saveTheDate")}</button>
        <button onClick={() => scrollTo("gallery")}>{t("photoGallery")}</button>
        <button onClick={() => scrollTo("rsvp")}>{t("rsvp")}</button>
        <button onClick={() => scrollTo("guestbook")}>{t("guestbook")}</button>
      </div>

      {/* ============================================================
           HERO
      ============================================================ */}
      <section id="hero">
        <p className="hero-flourish">{t("togetherWithFamilies")}</p>
        <div className="hero-names">
          <span id="name1">{t("name1")}</span>
          <span className="hero-ampersand">&amp;</span>
          <span id="name2">{t("name2")}</span>
        </div>
        <p className="hero-tagline">{t("tagline")}</p>
        <p className="hero-date">{t("date")}</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => scrollTo("rsvp")}>
            {t("confirmAttendance")}
          </button>
          <button className="btn-secondary" onClick={() => setDigitalCardOpen(true)}>
            {t("viewInvitation")}
          </button>
        </div>
        <div className="scroll-hint" onClick={() => scrollTo("countdown")}>
          {t("scroll")}
        </div>
      </section>

      {/* ============================================================
           COUNTDOWN
      ============================================================ */}
      <section id="countdown">
        <div className="countdown-wrap entrance">
          <p className="section-tag">{t("daysUntilForever")}</p>
          <h2 className="section-title">{t("countingDown")}</h2>
          <div className="divider">
            <span className="divider-icon">✦</span>
          </div>
          <div className="countdown-grid">
            <div className="count-box glass-card">
              <div className="count-num" id="cd-days">
                {timeLeft.days}
              </div>
              <div className="count-label">{t("days")}</div>
            </div>
            <div className="count-box glass-card">
              <div className="count-num" id="cd-hours">
                {timeLeft.hours}
              </div>
              <div className="count-label">{t("hours")}</div>
            </div>
            <div className="count-box glass-card">
              <div className="count-num" id="cd-mins">
                {timeLeft.minutes}
              </div>
              <div className="count-label">{t("minutes")}</div>
            </div>
            <div className="count-box glass-card">
              <div className="count-num" id="cd-secs">
                {timeLeft.seconds}
              </div>
              <div className="count-label">{t("seconds")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
           EVENTS
      ============================================================ */}
      <section id="events">
        <div className="events-header entrance">
          <p className="section-tag">{t("saveTheDate")}</p>
          <h2 className="section-title">{t("celebrationEvents")}</h2>
          <div className="divider">
            <span className="divider-icon">✦</span>
          </div>
        </div>
        <div className="events-grid">
          {/* Wedding */}
          <div className="event-card glass-card entrance">
            <div className="event-icon flex justify-center"><Gem className="w-10 h-10 text-[var(--gold)]" /></div>
            <h3 className="event-title">{t("theWedding")}</h3>
            <p className="event-date">{t("weddingDate")}</p>
            <p className="event-detail">
              <strong>{t("timeLabel")}</strong> <span>{t("timeWedding")}</span>
            </p>
            <p className="event-detail">
              <strong>{t("venueLabel")}</strong> <span>{t("venueWedding")}</span>
            </p>
            <p className="event-detail">
              <strong>{t("dressCodeLabel")}</strong> <span>{t("dressWedding")}</span>
            </p>
            <a
              href="https://maps.google.com/?q=Orchid+Banquets+Park+Street+Kolkata"
              target="_blank"
              rel="noopener noreferrer"
              className="map-btn inline-flex items-center gap-1"
            >
              <MapPin className="w-4 h-4" /> <span>{t("getDirections")}</span>
            </a>
            <div className="qr-section">
              <button className="qr-toggle inline-flex items-center gap-1" onClick={() => toggleQR("qr1")}>
                <QrCode className="w-4 h-4" /> <span>{qrOpen.qr1 ? t("hideQRCode") : t("showQRCode")}</span>
              </button>
              <div className={`qr-box ${qrOpen.qr1 ? "open" : ""}`} id="qr1">
                {qrOpen.qr1 && (
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://maps.google.com/?q=Orchid+Banquets+Park+Street+Kolkata"
                    alt="Wedding Venue Map QR"
                    width={150}
                    height={150}
                    loading="lazy"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Reception */}
          <div className="event-card glass-card entrance">
            <div className="event-icon flex justify-center"><Sparkles className="w-10 h-10 text-[var(--rose)] animate-pulse" /></div>
            <h3 className="event-title">{t("reception")}</h3>
            <p className="event-date">{t("receptionDate")}</p>
            <p className="event-detail">
              <strong>{t("timeLabel")}</strong> <span>{t("timeReception")}</span>
            </p>
            <p className="event-detail">
              <strong>{t("venueLabel")}</strong> <span>{t("venueReception")}</span>
            </p>
            <p className="event-detail">
              <strong>{t("dressCodeLabel")}</strong> <span>{t("dressReception")}</span>
            </p>
            <a
              href="https://maps.google.com/?q=Royal+Pavilion+Salt+Lake+Kolkata"
              target="_blank"
              rel="noopener noreferrer"
              className="map-btn inline-flex items-center gap-1"
            >
              <MapPin className="w-4 h-4" /> <span>{t("getDirections")}</span>
            </a>
            <div className="qr-section">
              <button className="qr-toggle inline-flex items-center gap-1" onClick={() => toggleQR("qr2")}>
                <QrCode className="w-4 h-4" /> <span>{qrOpen.qr2 ? t("hideQRCode") : t("showQRCode")}</span>
              </button>
              <div className={`qr-box ${qrOpen.qr2 ? "open" : ""}`} id="qr2">
                {qrOpen.qr2 && (
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://maps.google.com/?q=Royal+Pavilion+Salt+Lake+Kolkata"
                    alt="Reception Venue Map QR"
                    width={150}
                    height={150}
                    loading="lazy"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
           GALLERY / SLIDESHOW
      ============================================================ */}
      <section id="gallery">
        <div className="gallery-header entrance">
          <p className="section-tag">{t("ourStory")}</p>
          <h2 className="section-title">{t("photoGallery")}</h2>
          <div className="divider">
            <span className="divider-icon">✦</span>
          </div>
        </div>

        {/* Slideshow */}
        <div className="slideshow-wrap entrance">
          <div className="slideshow" id="slideshow">
            {SLIDES.map((slide, idx) => (
              <div
                key={idx}
                className={`slide ${idx === currentSlide ? "active" : ""}`}
              >
                <img src={slide.url} alt={`Couple photo ${idx + 1}`} loading="lazy" />
                <div className="slide-overlay">
                  <p className="slide-caption">{t(slide.captionKey)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="slide-controls">
            <button className="slide-btn flex items-center justify-center" onClick={() => changeSlide(-1)}>
              <ChevronLeft className="w-5 h-5 text-[var(--gold)]" />
            </button>
            <div className="slide-dots" id="slideDots">
              {SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  className={`dot ${idx === currentSlide ? "active" : ""}`}
                  onClick={() => setCurrentSlide(idx)}
                ></button>
              ))}
            </div>
            <button className="slide-btn flex items-center justify-center" onClick={() => changeSlide(1)}>
              <ChevronRight className="w-5 h-5 text-[var(--gold)]" />
            </button>
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className="gallery-grid entrance">
          {SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className="gallery-thumb"
              onClick={() => setCurrentSlide(idx)}
            >
              <img src={slide.url} alt={`Thumb ${idx + 1}`} loading="lazy" />
            </div>
          ))}
          {/* Supplementary thumbnails */}
          <div className="gallery-thumb" onClick={() => setCurrentSlide(0)}>
            <img
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&auto=format&fit=crop"
              alt="Gallery 5"
              loading="lazy"
            />
          </div>
          <div className="gallery-thumb" onClick={() => setCurrentSlide(1)}>
            <img
              src="https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=400&auto=format&fit=crop"
              alt="Gallery 6"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ============================================================
           RSVP
      ============================================================ */}
      <section id="rsvp">
        <div className="rsvp-header entrance">
          <p className="section-tag">{t("willYouJoinUs")}</p>
          <h2 className="section-title">{t("rsvp")}</h2>
          <div className="divider">
            <span className="divider-icon">✦</span>
          </div>
          <p style={{ fontSize: "0.88rem", color: "var(--text-light)", marginTop: "0.5rem" }}>
            {t("kindlyRespond")}
          </p>
        </div>

        {!rsvpSuccess ? (
          <div className="rsvp-form glass-card entrance" id="rsvpFormWrap">
            {/* Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="rsvpName">
                {t("yourFullName")}
              </label>
              <input
                className="form-input"
                type="text"
                id="rsvpName"
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder={lang === "en" ? "Enter your name" : "আপনার নাম লিখুন"}
                required
              />
            </div>
            {/* Mobile */}
            <div className="form-group">
              <label className="form-label" htmlFor="rsvpMobile">
                {t("mobileNumber")}
              </label>
              <input
                className="form-input"
                type="tel"
                id="rsvpMobile"
                value={rsvpMobile}
                onChange={(e) => setRsvpMobile(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            {/* Guests */}
            <div className="form-group">
              <label className="form-label" htmlFor="rsvpGuests">
                {t("numberOfGuests")}
              </label>
              <input
                className="form-input"
                type="number"
                id="rsvpGuests"
                min="1"
                max="10"
                value={rsvpGuests}
                onChange={(e) => setRsvpGuests(e.target.value)}
                placeholder="1"
              />
            </div>
            {/* Attendance */}
            <div className="form-group">
              <label className="form-label">{t("attendance")}</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="attendance"
                    value="yes"
                    checked={rsvpAttendance === "yes"}
                    onChange={() => setRsvpAttendance("yes")}
                  />
                  <span>{t("joyfullyAttending")}</span>
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="attendance"
                    value="no"
                    checked={rsvpAttendance === "no"}
                    onChange={() => setRsvpAttendance("no")}
                  />
                  <span>{t("regretfullyDecline")}</span>
                </label>
              </div>
            </div>
            <div className="rsvp-actions">
              <button className="btn-primary" onClick={handleSubmitRSVP}>
                {t("sendRSVP")}
              </button>
              <button className="whatsapp-btn inline-flex items-center gap-1" onClick={handleWhatsappRSVP}>
                <MessageCircle className="w-4 h-4" /> <span>{t("whatsappRSVP")}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="rsvp-success glass-card entrance visible" id="rsvpSuccess">
            <div className="flex justify-center mb-2">
              <Sparkles className="w-12 h-12 text-[var(--gold)] animate-pulse" />
            </div>
            <span>{t("thankYouSuccess")}</span>
          </div>
        )}
      </section>

      {/* ============================================================
           GUESTBOOK
      ============================================================ */}
      <section id="guestbook">
        <div className="guestbook-inner">
          <div className="guestbook-header entrance">
            <p className="section-tag">{t("leaveYourLove")}</p>
            <h2 className="section-title">{t("guestbook")}</h2>
            <div className="divider">
              <span className="divider-icon">✦</span>
            </div>
          </div>

          <div className="wish-form entrance">
            <textarea
              className="wish-input"
              id="wishName"
              placeholder={t("yourNamePlaceholder")}
              style={{ height: "44px", resize: "none", flex: "0 0 140px" }}
              value={wishName}
              onChange={(e) => setWishName(e.target.value)}
            ></textarea>
            <textarea
              className="wish-input"
              id="wishText"
              placeholder={t("yourWishesPlaceholder")}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
            ></textarea>
            <button className="wish-submit flex items-center justify-center gap-1.5" onClick={handleAddWish}>
              <span>{t("sendWish")}</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
          <div className="wishes-list">
            {wishes.length > 0 ? (
              wishes.map((wish, idx) => (
                <div key={idx} className="wish-card">
                  <div className="wish-name">{wish.name}</div>
                  <div className="wish-text">{wish.text}</div>
                  <div className="wish-time">{wish.time}</div>
                </div>
              ))
            ) : (
              <p
                style={{
                  textAlign: "center",
                  fontSize: "0.9rem",
                  color: "var(--text-light)",
                  fontStyle: "italic",
                }}
              >
                {t("noWishesYet")}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
           FOOTER
      ============================================================ */}
      <footer>
        <div className="footer-logo">{t("loaderMono")}</div>
        <p
          className="footer-verse"
          dangerouslySetInnerHTML={{ __html: t("twoHeartsUnited").replace(/\n/g, "<br>") }}
        ></p>
        <div className="divider" style={{ maxWidth: "300px", margin: "0 auto 1.5rem" }}>
          <span className="divider-icon">
            <Heart className="w-4 h-4 text-[var(--rose)] fill-[var(--rose)]" />
          </span>
        </div>
        <p className="footer-copy">{t("copyright")}</p>
      </footer>

      {/* ============================================================
           FLOATING BUTTONS
      ============================================================ */}
      <div className="floating-cluster">
        <button
          className="float-btn float-card-btn flex items-center justify-center"
          onClick={() => setDigitalCardOpen(true)}
          title={t("viewDigitalCard")}
        >
          <Mail className="w-5 h-5 text-white" />
        </button>
        <button className="float-btn float-share flex items-center justify-center" onClick={shareInvitation} title={t("shareInvitation")}>
          <Share2 className="w-5 h-5 text-white" />
        </button>
        <button
          className={`float-btn float-music flex items-center justify-center ${isPlaying ? "music-spin" : ""}`}
          id="musicBtn"
          onClick={toggleMusic}
          title={t("toggleMusic")}
        >
          <Music className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Background audio element */}
      <audio id="bgMusic" ref={audioRef} loop>
        <source src="/wedding-music.mp3" type="audio/mpeg" />
      </audio>

      {/* ============================================================
           DIGITAL CARD POPUP
      ============================================================ */}
      <div
        className={`popup-overlay ${digitalCardOpen ? "open" : ""}`}
        id="digitalCardPopup"
        onClick={(e) => {
          if (e.target === e.currentTarget) setDigitalCardOpen(false);
        }}
      >
        <div className="digital-card">
          <button className="card-close flex items-center justify-center" onClick={() => setDigitalCardOpen(false)}>
            <X className="w-4 h-4" />
          </button>
          <div className="card-ornament flex justify-center mb-1">
            <Sparkles className="w-8 h-8 text-[var(--gold)]" />
          </div>
          <div className="card-title">
            <span>{t("name1")}</span>
            <br />
            &amp;
            <br />
            <span>{t("name2")}</span>
          </div>
          <div className="divider" style={{ margin: "1rem 0" }}>
            <span className="divider-icon">✦</span>
          </div>
          <p
            className="card-verse"
            dangerouslySetInnerHTML={{ __html: t("digitalCardVerse").replace(/\n/g, "<br>") }}
          ></p>
          <div className="card-details">
            <div className="card-detail-item">
              <p className="card-detail-label">{t("theWedding")}</p>
              <p className="card-detail-val">24 July 2026</p>
            </div>
            <div className="card-detail-item">
              <p className="card-detail-label">{t("reception")}</p>
              <p className="card-detail-val">26 July 2026</p>
            </div>
          </div>
          <button
            className="btn-primary"
            style={{ width: "100%", marginTop: "1rem" }}
            onClick={() => {
              setDigitalCardOpen(false);
              scrollTo("rsvp");
            }}
          >
            {t("confirmAttendance")}
          </button>
        </div>
      </div>
    </>
  );
}
