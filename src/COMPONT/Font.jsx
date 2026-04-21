export default function Font() {
  const plans = [
    {
      name: "Starter",
      price: "19",
      featured: false,
      features: [
        "3 team members",
        "100+ components",
        "20+ built-in pages",
        "6 months free updates",
        "Basic technical support",
      ],
    },
    {
      name: "Standard",
      price: "29",
      featured: true,
      features: [
        "5 team members",
        "200+ components",
        "40+ built-in pages",
        "1 year free updates",
        "Life time technical support",
      ],
    },
    {
      name: "Enterprise",
      price: "79",
      featured: false,
      features: [
        "Unlimited team members",
        "500+ components",
        "80+ built-in pages",
        "Lifetime free updates",
        "Priority technical support",
      ],
    },
  ];

  const SITEMAP = [
    { title: "Company", links: ["About Us", "Careers", "Our Team", "Projects"] },
    { title: "Help Center", links: ["Discord", "Twitter", "GitHub", "Contact Us"] },
    { title: "Resources", links: ["Blog", "Newsletter", "Free Products", "Affiliate Program"] },
    { title: "Products", links: ["Templates", "UI Kits", "Icons", "Mockups"] },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&display=swap');
        .font-syne { font-family: 'Syne', sans-serif; }
        .font-dm   { font-family: 'DM Sans', sans-serif; }
      `}</style>

      {/* ── TESTIMONIALS ── */}
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-10">
          <div className="text-center mb-12">
            <h2 className="font-syne font-extrabold text-5xl text-gray-900 tracking-tight leading-tight mb-4">
              What Our Users Says
            </h2>
            <p className="font-dm text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
              There are many variations of passages of Lorem Ipsum available but the majority
              have suffered alteration in some form.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {[
              {
                name: "Tania Andrew",
                role: "Frontend Lead @ Google",
                avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1480&q=80",
                review: "I found solution to all my design needs from Creative Tim. I use them as a freelancer in my hobby projects for fun! And its really affordable, very humble guys!!!",
              },
              {
                name: "Sarah Johnson",
                role: "Product Manager @ Microsoft",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=1480&q=80",
                review: "This template saved us weeks of development time. The code quality is outstanding and the design is modern and clean. Highly recommend to any startup team!",
              },
              {
                name: "Mark Davis",
                role: "CTO @ Startup Inc.",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1480&q=80",
                review: "The best Next.js template I have ever used. Super easy to customize and the documentation is very detailed. Our product launched 3x faster because of this!",
              },
            ].map((t) => (
              <div key={t.name} className="bg-white border border-gray-100 rounded-2xl p-8 transition-all duration-200 hover:shadow-md cursor-default">
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full object-cover shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-syne font-bold text-base text-gray-900">{t.name}</span>
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-400">
                            <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd"/>
                          </svg>
                        ))}
                      </div>
                    </div>
                    <span className="font-dm text-sm text-gray-500">{t.role}</span>
                  </div>
                </div>
                <p className="font-dm text-base text-gray-600 leading-relaxed">&quot;{t.review}&quot;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="w-full bg-white py-16">
        <div className="max-w-7xl mx-auto px-10">
          <div className="text-center mb-12">
            <h2 className="font-syne font-extrabold text-5xl text-gray-900 tracking-tight leading-tight mb-4">
              Simple and Affordable Pricing
            </h2>
            <p className="font-dm text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
              There are many variations of passages of Lorem Ipsum available but the majority
              have suffered alteration in some form.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6 items-center">
            {plans.map((plan) => (
              <div key={plan.name} className={`bg-[#1a1a2e] border border-white/10 rounded-2xl p-8 transition-all duration-200 hover:shadow-xl cursor-default ${plan.featured ? "scale-105 shadow-2xl" : ""}`}>
                <div className="text-center mb-6">
                  {plan.featured && (
                    <span className="inline-block bg-indigo-500 text-white text-xs font-dm px-3 py-1 rounded-full mb-3">Most Popular</span>
                  )}
                  <div className="font-dm text-sm font-medium uppercase tracking-widest text-gray-400">{plan.name}</div>
                </div>
                <div className="flex items-end justify-center gap-1 mb-8 border-b border-white/10 pb-8">
                  <span className="font-dm text-3xl font-medium text-white mt-2">$</span>
                  <span className="font-syne font-extrabold text-7xl text-white leading-none">{plan.price}</span>
                  <span className="font-dm text-2xl text-gray-400 mb-1">/mo</span>
                </div>
                <ul className="flex flex-col gap-4 mb-10">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="rounded-full border border-white/20 bg-white/20 p-1 shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="#ffffff" className="w-3 h-3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5"/>
                        </svg>
                      </span>
                      <span className="font-dm text-sm text-white">{f}</span>
                    </li>
                  ))}
                </ul>
                <button className="font-dm w-full py-3 rounded-xl text-sm font-semibold bg-white text-[#1a1a2e] hover:opacity-90 transition-all duration-150">
                  Buy Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG ── */}
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-10">
          <div className="text-center mb-12">
            <h2 className="font-syne font-extrabold text-5xl text-gray-900 tracking-tight leading-tight mb-4">
              Our Latest Blogs
            </h2>
            <p className="font-dm text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
              There are many variations of passages of Lorem Ipsum available but the majority
              have suffered alteration in some form.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {[
              {
                tag: "Startups",
                title: "Lyft launching cross-platform service this week",
                desc: "Like so many organizations these days, Autodesk is a company in transition. It was until recently a traditional boxed software company selling licenses.",
                img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80",
              },
              {
                tag: "Technology",
                title: "How AI is changing the future of web development",
                desc: "Artificial intelligence is revolutionizing the way developers build applications. From code suggestions to automated testing, AI tools are becoming essential.",
                img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80",
              },
              {
                tag: "Design",
                title: "Top 10 UI design trends to follow in 2025",
                desc: "Design trends are constantly evolving. Staying updated with the latest UI/UX patterns helps your product feel modern and keeps users engaged and happy.",
                img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80",
              },
            ].map((post) => (
              <div key={post.title} className="bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-lg cursor-default flex flex-col">
                <div className="w-full h-48 overflow-hidden shrink-0">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"/>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="font-dm text-xs font-medium uppercase tracking-widest text-indigo-500 mb-3">{post.tag}</span>
                  <h3 className="font-syne font-bold text-lg text-gray-900 leading-snug mb-3">{post.title}</h3>
                  <p className="font-dm text-sm text-gray-500 leading-relaxed mb-6 flex-1">{post.desc}</p>
                  <a href="#" className="flex items-center gap-2 font-dm text-sm font-medium text-[#1a1a2e] hover:gap-3 transition-all duration-150">
                    Learn More
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"/>
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT + SUBSCRIBE ── */}
      <section className="w-full bg-white py-16">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex gap-8 items-stretch">
            {/* LEFT */}
            <div className="flex-[1.4] bg-gray-50 border border-gray-100 rounded-2xl p-10">
              <h3 className="font-syne font-extrabold text-3xl text-gray-900 mb-2">Need Help? Open a Ticket</h3>
              <p className="font-dm text-base text-gray-500 mb-8">Our support team will get back to you ASAP via email.</p>
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="font-dm text-sm font-medium text-gray-700">Your Name</label>
                  <input type="text" placeholder="John Doe" className="font-dm w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder-gray-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition-all duration-150"/>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-dm text-sm font-medium text-gray-700">Your Email</label>
                  <input type="email" placeholder="john@example.com" className="font-dm w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder-gray-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition-all duration-150"/>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-dm text-sm font-medium text-gray-700">Your Message</label>
                  <textarea placeholder="Write your message here..." rows={5} className="font-dm w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder-gray-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition-all duration-150 resize-none"/>
                </div>
                <button className="font-dm w-full py-3 rounded-xl bg-[#1a1a2e] text-white text-sm font-semibold hover:opacity-85 transition-all duration-150 mt-1">Submit Ticket</button>
              </div>
            </div>
            {/* RIGHT */}
            <div className="flex-1 bg-[#1a1a2e] border border-white/10 rounded-2xl p-10 flex flex-col justify-between">
              <div>
                <h3 className="font-syne font-extrabold text-3xl text-white mb-3">Subscribe to receive future updates</h3>
                <p className="font-dm text-base text-gray-400 leading-relaxed mb-8">Lorem ipsum dolor sited Sed ullam corper consectur adipiscing Mae ornare massa quis lectus.</p>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-dm text-sm font-medium text-gray-300">Your Name</label>
                    <input type="text" placeholder="John Doe" className="font-dm w-full px-4 py-3 rounded-xl border border-white/10 bg-white/10 text-white text-sm placeholder-gray-500 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-900 transition-all duration-150"/>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-dm text-sm font-medium text-gray-300">Your Email</label>
                    <input type="email" placeholder="john@example.com" className="font-dm w-full px-4 py-3 rounded-xl border border-white/10 bg-white/10 text-white text-sm placeholder-gray-500 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-900 transition-all duration-150"/>
                  </div>
                  <button className="font-dm w-full py-3 rounded-xl bg-white text-[#1a1a2e] text-sm font-semibold hover:opacity-90 transition-all duration-150 mt-1">Subscribe Now</button>
                </div>
              </div>
              <p className="font-dm text-xs text-gray-500 mt-8 text-center leading-relaxed">🔒 No spam guaranteed, So please don't send any spam mail.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="w-full bg-[#1a1a2e]">
        <div className="max-w-7xl mx-auto px-10">

          {/* Top — Logo + Sitemap */}
          <div className="grid grid-cols-5 gap-8 py-14 border-b border-white/10">
            <div className="col-span-1">
              <a href="#" className="flex items-center gap-3 mb-4 no-underline">
                <div className="w-9 h-9 bg-white rounded-[9px] flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 2L15.5 6V12L9 16L2.5 12V6L9 2Z" fill="#1a1a2e" opacity="0.9"/>
                    <path d="M9 5L12.5 7V11L9 13L5.5 11V7L9 5Z" fill="white" opacity="0.8"/>
                  </svg>
                </div>
                <span className="font-syne font-bold text-xl text-white tracking-tight">Startup</span>
              </a>
              <p className="font-dm text-sm text-gray-400 leading-relaxed">
                The best Next.js template for startups and SaaS businesses.
              </p>
            </div>

            {SITEMAP.map(({ title, links }) => (
              <div key={title} className="col-span-1">
                <p className="font-dm text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">{title}</p>
                <ul className="flex flex-col gap-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="font-dm text-sm text-gray-300 hover:text-white transition-all duration-150 inline-block">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom — Copyright + Social */}
          <div className="flex items-center justify-between py-6">
            <p className="font-dm text-sm text-gray-400">
              &copy; {currentYear}{" "}
              <a href="#" className="text-white hover:opacity-80 transition-opacity">Startup</a>. All Rights Reserved.
            </p>
            <div className="flex items-center gap-4">
              {/* Facebook */}
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-150">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"/>
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-150">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"/>
                </svg>
              </a>
              {/* Twitter */}
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-150">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                </svg>
              </a>
              {/* GitHub */}
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-150">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
                </svg>
              </a>
              {/* Dribbble */}
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-150">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z" clipRule="evenodd"/>
                </svg>
              </a>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
}
