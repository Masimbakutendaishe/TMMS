const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-black text-white pt-16 pb-10 border-t border-white/10">

      {/* BACKGROUND EFFECTS */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute top-0 left-0 w-[28rem] h-[28rem] bg-white/[0.03] blur-3xl rounded-full" />

        <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-white/[0.02] blur-3xl rounded-full" />

      </div>

      <div className="relative z-10 container mx-auto px-6">

        {/* ========================================= */}
        {/* TMMS GROUP MAIN SECTION */}
        {/* ========================================= */}

        <div className="rounded-[36px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl overflow-hidden shadow-[0_20px_80px_rgba(255,255,255,0.03)]">

          {/* HEADER */}

          <div className="border-b border-white/10 px-8 py-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

            <div>

              <h1 className="text-4xl md:text-5xl font-black tracking-[0.2em] text-white">
                TMMS GROUP
              </h1>

              <p className="text-white/50 mt-3 text-sm md:text-base max-w-3xl leading-relaxed">
                TMMS Group is the parent company driving innovation,
                education, engineering, technology, and future-focused
                transformation through its subsidiaries TEEMSHE and
                ZENITH COLLEGE.
              </p>

            </div>

            <div className="flex items-center gap-5">

              <img
                src="TMMSftext.jpg"
                alt="Teemshea Logo"
                className="w-50 h-40 object-contain opacity-90"
              />



            </div>

          </div>

          {/* ========================================= */}
          {/* SUBSIDIARIES */}
          {/* ========================================= */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">

            {/* ========================================= */}
            {/* TEEMSHEA BOX */}
            {/* ========================================= */}

            <div className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.02] backdrop-blur-2xl transition-all duration-500 hover:border-white/20 hover:-translate-y-1 shadow-[0_15px_50px_rgba(255,255,255,0.03)]">

              {/* GLOW */}

              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.01]" />

              {/* HEADER */}

              <div className="relative z-10 border-b border-white/10 px-6 py-5 flex items-center justify-between">

                <div>

                  <h2 className="text-2xl font-extrabold tracking-wide text-white">
                    TEEMSHEA
                  </h2>

                  <p className="text-white/40 text-sm mt-1">
                    Technology • AI • Engineering
                  </p>

                </div>

                <img
                  src="/Teemshelogo.png"
                  alt="Teemshea"
                  className="w-16 h-16 object-contain"
                />

              </div>

              {/* CONTENT */}

              <div className="relative z-10 p-6 grid md:grid-cols-3 gap-6">

                {/* ABOUT */}

                <div>

                  <h3 className="text-lg font-bold text-white mb-3">
                    About
                  </h3>

                  <p className="text-white/60 text-sm leading-relaxed">
                    TEEMSHEA develops intelligent digital solutions across
                    software engineering, AI systems, robotics, renewable
                    energy, automation, and future technologies designed
                    to solve modern-world challenges.
                  </p>

                </div>

                {/* HOURS */}

                <div>

                  <h3 className="text-lg font-bold text-white mb-3">
                    Hours
                  </h3>

                  <ul className="space-y-2 text-white/60 text-sm">

                    <li>Mon – Fri : 8:00am – 6:00pm</li>

                    <li>Saturday : 9:00am – 2:00pm</li>

                    <li>Sunday : Closed</li>

                  </ul>

                </div>

                {/* CONTACT */}

                <div>

                  <h3 className="text-lg font-bold text-white mb-3">
                    Contact
                  </h3>

                  <ul className="space-y-3 text-white/60 text-sm">

                    <li>
                      Email:{" "}
                      <a
                        href="mailto:info@teemshe.co.za"
                        className="hover:text-white transition-all duration-300"
                      >
                        info@teemshe.co.za
                      </a>
                    </li>

                    <li>
                      Phone:{" "}
                      <a
                        href="tel:+263782000510"
                        className="hover:text-white transition-all duration-300"
                      >
                        +263782000510
                      </a>
                    </li>

                    <li>Address: South Africa</li>

                  </ul>

                </div>

              </div>

            </div>

            {/* ========================================= */}
            {/* ZENITH COLLEGE BOX */}
            {/* ========================================= */}

            <div className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.02] backdrop-blur-2xl transition-all duration-500 hover:border-white/20 hover:-translate-y-1 shadow-[0_15px_50px_rgba(255,255,255,0.03)]">

              {/* GLOW */}

              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.01]" />

              {/* HEADER */}

              <div className="relative z-10 border-b border-white/10 px-6 py-5 flex items-center justify-between">

                <div>

                  <h2 className="text-2xl font-extrabold tracking-wide text-white">
                    ZENITH COLLEGE
                  </h2>

                  <p className="text-white/40 text-sm mt-1">
                    Education • Leadership • Innovation
                  </p>

                </div>

                <img
                  src="/Zenithlogo.png"
                  alt="Zenith College"
                  className="w-16 h-16 object-contain"
                />

              </div>

              {/* CONTENT */}

              <div className="relative z-10 p-6 grid md:grid-cols-3 gap-6">

                {/* ABOUT */}

                <div>

                  <h3 className="text-lg font-bold text-white mb-3">
                    About
                  </h3>

                  <p className="text-white/60 text-sm leading-relaxed">
                    ZENITH COLLEGE empowers learners through modern,
                    practical, and future-oriented education that blends
                    academic excellence with technology, innovation,
                    entrepreneurship, and real-world industry skills.
                  </p>

                </div>

                {/* HOURS */}

                <div>

                  <h3 className="text-lg font-bold text-white mb-3">
                    Hours
                  </h3>

                  <ul className="space-y-2 text-white/60 text-sm">

                    <li>Mon – Fri : 7:30am – 5:00pm</li>

                    <li>Saturday : 8:00am – 1:00pm</li>

                    <li>Sunday : Closed</li>

                  </ul>

                </div>

                {/* CONTACT */}

                <div>

                  <h3 className="text-lg font-bold text-white mb-3">
                    Contact
                  </h3>

                  <ul className="space-y-3 text-white/60 text-sm">

                    <li>
                      Email:{" "}
                      <a
                        href="mailto:teemshe.co.za"
                        className="hover:text-white transition-all duration-300"
                      >
                        info@teemshe.co.za
                      </a>
                    </li>

                    <li>
                      Phone:{" "}
                      <a
                        href="tel:+263782000510"
                        className="hover:text-white transition-all duration-300"
                      >
                        +263782000510
                      </a>
                    </li>

                    <li>Address: South Africa</li>

                  </ul>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ========================================= */}
        {/* FOOTER BOTTOM */}
        {/* ========================================= */}

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-white/40 text-sm text-center md:text-left">
            © 2026 TMMS GROUP. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-3">

            <div className="px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-white/60 text-xs tracking-[0.2em]">
              FUTURE READY
            </div>

            <div className="px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-white/60 text-xs tracking-[0.2em]">
              INNOVATION DRIVEN
            </div>

            <div className="px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-white/60 text-xs tracking-[0.2em]">
              EDUCATION & TECHNOLOGY
            </div>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;