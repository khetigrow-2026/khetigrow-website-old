import { useState, useEffect, useRef } from "react";

const COMPANY_INFO = {
  brandName: "KhetiGrow",
  supportEmail: "khetigrow@gmail.com",
  phone: "+91 9905252486",
  website: "khetigrow.in",
  lastUpdated: "24 June 2026",
};

const HERO_BG = "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=1200&q=80";

const TOC = [
  { id: "information-we-collect", label: "1. Information We Collect" },
  { id: "how-we-use", label: "2. How We Use Your Information" },
  { id: "sharing", label: "3. Sharing of Information" },
  { id: "security", label: "4. Data Security" },
  { id: "retention", label: "5. Data Retention" },
  { id: "rights", label: "6. Your Rights" },
  { id: "cookies", label: "7. Cookies" },
  { id: "children", label: "8. Children's Privacy" },
  { id: "changes", label: "9. Changes to this Policy" },
  { id: "contact", label: "10. Contact Information" },
];

/* ─── Icons ──────────────────────────────────────────────────────── */
function ArrowIcon({ color = "#888", size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M3 13L13 3M13 3H6M13 3V10" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowUpIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

/* ─── Hero Banner ────────────────────────────────────────────────── */
function HeroBanner({ title, currentLabel }) {
  return (
    <div className="relative h-[240px] sm:h-[280px] overflow-hidden flex-shrink-0">
      <img src={HERO_BG} alt="hero" className="w-full h-full object-cover object-[center_40%] scale-105 hover:scale-100 transition-transform duration-1000" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10 lg:px-16 max-w-[1140px] mx-auto w-full">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-none m-0 drop-shadow-md">
          {title}
        </h1>
        <div className="flex items-center gap-2 mt-4 text-[12px] font-medium text-white/80 uppercase tracking-widest">
          <span className="hover:text-white cursor-pointer transition-colors">HOME</span>
          <span>›</span>
          <span className="hover:text-white cursor-pointer transition-colors">LEGAL</span>
          <span>›</span>
          <span className="text-white font-bold">{currentLabel}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Section Card ───────────────────────────────────────────────── */
function SectionCard({ id, number, title, children, registerRef }) {
  return (
    <section
      id={id}
      ref={(el) => registerRef(id, el)}
      className="bg-white rounded-2xl border border-[#e8e4de] p-6 sm:p-8 mb-6 scroll-mt-32 shadow-sm hover:shadow-md transition-shadow duration-300 group"
    >
      <div className="flex items-center gap-4 mb-5 border-b border-gray-100 pb-4">
        <span className="font-serif text-3xl sm:text-4xl font-black text-[#e8e2d4] group-hover:text-[#d4ccb8] transition-colors leading-none select-none">
          {number}
        </span>
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1a1a1a]">{title}</h3>
      </div>
      <div className="text-[14.5px] sm:text-[15px] text-[#555] leading-relaxed space-y-4">
        {children}
      </div>
    </section>
  );
}

function Bullet({ children }) {
  return (
    <div className="flex items-start gap-3">
      <span className="w-2 h-2 rounded-full bg-[#6b8f3e] flex-shrink-0 mt-[8px] shadow-sm" />
      <span className="text-[14.5px] sm:text-[15px] text-[#555] leading-relaxed">{children}</span>
    </div>
  );
}

/* ─── Shared Sidebar Widgets ─────────────────────────────────────── */
function ContactWidget() {
  return (
    <div className="rounded-2xl p-5 mb-5 shadow-sm hover:shadow-md transition-shadow duration-300" style={{ background: "linear-gradient(145deg, #2d4a1e 0%, #4a7c2e 100%)" }}>
      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-3">
        <svg width="22" height="22" fill="none" stroke="#efa923" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-12V7a4 4 0 10-8 0v4h8z" />
        </svg>
      </div>
      <p className="font-serif text-[16px] font-bold text-white leading-snug mb-1">
        Questions about your data?
      </p>
      <p className="text-[13px] text-white/80 mb-4 font-medium">{COMPANY_INFO.phone}</p>
      <a
        href={`mailto:${COMPANY_INFO.supportEmail}`}
        className="block w-full text-center py-3 rounded-xl bg-[#efa923] text-[#1a2e0a] border-none text-[13px] font-bold cursor-pointer tracking-wide hover:bg-[#e2b45e] hover:scale-[1.02] active:scale-95 transition-all"
      >
        Email Us →
      </a>
    </div>
  );
}

function PrintWidget() {
  return (
    <button
      onClick={() => window.print()}
      className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white border border-[#e8e4de] shadow-sm cursor-pointer hover:bg-[#f9f8f5] hover:border-[#d4ccb8] transition-all group"
    >
      <svg width="16" height="16" fill="none" stroke="#444" strokeWidth="2" viewBox="0 0 24 24" className="group-hover:-translate-y-0.5 transition-transform">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6v-8z" />
      </svg>
      <span className="text-[12px] font-bold text-[#444] tracking-[0.05em]">PRINT / SAVE AS PDF</span>
    </button>
  );
}

/* ─── Root Component ─────────────────────────────────────────────── */
export default function PrivacyPolicy() {
  const [activeId, setActiveId] = useState(TOC[0].id);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const sectionRefs = useRef({});

  const registerRef = (id, el) => {
    if (el) sectionRefs.current[id] = el;
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-120px 0px -70% 0px", threshold: 0 }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    
    // Scroll listener for Back to Top button
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[#f5f3ee] min-h-screen font-sans relative selection:bg-[#6b8f3e] selection:text-white">
      <HeroBanner title="Privacy Policy" currentLabel="PRIVACY POLICY" />

      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 pt-8 pb-16 flex gap-8 items-start flex-col lg:flex-row">

        {/* ── SIDEBAR (DESKTOP ONLY) ─────────────────── */}
        <aside className="hidden lg:flex w-[280px] flex-shrink-0 sticky top-8 flex-col">
          <div className="bg-white rounded-2xl border border-[#e8e4de] shadow-sm py-4 mb-5 max-h-[65vh] overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-300">
            <p className="text-[12px] font-bold text-[#888] px-5 pb-3 tracking-[0.08em] uppercase border-b border-gray-100 mb-2">
              On This Page
            </p>
            <div className="px-2">
              {TOC.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`
                    w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border-none cursor-pointer text-left transition-all duration-200 mb-1
                    ${activeId === item.id
                      ? "bg-[#f5f8f2] text-[#2d4a1e]"
                      : "bg-transparent hover:bg-gray-50 text-[#666]"
                    }
                  `}
                >
                  <span className={`text-[13px] leading-snug ${activeId === item.id ? "font-bold" : "font-medium"}`}>
                    {item.label}
                  </span>
                  {activeId === item.id && <ArrowIcon color="#6b8f3e" size={12} />}
                </button>
              ))}
            </div>
          </div>
          
          <ContactWidget />
          <PrintWidget />
        </aside>

        {/* ── MAIN CONTENT ─────────────────────────────── */}
        <main className="flex-1 w-full min-w-0">

          {/* ── MOBILE STICKY TOC ──────────────────────── */}
          <div className="lg:hidden sticky top-0 z-20 bg-[#f5f3ee]/95 backdrop-blur-md border-b border-[#e8e4de] -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 mb-6 shadow-sm flex overflow-x-auto gap-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            {TOC.map((item) => (
              <button
                key={`mobile-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`
                  flex-shrink-0 px-4 py-2 rounded-full text-[13px] font-semibold transition-colors border
                  ${activeId === item.id 
                    ? "bg-[#2d4a1e] text-white border-[#2d4a1e]" 
                    : "bg-white text-[#555] border-[#e8e4de] hover:bg-gray-50"
                  }
                `}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Intro card */}
          <div className="bg-white rounded-2xl border border-[#e8e4de] shadow-sm p-6 sm:p-8 mb-6">
            <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#6b8f3e] mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6b8f3e]"></span> Legal
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-2">{COMPANY_INFO.brandName} Privacy Policy</h2>
            <p className="text-[13px] font-medium text-[#888] mb-6">Last Updated: {COMPANY_INFO.lastUpdated}</p>
            <p className="text-[15px] text-[#555] leading-relaxed">
              Welcome to <strong>{COMPANY_INFO.brandName}</strong> ("we," "our," "us"). {COMPANY_INFO.brandName} is an agricultural
              technology platform that provides crop advisory, weather information, farm management services,
              satellite-based crop monitoring, and related agricultural services through our website and mobile
              applications.
            </p>
          </div>

          <SectionCard id="information-we-collect" number="01" title="Information We Collect" registerRef={registerRef}>
            <p>We may collect:</p>
            <Bullet>Name</Bullet>
            <Bullet>Mobile Number</Bullet>
            <Bullet>Email Address</Bullet>
            <Bullet>Farm Location</Bullet>
            <Bullet>Land Details</Bullet>
            <Bullet>Crop Information</Bullet>
            <Bullet>Device Information</Bullet>
            <Bullet>GPS Location (with permission)</Bullet>
            <Bullet>Usage and Analytics Data</Bullet>
          </SectionCard>

          <SectionCard id="how-we-use" number="02" title="How We Use Your Information" registerRef={registerRef}>
            <p>We use your information to:</p>
            <Bullet>Provide agricultural advisory services</Bullet>
            <Bullet>Deliver weather alerts and notifications</Bullet>
            <Bullet>Improve our products and services</Bullet>
            <Bullet>Respond to support requests</Bullet>
            <Bullet>Prevent fraud and misuse</Bullet>
            <Bullet>Comply with legal obligations</Bullet>
          </SectionCard>

          <SectionCard id="sharing" number="03" title="Sharing of Information" registerRef={registerRef}>
            <p>We do not sell your personal information.</p>
            <p>Information may be shared with:</p>
            <Bullet>Service providers</Bullet>
            <Bullet>Cloud hosting providers</Bullet>
            <Bullet>Government authorities when legally required</Bullet>
            <Bullet>Agricultural partners with your consent</Bullet>
          </SectionCard>

          <SectionCard id="security" number="04" title="Data Security" registerRef={registerRef}>
            <p>We implement reasonable technical and organizational measures to protect your information from unauthorized access, loss, misuse, or disclosure.</p>
          </SectionCard>

          <SectionCard id="retention" number="05" title="Data Retention" registerRef={registerRef}>
            <p>We retain personal information only for as long as necessary to provide services and comply with legal obligations.</p>
          </SectionCard>

          <SectionCard id="rights" number="06" title="Your Rights" registerRef={registerRef}>
            <p>You may:</p>
            <Bullet>Access your information</Bullet>
            <Bullet>Correct inaccurate information</Bullet>
            <Bullet>Request deletion of information</Bullet>
            <Bullet>Withdraw consent where applicable</Bullet>
            <Bullet>Contact us regarding privacy concerns</Bullet>
          </SectionCard>

          <SectionCard id="cookies" number="07" title="Cookies" registerRef={registerRef}>
            <p>Our website may use cookies and similar technologies to improve user experience and analyze website traffic.</p>
          </SectionCard>

          <SectionCard id="children" number="08" title="Children's Privacy" registerRef={registerRef}>
            <p>Our services are not intended for children under 18 years of age without parental supervision.</p>
          </SectionCard>

          <SectionCard id="changes" number="09" title="Changes to this Policy" registerRef={registerRef}>
            <p>We may update this Privacy Policy periodically. Updates will be posted on this page.</p>
          </SectionCard>

          <SectionCard id="contact" number="10" title="Contact Information" registerRef={registerRef}>
            <p className="font-semibold text-[#1a1a1a] mb-3">{COMPANY_INFO.brandName}</p>
            <Bullet>
              <strong>Website:</strong>{" "}
              <a href={`https://${COMPANY_INFO.website}`} target="_blank" rel="noopener noreferrer" className="text-[#2d4a1e] underline hover:text-[#6b8f3e] transition-colors">
                {COMPANY_INFO.website}
              </a>
            </Bullet>
            <Bullet><strong>Email:</strong> <a href={`mailto:${COMPANY_INFO.supportEmail}`} className="text-[#6b8f3e] hover:underline">{COMPANY_INFO.supportEmail}</a></Bullet>
            <Bullet><strong>Phone:</strong> {COMPANY_INFO.phone}</Bullet>
          </SectionCard>

          {/* ── MOBILE CONTACT & PRINT (Bottom) ────────── */}
          <div className="lg:hidden mt-8 space-y-4">
            <ContactWidget />
            <PrintWidget />
          </div>

        </main>
      </div>

    </div>
  );
}