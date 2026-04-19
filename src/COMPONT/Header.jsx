import { useState } from "react";

export default function Header() {
  const [active, setActive] = useState("Home");
  const links = ["Home", "About", "Blog", "Support"];

  return (
    <div className="bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        .font-syne { font-family: 'Syne', sans-serif; }
        .font-dm   { font-family: 'DM Sans', sans-serif; }
        .orb { position:absolute; border-radius:50%; filter:blur(60px); opacity:0.12; }
        .orb-1 { width:400px;height:400px;background:#4f46e5;top:-120px;left:-100px;animation:drift1 8s ease-in-out infinite alternate; }
        .orb-2 { width:320px;height:320px;background:#06b6d4;top:-60px;right:-80px;animation:drift2 10s ease-in-out infinite alternate; }
        .orb-3 { width:280px;height:280px;background:#8b5cf6;bottom:-80px;left:40%;animation:drift3 7s ease-in-out infinite alternate; }
        @keyframes drift1{from{transform:translate(0,0)}to{transform:translate(30px,20px)}}
        @keyframes drift2{from{transform:translate(0,0)}to{transform:translate(-20px,15px)}}
        @keyframes drift3{from{transform:translate(0,0)}to{transform:translate(15px,-25px)}}
      `}</style>

      {/* ── NAVBAR ── */}
      <nav className="w-full border-b border-gray-100 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-10 h-20 flex items-center justify-between">

          {/* Logo */}
          <a href="#" className="flex items-center gap-3 no-underline">
            <div className="w-9 h-9 bg-[#1a1a2e] rounded-[9px] flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 2L15.5 6V12L9 16L2.5 12V6L9 2Z" fill="white" opacity="0.9"/>
                <path d="M9 5L12.5 7V11L9 13L5.5 11V7L9 5Z" fill="#1a1a2e" opacity="0.8"/>
              </svg>
            </div>
            <span className="font-syne font-bold text-3xl text-gray-900 tracking-tight">
              Startup
            </span>
          </a>

          {/* Nav Links */}
          <ul className="flex items-center gap-1 list-none m-0 p-0">
            {links.map((link) => (
              <li key={link}>
                <button
                  onClick={() => setActive(link)}
                  className={`font-dm text-base px-4 py-1.5 rounded-lg border-none cursor-pointer transition-all duration-150
                    ${active === link
                      ? "text-gray-900 font-medium bg-transparent"
                      : "text-gray-500 bg-transparent hover:bg-gray-100 hover:text-gray-900"}`}
                >
                  {link}
                </button>
              </li>
            ))}
            <li>
              <button className="font-dm text-base text-gray-500 px-4 py-1.5 rounded-lg border-none bg-transparent cursor-pointer hover:bg-gray-100 hover:text-gray-900 transition-all duration-150 flex items-center gap-1">
                Pages
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </li>
          </ul>

          {/* Auth */}
          <div className="flex items-center gap-2">
            <button className="font-dm text-sm font-medium text-gray-900 bg-transparent border-none px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition-all duration-150">
              Sign In
            </button>
            <button className="font-dm text-sm font-medium text-white bg-[#1a1a2e] border-none px-5 py-2 rounded-lg cursor-pointer hover:opacity-85 transition-all duration-150">
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div className="relative flex flex-col items-center justify-center px-10 pt-20 pb-16 text-center overflow-hidden">
        {/* Orbs */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>

        {/* Headline */}
        <h1 className="font-syne font-extrabold text-5xl text-gray-900 leading-tight tracking-tighter max-w-4xl relative z-10 mb-8">
          Free and Open-Source Next.js Template for Startup &amp; SaaS.
        </h1>

        {/* Subtitle */}
        <p className="font-dm text-xl text-gray-500 max-w-2xl leading-relaxed relative z-10 mb-10">
          Startup is free Next.js template for startups and SaaS business websites comes with all
          the essential pages, components, and sections you need to launch a complete business
          website, built-with Next 16.x and Tailwind CSS.
        </p>

        {/* CTAs */}
        <div className="flex items-center gap-3 relative z-10">
          <button className="font-dm text-sm font-medium text-white bg-[#1a1a2e] border-none px-6 py-3 rounded-xl cursor-pointer flex items-center gap-2 hover:opacity-85 hover:-translate-y-0.5 transition-all duration-150">
            🔥 Get Pro
            <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
              <path d="M3 7H11M11 7L7.5 3.5M11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="font-dm text-sm text-gray-500 bg-transparent border border-gray-200 px-6 py-3 rounded-xl cursor-pointer hover:bg-gray-100 hover:text-gray-900 transition-all duration-150">
            Star on GitHub
          </button>
        </div>
      </div>
    </div>
  );
}
