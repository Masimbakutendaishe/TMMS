import Link from 'next/link';
import { useState } from 'react';

const HeroSection = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="relative mt-5 w-full min-h-[750px] overflow-hidden bg-white">

      {/* BACKGROUND IMAGE LAYER */}
      <div className="absolute inset-0">
        <img
          src="/awit.jpg"
          alt="background"
          className="w-full h-full object-cover opacity-70"
        />
      </div>

      {/* Soft white readability overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/70 to-white/90" />

      {/* Soft Navy + Gold Ambient Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f8fafc]/60 via-white/40 to-[#eef2f7]/60" />

      {/* Gold + Navy Liquid Blobs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#D4AF37]/15 rounded-full blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#0b1b33]/10 rounded-full blur-[160px]" />

      {/* Header */}
      <div className="relative z-10 text-center px-5 sm:px-6 pt-16 sm:pt-20">

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-wide text-[#0b1b33] leading-tight">
          TMMS <span className="text-[#D4AF37]">GROUP</span>
        </h1>

        <p className="mt-4 text-gray-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          A technology, education and systems innovation group delivering
          software development, AI solutions, accredited training, and real-world
          industry transformation across public and private sectors.
        </p>

      </div>

      {/* MAIN INTERACTIVE CARDS */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">

        {/* MOBILE LAYOUT */}
        <div className="flex flex-col gap-5 lg:hidden">

          {/* TEEMSHE */}
          <div className="relative overflow-hidden rounded-[28px] border border-gray-200 bg-white/90 backdrop-blur-xl shadow-xl p-6">

            {/* Shine */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-300/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000" />

            <div className="flex items-center gap-3 mb-4 relative z-10">
              <img
                src="/Teemshelogo.png"
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
              />

              <h2 className="text-2xl sm:text-3xl font-bold text-gray-700">
                TEEMSHE
              </h2>
            </div>

            <p className="text-gray-600 relative z-10 text-sm sm:text-base leading-relaxed">
              Software development, mobile applications, web platforms, AI solutions,
              data science models, solar energy systems, and CCTV security solutions.
              Building scalable digital infrastructure for governments, institutions,
              and private enterprises.
            </p>

            {/* Tags */}
            <div className="mt-5 flex flex-wrap gap-2 text-xs sm:text-sm relative z-10">

              {[
                "Software",
                "AI Systems",
                "Web & Mobile",
                "Data Science",
                "Solar Energy",
                "CCTV Security",
              ].map((t) => (

                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-white/80 border text-gray-600"
                >
                  {t}
                </span>

              ))}

            </div>

          </div>

          {/* ZENITH */}
          <div className="relative overflow-hidden rounded-[28px] border border-[#D4AF37]/20 bg-white/90 backdrop-blur-xl shadow-xl p-6">

            {/* Gold Shine */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000" />

            <div className="flex items-center gap-3 mb-4 relative z-10">
              <img
                src="/Zenithlogo.png"
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
              />

              <h2 className="text-2xl sm:text-3xl font-bold text-[#D4AF37] leading-tight">
                ZENITH COLLEGE
              </h2>
            </div>

            <p className="text-gray-600 relative z-10 text-sm sm:text-base leading-relaxed">
              Accredited SETA, QCTO and corporate training provider offering practical,
              workplace-driven education including AI application, emotional intelligence,
              leadership development, compliance, and industry readiness programmes.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 text-xs sm:text-sm relative z-10">

              {[
                "SETA",
                "QCTO",
                "Corporate Training",
                "AI Skills",
                "Leadership",
              ].map((t) => (

                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-white/80 border text-[#D4AF37] border-[#D4AF37]"
                >
                  {t}
                </span>

              ))}

            </div>

          </div>

        </div>

        {/* DESKTOP LAYOUT */}
        <div className="hidden lg:flex gap-6 h-[420px]">

          {/* TEEMSHE */}
          <div
            onMouseEnter={() => setHovered('teemshe')}
            onMouseLeave={() => setHovered(null)}
            className={`relative overflow-hidden rounded-[28px] border bg-white/90 backdrop-blur-xl shadow-xl transition-all duration-700 ease-in-out flex flex-col justify-center p-8
              ${
                hovered === 'teemshe'
                  ? 'w-[70%] border-gray-400 shadow-2xl'
                  : hovered === 'zenith'
                  ? 'w-[30%]'
                  : 'w-[50%]'
              }`}
          >

            {/* Shine */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-300/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000" />

            <div className="flex items-center gap-4 mb-4 relative z-10">
              <img
                src="/Teemshelogo.png"
                className="w-12 h-12 object-contain"
              />

              <h2 className="text-3xl font-bold text-gray-700">
                TEEMSHE
              </h2>
            </div>

            <p className="text-gray-600 relative z-10">
              Software development, mobile applications, web platforms, AI solutions,
              data science models, solar energy systems, and CCTV security solutions.
              Building scalable digital infrastructure for governments, institutions,
              and private enterprises.
            </p>

            <div className="mt-6 flex flex-wrap gap-2 text-sm relative z-10">

              {[
                "Software",
                "AI Systems",
                "Web & Mobile",
                "Data Science",
                "Solar Energy",
                "CCTV Security",
              ].map((t) => (

                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-white/80 border text-gray-600"
                >
                  {t}
                </span>

              ))}

            </div>

          </div>

          {/* ZENITH */}
          <div
            onMouseEnter={() => setHovered('zenith')}
            onMouseLeave={() => setHovered(null)}
            className={`relative overflow-hidden rounded-[28px] border bg-white/90 backdrop-blur-xl shadow-xl transition-all duration-700 ease-in-out flex flex-col justify-center p-8
              ${
                hovered === 'zenith'
                  ? 'w-[70%] border-[#D4AF37]/40 shadow-2xl'
                  : hovered === 'teemshe'
                  ? 'w-[30%]'
                  : 'w-[50%]'
              }`}
          >

            {/* Gold Shine */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000" />

            <div className="flex items-center gap-4 mb-4 relative z-10">
              <img
                src="/Zenithlogo.png"
                className="w-12 h-12 object-contain"
              />

              <h2 className="text-3xl font-bold text-[#D4AF37]">
                ZENITH COLLEGE
              </h2>
            </div>

            <p className="text-gray-600 relative z-10">
              Accredited SETA, QCTO and corporate training provider offering practical,
              workplace-driven education including AI application, emotional intelligence,
              leadership development, compliance, and industry readiness programmes.
            </p>

            <div className="mt-6 flex flex-wrap gap-2 text-sm relative z-10">

              {[
                "SETA",
                "QCTO",
                "Corporate Training",
                "AI Skills",
                "Leadership",
              ].map((t) => (

                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-white/80 border text-[#D4AF37] border-[#D4AF37]"
                >
                  {t}
                </span>

              ))}

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Statement */}
      <div className="relative z-10 text-center mt-16 sm:mt-20 text-gray-500 text-xs sm:text-sm px-6 pb-14 sm:pb-16 leading-relaxed">
        TMMS Group integrates technology and education to deliver real-world transformation, not theory.
      </div>

    </div>
  );
};

export default HeroSection;
