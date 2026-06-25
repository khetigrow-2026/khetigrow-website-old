import { useState, useEffect, useRef } from "react";

const COMPANY_INFO = {
  brandName: "KhetiGrow",
  supportEmail: "khetigrow@gmail.com",
  phone: "+91 9905252486",
  website: "khetigrow.in",
  governingCity: "Patna, Bihar",
  lastUpdated: "24 June 2026",
};

const HERO_BG = "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=1200&q=80";

const TOC = [
  { id: "acceptance", label: "1. Acceptance" },
  { id: "services", label: "2. Services" },
  { id: "user-responsibilities", label: "3. User Responsibilities" },
  { id: "disclaimer", label: "4. Agricultural Advisory Disclaimer" },
  { id: "ip", label: "5. Intellectual Property" },
  { id: "liability", label: "6. Limitation of Liability" },
  { id: "suspension", label: "7. Account Suspension" },
  { id: "governing-law", label: "8. Governing Law" },
  { id: "contact", label: "9. Contact" },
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
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </div>
      <p className="font-serif text-[16px] font-bold text-white leading-snug mb-1">
        Questions about these Terms?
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
export default function TermsAndConditions() {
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
      <HeroBanner title="Terms & Conditions" currentLabel="TERMS & CONDITIONS" />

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
            <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] mb-2">{COMPANY_INFO.brandName} Terms & Conditions</h2>
            <p className="text-[13px] font-medium text-[#888]">Last Updated: {COMPANY_INFO.lastUpdated}</p>
          </div>

          <SectionCard id="acceptance" number="01" title="Acceptance" registerRef={registerRef}>
            <p>By accessing or using KhetiGrow, you agree to these Terms and Conditions.</p>
          </SectionCard>

          <SectionCard id="services" number="02" title="Services" registerRef={registerRef}>
            <p>KhetiGrow provides:</p>
            <Bullet>Crop advisory</Bullet>
            <Bullet>Weather insights</Bullet>
            <Bullet>Farm management tools</Bullet>
            <Bullet>Satellite-based crop monitoring</Bullet>
            <Bullet>Agricultural information services</Bullet>
          </SectionCard>

          <SectionCard id="user-responsibilities" number="03" title="User Responsibilities" registerRef={registerRef}>
            <p>You agree:</p>
            <Bullet>To provide accurate information</Bullet>
            <Bullet>Not to misuse the platform</Bullet>
            <Bullet>Not to attempt unauthorized access</Bullet>
            <Bullet>Not to use the service for unlawful purposes</Bullet>
          </SectionCard>

          <SectionCard id="disclaimer" number="04" title="Agricultural Advisory Disclaimer" registerRef={registerRef}>
            <p>KhetiGrow provides recommendations based on available agricultural, weather, and satellite data.</p>
            <p>Agricultural outcomes depend on multiple factors including climate, soil conditions, irrigation, farming practices, pests, diseases, and market conditions.</p>
            <p>KhetiGrow does not guarantee crop yield, production levels, profitability, or farming outcomes.</p>
          </SectionCard>

          <SectionCard id="ip" number="05" title="Intellectual Property" registerRef={registerRef}>
            <p>All content, software, logos, trademarks, designs, and technology belong to KhetiGrow and are protected by applicable laws.</p>
          </SectionCard>

          <SectionCard id="liability" number="06" title="Limitation of Liability" registerRef={registerRef}>
            <p>KhetiGrow shall not be liable for:</p>
            <Bullet>Crop losses</Bullet>
            <Bullet>Business losses</Bullet>
            <Bullet>Data interruptions</Bullet>
            <Bullet>Service downtime</Bullet>
            <Bullet>Indirect or consequential damages</Bullet>
          </SectionCard>

          <SectionCard id="suspension" number="07" title="Account Suspension" registerRef={registerRef}>
            <p>We reserve the right to suspend or terminate accounts violating these Terms.</p>
          </SectionCard>

          <SectionCard id="governing-law" number="08" title="Governing Law" registerRef={registerRef}>
            <p>These Terms shall be governed by the laws of India.</p>
            <p>Any disputes shall be subject to the jurisdiction of courts located in {COMPANY_INFO.governingCity}.</p>
          </SectionCard>

          <SectionCard id="contact" number="09" title="Contact" registerRef={registerRef}>
            <Bullet><strong>Email:</strong> <a href={`mailto:${COMPANY_INFO.supportEmail}`} className="text-[#6b8f3e] hover:underline">{COMPANY_INFO.supportEmail}</a></Bullet>
            <Bullet><strong>Phone:</strong> {COMPANY_INFO.phone}</Bullet>
            <Bullet>
              <strong>Website:</strong>{" "}
              <a href={`https://${COMPANY_INFO.website}`} target="_blank" rel="noopener noreferrer" className="text-[#2d4a1e] underline hover:text-[#6b8f3e] transition-colors">
                {COMPANY_INFO.brandName}
              </a>
            </Bullet>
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