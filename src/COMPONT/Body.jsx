export default function Body() {
  const features = [
    {
      title: "Crafted for Startups",
      desc: "Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
      iconBg: "bg-indigo-50",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 2L13 8H17L13.5 12L15 18L10 14.5L5 18L6.5 12L3 8H7L10 2Z" stroke="#4f46e5" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "High-quality Design",
      desc: "Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
      iconBg: "bg-green-50",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="3" y="3" width="6" height="6" rx="2" stroke="#16a34a" strokeWidth="1.5" />
          <rect x="11" y="3" width="6" height="6" rx="2" stroke="#16a34a" strokeWidth="1.5" />
          <rect x="3" y="11" width="6" height="6" rx="2" stroke="#16a34a" strokeWidth="1.5" />
          <rect x="11" y="11" width="6" height="6" rx="2" stroke="#16a34a" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      title: "Next.js 16 (Latest)",
      desc: "Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
      iconBg: "bg-orange-50",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M4 10C4 6.686 6.686 4 10 4C11.657 4 13 5.343 13 7C13 8.657 11.657 10 10 10C8.343 10 7 11.343 7 13C7 14.657 8.343 16 10 16C13.314 16 16 13.314 16 10" stroke="#ea580c" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: "Tailwind CSS",
      desc: "Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
      iconBg: "bg-sky-50",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M3 6H17M3 10H17M3 14H11" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: "Fully Customizable",
      desc: "Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
      iconBg: "bg-purple-50",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 3V17M3 10H17" stroke="#9333ea" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="10" cy="10" r="7" stroke="#9333ea" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      title: "Free and Open-Source",
      desc: "Tuae nam ex similique incidunt expedita exerci tationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
      iconBg: "bg-yellow-50",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 2C7 2 4 4 4 7C4 9 5 10.5 6.5 11.5L7 17H13L13.5 11.5C15 10.5 16 9 16 7C16 4 13 2 10 2Z" stroke="#ca8a04" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M8 17H12" stroke="#ca8a04" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
<<<<<<< HEAD
    <>
=======
    <section className="w-full bg-white py-12 pb-16">
>>>>>>> 43c04f63b1ac8c7f5fc66aa59354de43e2e37200
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500&display=swap');
        .font-syne { font-family: 'Syne', sans-serif; }
        .font-dm   { font-family: 'DM Sans', sans-serif; }
      `}</style>

<<<<<<< HEAD
      {/* ── FEATURES SECTION ── */}
      <section className="w-full bg-white py-12 pb-16">
        <div className="max-w-7xl mx-auto px-10">

          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="font-syne font-extrabold text-5xl text-gray-900 tracking-tight leading-tight mb-4">
              Main Features
            </h2>
            <p className="font-dm text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
              There are many variations of passages of Lorem Ipsum available but the majority
              have suffered alteration in some form.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white border border-gray-100 rounded-2xl p-10 transition-all duration-200 hover:border-gray-200 hover:bg-gray-50 cursor-default"
                style={{ minHeight: "280px" }}
              >
                {/* Icon */}
                <div className={`w-11 h-11 ${f.iconBg} rounded-xl flex items-center justify-center mb-5`}>
                  {f.icon}
                </div>

                {/* Title */}
                <div className="font-syne font-bold text-base text-gray-900 mb-2.5 tracking-tight">
                  {f.title}
                </div>

                {/* Description */}
                <div className="font-dm text-sm text-gray-500 leading-relaxed">
                  {f.desc}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── VIDEO SECTION ── */}
      <section className="w-full bg-white py-16">
        <div className="max-w-7xl mx-auto px-10">

          {/* Title */}
          <div className="text-center mb-10">
            <h2 className="font-syne font-extrabold text-5xl text-gray-900 tracking-tight leading-tight mb-4">
              We are ready to help
            </h2>
            <p className="font-dm text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
              There are many variations of passages of Lorem Ipsum available but the majority
              have suffered alteration in some form.
            </p>
          </div>

          {/* Video */}
          <div className="mx-auto rounded-2xl overflow-hidden border border-gray-100"
            style={{ maxWidth: "780px", boxShadow: "0 12px 40px rgba(0,0,0,0.08)" }}
          >
            <video
              className="h-full w-full rounded-2xl"
              controls
              autoPlay
              muted
            >
              <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

        </div>
      </section>

      {/* ── ABOUT SECTION ── */}
      <section className="w-full bg-white py-16">
        <div className="max-w-7xl mx-auto px-10">
          <div className="flex items-center gap-16">

            {/* LEFT — Text */}
            <div className="flex-1">
              <h2 className="font-syne font-extrabold text-5xl text-gray-900 tracking-tight leading-tight mb-5">
                Crafted for Startup, SaaS and Business Sites.
              </h2>
              <p className="font-dm text-xl text-gray-500 leading-relaxed mb-8">
                The main 'thrust' is to focus on educating attendees on how to best protect
                highly vulnerable business applications with interactive panel discussions
                and roundtables.
              </p>

              {/* Features List */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Premium quality",
                  "Tailwind CSS",
                  "Use for lifetime",
                  "Next.js",
                  "Rich documentation",
                  "Developer friendly",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                      <svg width="10" height="12" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5L4 7L8 3" stroke="#4f46e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="font-dm text-lg text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — Image */}
            <div className="flex-1 flex items-center justify-center">
              <img
                src="https://startup.demo.nextjstemplates.com/images/about/about-image.svg"
                alt="About"
                className="w-full max-w-md"
              />
            </div>

          </div>
        </div>
      </section>
    </>
=======
      <div className="max-w-7xl mx-auto px-10">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-syne font-extrabold text-5xl text-gray-900 tracking-tight leading-tight mb-4">
            Main Features
          </h2>
          <p className="font-dm text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
            There are many variations of passages of Lorem Ipsum available but the majority
            have suffered alteration in some form.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-3 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white border border-gray-100 rounded-2xl p-10  minHeight:280px transition-all duration-200 hover:border-gray-200 hover:bg-gray-50 cursor-default"
            >
              {/* Icon */}
              <div className={`w-11 h-11 ${f.iconBg} rounded-xl flex items-center justify-center mb-5`}>
                {f.icon}
              </div>

              {/* Title */}
              <div className="font-syne font-bold text-base text-gray-900 mb-2.5 tracking-tight">
                {f.title}
              </div>

              {/* Description */}
              <div className="font-dm text-sm text-gray-500 leading-relaxed">
                {f.desc}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
>>>>>>> 43c04f63b1ac8c7f5fc66aa59354de43e2e37200
  );
}
