import React, { useState } from "react";

/* ═══════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════ */
const COMPANY = {
  name: "Khetigrow",
  tagline: "Taknik se tarakki ki or.",
  founded: "2024",
  employees: "20+",
  farmers: "500+",
  state: "Bihar",
  mission: "To empower Indian farmers with access to premium agricultural products, modern farming knowledge, and sustainable supply chains that connect the farm to every home.",
  vision: "A future where every farmer thrives, every consumer eats clean, and every harvest honors the earth.",
  story: "KhetiGrow was born in 2024 from a single question: why do farmers work the hardest yet earn the least? Our founder Samir Kumar, a third-generation farmer from Gujarat, left his corporate engineering career to build a bridge between rural farms and urban tables. What started as a small honey distribution network has grown into a full-spectrum agri-commerce platform spanning 18 states, 5,000+ partner farmers, and a team of 200+ passionate people. We believe that when you buy from KhetiGrow, you are not just buying food — you are investing in a farmer's dignity, a family's future, and a planet's health.",
  values: [
    { icon: "🌱", title: "Sustainability", desc: "Every decision we make considers its impact on the soil, water, and communities we serve." },
    { icon: "🤝", title: "Farmer First", desc: "Farmers are our backbone. We ensure fair pricing, fast payments, and long-term partnerships." },
    { icon: "🔬", title: "Quality Science", desc: "Lab-tested, certified, and traceable — from the farm gate to your doorstep." },
    { icon: "💡", title: "Innovation", desc: "We blend centuries-old farming wisdom with modern agri-tech for maximum impact." },
    { icon: "🌏", title: "Community", desc: "We invest in rural education, women farmer programs, and village infrastructure." },
    { icon: "❤️", title: "Transparency", desc: "We share our sourcing, pricing, and practices openly — no hidden margins." },
  ],
  stats: [
    { label: "Founded", value: "2024" },
    { label: "Partner Farmers", value: "500+" },
    { label: "Products", value: "120+" },
    { label: "State Served", value: "Bihar" },
    { label: "Team Members", value: "20+" },
    { label: "Years of Trust", value: "1+" },
  ],
  awards: [
    { year: "2024", title: "Best AgriTech Startup — FICCI Agri Summit" },
    { year: "2025", title: "National Organic Excellence Award" },
    { year: "2026", title: "Top 50 Rural Impact Companies — Forbes India" },
    { year: "2026", title: "Best Farmer Empowerment Initiative — NABARD" },
  ],
};

const TEAM = [
  {
    id: 1, name: "Samir Kumar", role: "Founder & CEO", dept: "Executive Leadership",
    location: "Patna, Bihar", availability: "Full-time",
    phone: "+91 99052 52486", email: "07unofficialsamir@gmail.com", experience: "2+ Years",
    image: "/SamirKumar.jpeg",
    coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    about: "Samir Kumar is a third-generation farmer turned entrepreneur who founded KhetiGrow in 2024. With a background in agricultural engineering and a decade of corporate experience, he left it all to solve the farmer income problem.",
    skills: [{ label: "Leadership", pct: 95 }, { label: "Agri Strategy", pct: 90 }, { label: "Business Dev", pct: 88 }],
    education: [{ year: "2022–2026", deg: "B.Tech in Computer Science and Engineering", inst: "GEC, Vaishali, Bihar" }],
    certs: ["Certified Organic Farm Advisor"],
    social: { linkedin: "#", twitter: "#", instagram: "#" },
    farmFacts: ["Leads strategic planning for 5,000+ partner farms", "Personally visits 50+ farms each year", "Advocates for minimum support price reforms", "Mentoring agri-startups across India"],
  },
  {
    id: 2, name: "Akshay Kumar", role: "CMO", dept: "#",
    location: "Patna, Bihar", availability: "Full-time",
    phone: "+91 82980 90004", email: "akshay@gmail.com", experience: "2+ Years",
    image: "/AkshayKumar.jpeg",
    coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    about: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis autem quia porro et sint accusamus nihil minus, adipisci nemo amet, voluptas molestias ut esse reprehenderit, consequuntur sed eligendi ratione ad. ",
    skills: [{ label: "Leadership", pct: 95 }, { label: "Agri Strategy", pct: 90 }, { label: "Business Dev", pct: 88 }],
    education: [{ year: "2022–2026", deg: "B.Tech in Computer Science and Engineering", inst: "GEC, Vaishali, Bihar" }],
    certs: ["Certified"],
    social: { linkedin: "#", twitter: "#", instagram: "#" },
    farmFacts: ["Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis autem quia porro et sint accusamus nihil minus, adipisci nemo amet, voluptas molestias ut esse reprehenderit, consequuntur sed eligendi ratione ad."],
  },
  {
    id: 3, name: "Mukesh Kumar", role: "AFM", dept: "#",
    location: "Patna, Bihar", availability: "Full-time",
    phone: "+91 99052 52486", email: "samir@gmail.com", experience: "2+ Years",
    image: "/Mukesh.jpg",
    coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    about: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis autem quia porro et sint accusamus nihil minus, adipisci nemo amet, voluptas molestias ut esse reprehenderit, consequuntur sed eligendi ratione ad.",
    skills: [{ label: "Leadership", pct: 95 }, { label: "Agri Strategy", pct: 90 }, { label: "Business Dev", pct: 88 }],
    education: [{ year: "2022–2026", deg: "B.Tech in Computer Science and Engineering", inst: "GEC, Vaishali, Bihar" }],
    certs: ["Certified "],
    social: { linkedin: "#", twitter: "#", instagram: "#" },
    farmFacts: ["Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis autem quia porro et sint accusamus nihil minus, adipisci nemo amet, voluptas molestias ut esse reprehenderit, consequuntur sed eligendi ratione ad."],
  },
  {
    id: 4, name: "Monu Kumar Jha", role: "Product Manager", dept: "#",
    location: "Patna, Bihar", availability: "Full-time",
    phone: "+91 99052 52486", email: "samir@gmail.com", experience: "2+ Years",
    image: "/Monu.jpg",
    coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    about: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis autem quia porro et sint accusamus nihil minus, adipisci nemo amet, voluptas molestias ut esse reprehenderit, consequuntur sed eligendi ratione ad.",
    skills: [{ label: "Leadership", pct: 95 }, { label: "Agri Strategy", pct: 90 }, { label: "Business Dev", pct: 88 }],
    education: [{ year: "2020–2024", deg: "B.Tech in ECE and Engineering", inst: "GEC, Vaishali, Bihar" }],
    certs: ["Certified "],
    social: { linkedin: "#", twitter: "#", instagram: "#" },
    farmFacts: ["Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis autem quia porro et sint accusamus nihil minus, adipisci nemo amet, voluptas molestias ut esse reprehenderit, consequuntur sed eligendi ratione ad."],
  },
  {
    id: 5, name: "Abhishek Kumar", role: "CTO", dept: "Technical",
    location: "Hajipur, Bihar", availability: "Full-time",
    phone: "+91 9523945646", email: "sharmaabhishek5139@gmail.com", experience: "1 Year",
    image: "/Abhishek.jpg",
    coverImage: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80",
    about: "Abhishek Kumar oversees the full technical operational backbone of KhetiGrow.",
    skills: [{ label: "Operations", pct: 96 }, { label: "Supply Chain", pct: 92 }, { label: "Team Building", pct: 85 }],
    education: [{ year: "2023–2027", deg: "B.E. Industrial Engineering", inst: "GEC, Vaishali, Bihar" }],
    certs: ["Six Sigma Black Belt", "APICS CSCP Certified"],
    social: { linkedin: "#", twitter: "#", instagram: "#" },
    farmFacts: ["Manages 14 cold-chain hubs across India", "Reduced post-harvest losses by 34%", "Built vendor network of 800+ transport partners"],
  },
    {
    id: 6, name: "Vaishnavi Srivastava", role: "Graphics Designer", dept: "#",
    location: "Patna, Bihar", availability: "Full-time",
    phone: "+91 99052 52486", email: "vaishnavi09gecv@gmail.com", experience: "1+ Years",
    image: "/VaishnaviSrivastava.jpeg",
    coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    about: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis autem quia porro et sint accusamus nihil minus, adipisci nemo amet, voluptas molestias ut esse reprehenderit, consequuntur sed eligendi ratione ad.",
    skills: [{ label: "Leadership", pct: 95 }, { label: "Agri Strategy", pct: 90 }, { label: "Business Dev", pct: 88 }],
    education: [{ year: "2023–2027", deg: "B.Tech in CSE and Engineering", inst: "GEC, Vaishali, Bihar" }],
    certs: ["Certified "],
    social: { linkedin: "#", twitter: "#", instagram: "#" },
    farmFacts: ["Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis autem quia porro et sint accusamus nihil minus, adipisci nemo amet, voluptas molestias ut esse reprehenderit, consequuntur sed eligendi ratione ad."],
  },
  
];

/* ═══════════════════════════════════════════════════════════
   SHARED COMPONENTS
═══════════════════════════════════════════════════════════ */
function HeroBanner({ title, crumb }) {
  return (
    <div className="relative h-[220px] overflow-hidden mt-[50px]">
      <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80" alt="hero" className="w-full h-full object-cover object-[center_30%]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-center px-5 md:px-[5vw] lg:px-13">
        <h1 className="font-serif text-[clamp(34px,7vw,64px)] font-black text-white uppercase tracking-tighter leading-none m-0">{title}</h1>
        <div className="flex gap-1.5 mt-2 text-[11px] text-white/70 uppercase tracking-widest items-center">
          {crumb}
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ label, title }) {
  return (
    <div className="mb-7">
      <p className="text-[11px] font-bold text-[#6b8f3e] tracking-[0.12em] uppercase mb-1.5">♦ {label}</p>
      <h2 className="font-serif text-[clamp(20px,3vw,26px)] font-bold text-[#1a1a1a] m-0">{title}</h2>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ABOUT PAGE — MAIN VIEW
═══════════════════════════════════════════════════════════ */
function AboutMain({ onSelectMember }) {
  return (
    <div className="bg-[#f5f3ee] min-h-screen font-sans">
      <HeroBanner title="ABOUT US" crumb={<><span>HOME</span><span>›</span><span className="text-white">ABOUT US</span></>} />

      <div className="max-w-[960px] mx-auto px-4 md:px-6 py-10 pb-[70px]">

        {/* ── COMPANY STORY ── */}
        <div className="flex flex-col lg:flex-row gap-8 mb-14 items-center">
          <div className="w-full lg:w-[40%] rounded-[20px] overflow-hidden min-h-[280px] shadow-sm">
            <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=700&q=80" alt="Company" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-[240px]">
            <SectionTitle label="Our Story" title="Rooted in Farms. Built for People." />
            <p className="text-sm text-gray-600 leading-[1.85] mb-4">{COMPANY.story}</p>
            <div className="flex gap-2.5 flex-wrap">
              {[["🌾", "1+ Years"], ["🧑‍🌾", "500+ Farmers"], ["🗺️", "Bihar State"], ["📦", "15+ Products"]].map(([icon, val]) => (
                <div key={val} className="flex items-center gap-1.5 px-3.5 py-2 bg-white rounded-full border border-[#e8e4de] text-[12px] font-semibold text-[#2d4a1e]">
                  <span>{icon}</span><span>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── STATS BAR ── */}
        <div className="bg-[#2d4a1e] rounded-[20px] p-7 md:px-6 mb-14">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 text-center">
            {COMPANY.stats.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-[clamp(22px,3vw,30px)] font-black text-[#f5c842] mb-1">{s.value}</p>
                <p className="text-[11px] text-white/65 uppercase tracking-wider m-0">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── MISSION & VISION ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {[{ label: "Our Mission", icon: "🎯", text: COMPANY.mission, bg: "bg-white", textCol: "text-[#1a1a1a]", subCol: "text-gray-600" }, 
            { label: "Our Vision", icon: "🔭", text: COMPANY.vision, bg: "bg-[#2d4a1e]", textCol: "text-[#f5c842]", subCol: "text-white/75" }].map((item) => (
            <div key={item.label} className={`${item.bg} rounded-[18px] p-[26px_22px] border ${item.bg === 'bg-white' ? 'border-[#eeebe4]' : 'border-none shadow-xl'}`}>
              <div className="text-[28px] mb-3">{item.icon}</div>
              <h3 className={`font-serif text-[17px] font-bold ${item.textCol} mb-2.5`}>{item.label}</h3>
              <p className={`text-sm ${item.subCol} leading-[1.8] m-0`}>{item.text}</p>
            </div>
          ))}
        </div>

        {/* ── VALUES ── */}
        <div className="mb-14">
          <SectionTitle label="What We Stand For" title="Our Core Values" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMPANY.values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-5 border border-[#eeebe4] flex gap-3.5 items-start hover:border-green-200 transition-colors">
                <span className="text-2xl leading-none shrink-0 mt-0.5">{v.icon}</span>
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#1a1a1a] mb-1">{v.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed m-0">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── AWARDS ── */}
        <div className="mb-14">
          <SectionTitle label="Recognition" title="Awards & Achievements" />
          <div className="flex flex-col gap-3">
            {COMPANY.awards.map((a) => (
              <div key={a.title} className="bg-white rounded-2xl p-[16px_20px] border border-[#eeebe4] flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-xl bg-[#fdf8ec] flex flex-col items-center justify-center shrink-0">
                  <span className="text-[18px]">🏆</span>
                  <span className="text-[10px] font-bold text-[#c89a2e]">{a.year}</span>
                </div>
                <p className="text-sm font-semibold text-[#333] m-0">{a.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── TEAM ── */}
        <div>
          <SectionTitle label="The People" title="Our Team Members" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4.5">
            {TEAM.map((member, i) => (
              <TeamCard key={member.id} member={member} index={i} onClick={() => onSelectMember(member)} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

/* ── TEAM CARD ── */
function TeamCard({ member, index, onClick }) {
  const colors = ["#6b8f3e", "#c89a2e", "#e07b39", "#5a6e8c", "#7a5c9e", "#4a7c59", "#c0703a", "#1a4a6a"];
  const color = colors[index % colors.length];

  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-[18px] overflow-hidden cursor-pointer border border-[#eeebe4] shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
    >
      <div className="relative h-[200px] overflow-hidden bg-[#f0ede6]">
        <img 
          src={member.image} 
          alt={member.name} 
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: color }}>
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3 13L13 3M13 3H6M13 3V10" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </div>
      <div className="p-3.5 pb-4">
        <p className="text-[10px] font-bold tracking-widest uppercase mb-1" style={{ color: color }}>♦ {member.dept}</p>
        <h3 className="font-serif text-sm font-bold text-[#1a1a1a] mb-0.5">{member.name}</h3>
        <p className="text-[11px] text-gray-400 m-0">{member.role}</p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MEMBER DETAIL PAGE
═══════════════════════════════════════════════════════════ */
function MemberDetail({ member, allMembers, onBack, onSelect }) {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="bg-[#f5f3ee] min-h-screen font-sans">
      <HeroBanner
        title="OUR TEAM"
        crumb={
          <>
            <button onClick={onBack} className="bg-none border-none text-white/70 cursor-pointer text-[11px] p-0 uppercase tracking-widest hover:text-white transition-colors">HOME</button>
            <span>›</span>
            <button onClick={onBack} className="bg-none border-none text-white/70 cursor-pointer text-[11px] p-0 uppercase tracking-widest hover:text-white transition-colors">ABOUT US</button>
            <span>›</span>
            <span className="text-white">{member.name.toUpperCase()}</span>
          </>
        }
      />

      <div className="max-w-[960px] mx-auto px-4 md:px-6 py-8 pb-[70px]">

        {/* ── PROFILE HEADER CARD ── */}
        <div className="bg-white rounded-[20px] overflow-hidden border border-[#eeebe4] shadow-md mb-7 flex flex-col md:flex-row">
          <div className="relative md:w-[35%] min-h-[300px] overflow-hidden bg-gray-100">
            <img src={member.coverImage} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" />
            <img src={member.image} alt={member.name} className="relative w-full h-full object-cover object-top" />
          </div>
          <div className="flex-1 p-7 md:p-8">
            <p className="text-[10px] font-bold text-[#6b8f3e] tracking-[0.12em] uppercase mb-1">♦ {member.dept}</p>
            <h2 className="font-serif text-[clamp(22px,3vw,30px)] font-bold text-[#1a1a1a] mb-1">{member.name}</h2>
            <p className="text-sm text-gray-400 mb-4.5">{member.role}</p>
            
            <div className="grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-1.5 text-sm mb-5">
              {[["📍", "Location", member.location], ["📞", "Phone", member.phone], ["✉️", "Email", member.email], ["⏱️", "Experience", member.experience], ["🟢", "Availability", member.availability]].map(([icon, label, val]) => (
                <React.Fragment key={label}>
                  <span className="text-gray-300 text-[12px] pt-0.5">{label}</span>
                  <span className="text-[#333] font-medium">{icon} {val}</span>
                </React.Fragment>
              ))}
            </div>

            <div className="flex gap-2">
              {[["LinkedIn", "in", "#0077b5"], ["Twitter", "𝕏", "#000"], ["Instagram", "📷", "#c13584"]].map(([label, icon, bg]) => (
                <a key={label} href="#" title={label} 
                   className="group w-8 h-8 rounded-lg bg-[#f5f3ee] flex items-center justify-center text-[13px] border border-[#eeebe4] transition-all hover:text-white"
                   style={{ '--hover-bg': bg }}
                   onMouseEnter={(e) => e.currentTarget.style.backgroundColor = bg}
                   onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f5f3ee'}>
                  <span style={{ color: bg }} className="group-hover:text-white">{icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── TABS ── */}
        <div className="flex gap-1.5 mb-6 flex-wrap">
          {[["about", "About"], ["skills", "Skills"], ["education", "Education & Certs"], ["farm", "Farm Contributions"]].map(([id, label]) => (
            <button 
              key={id} 
              onClick={() => setActiveTab(id)} 
              className={`px-4.5 py-2 rounded-full border-none cursor-pointer text-xs font-semibold transition-all ${activeTab === id ? 'bg-[#2d4a1e] text-white shadow-lg' : 'bg-white text-gray-500 border border-[#e0ddd6] hover:bg-gray-50'}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* ── TAB CONTENT ── */}
        <div className="bg-white rounded-[18px] p-6.5 border border-[#eeebe4] mb-7 min-h-[200px]">
          {activeTab === "about" && (
            <div className="animate-in fade-in duration-300">
              <h3 className="font-serif text-lg font-bold text-[#1a1a1a] mb-3.5">About</h3>
              <p className="text-sm text-gray-600 leading-[1.9] m-0">{member.about}</p>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="animate-in fade-in duration-300">
              <h3 className="font-serif text-lg font-bold text-[#1a1a1a] mb-5">Professional Skills</h3>
              <div className="flex gap-6 flex-wrap">
                {member.skills.map((s) => (
                  <div key={s.label} className="text-center w-[100px]">
                    <div className="relative w-20 h-20 mx-auto mb-2.5">
                      <svg viewBox="0 0 36 36" className="w-20 h-20 -rotate-90">
                        <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e8e4de" strokeWidth="3" />
                        <circle cx="18" cy="18" r="15.9" fill="none" stroke="#6b8f3e" strokeWidth="3" strokeDasharray={`${s.pct} ${100 - s.pct}`} strokeLinecap="round" />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center font-serif text-[15px] font-bold text-[#2d4a1e]">{s.pct}%</span>
                    </div>
                    <p className="text-[11px] font-semibold text-gray-600 m-0">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "education" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in duration-300">
              <div className="bg-[#fcfcfc] rounded-xl p-5 border border-gray-50">
                <h3 className="font-serif text-base font-bold text-[#1a1a1a] mb-4">Education</h3>
                {member.education.map((e, i) => (
                  <div key={i} className={`flex gap-3 mb-3.5 pb-3.5 ${i < member.education.length - 1 ? 'border-b border-[#f0ede6]' : ''}`}>
                    <div className="w-14 shrink-0 text-[10px] font-bold text-[#c89a2e] pt-0.5">{e.year}</div>
                    <div>
                      <p className="text-[13px] font-semibold text-[#1a1a1a] mb-0.5">{e.deg}</p>
                      <p className="text-[11px] text-gray-400 m-0">{e.inst}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-[#fcfcfc] rounded-xl p-5 border border-gray-50">
                <h3 className="font-serif text-base font-bold text-[#1a1a1a] mb-4">Certifications</h3>
                {member.certs.map((c, i) => (
                  <div key={i} className="flex gap-2.5 items-start mb-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#eaf3de] flex items-center justify-center text-[11px] shrink-0 mt-0.5 text-green-700 font-bold">✓</span>
                    <span className="text-[13px] text-gray-700 leading-normal">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "farm" && (
            <div className="animate-in fade-in duration-300">
              <h3 className="font-serif text-lg font-bold text-[#1a1a1a] mb-4">Farm Contributions</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4.5">Everything on our farm is grown with purpose. These metrics reflect real-world impact in farming communities.</p>
              {member.farmFacts.map((f, i) => (
                <div key={i} className="flex gap-2.5 items-start mb-2.5">
                  <span className="text-[15px] shrink-0">{["🌾", "🌱", "🚜", "🤝"][i % 4]}</span>
                  <span className="text-[13px] text-gray-600 leading-relaxed">{f}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── OTHER TEAM MEMBERS ── */}
        <div>
          <h3 className="font-serif text-lg font-bold text-[#1a1a1a] mb-4">Other Team Members</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
            {allMembers.filter((m) => m.id !== member.id).map((m) => (
              <div
                key={m.id}
                onClick={() => { onSelect(m); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="bg-white rounded-xl overflow-hidden cursor-pointer border border-[#eeebe4] hover:border-[#6b8f3e] hover:-translate-y-1 transition-all"
              >
                <div className="h-32 overflow-hidden">
                  <img src={m.image} alt={m.name} className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-2.5">
                  <p className="text-xs font-bold text-[#1a1a1a] mb-0.5 truncate">{m.name}</p>
                  <p className="text-[10px] text-gray-400 m-0 truncate">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════════════════ */
export default function AboutPage() {
  const [selectedMember, setSelectedMember] = useState(null);

  const handleSelectMember = (member) => {
    setSelectedMember(member);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setSelectedMember(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (selectedMember) {
    return (
      <MemberDetail
        member={selectedMember}
        allMembers={TEAM}
        onBack={handleBack}
        onSelect={handleSelectMember}
      />
    );
  }

  return <AboutMain onSelectMember={handleSelectMember} />;
}