'use client';

import { useRef } from "react";
import { motion } from "framer-motion";

export default function CompanyPage() {
  const missionRef = useRef(null);
  const historyRef = useRef(null);
  const visionRef = useRef(null);
  const valuesRef = useRef(null);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="relative bg-[#f8fafc] text-gray-800 overflow-hidden">

      {/* BACKGROUND GOLD GLOWS */}
      <div className="absolute top-[-100px] left-[-100px] w-[320px] h-[320px] bg-[#D4AF37]/25 rounded-full blur-[120px] opacity-40"></div>

      <div className="absolute bottom-[-120px] right-[-100px] w-[320px] h-[320px] bg-[#0B1D39]/20 rounded-full blur-[120px] opacity-40"></div>

      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center text-center px-6 overflow-hidden">

        {/* GOLD GLASS ROTATING SHAPE */}
        <motion.div
          className="absolute w-[240px] h-[240px] rounded-[40px] backdrop-blur-xl border border-white/40"
          style={{
            background:
              "linear-gradient(135deg, rgba(212,175,55,0.25), rgba(255,255,255,0.15))",
            boxShadow:
              "0 30px 90px rgba(0,0,0,0.12)",
            transformStyle: "preserve-3d",
          }}
          animate={{
            rotateY: 360,
            rotateX: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 14,
            ease: "linear",
          }}
        />

        {/* VIDEO OVERLAY */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-[0.05]"
        >
          <source
            src="/pagevid2.mp4"
            type="video/mp4"
          />
        </video>

        {/* HERO CONTENT */}
        <div className="relative z-10 max-w-5xl">

          <motion.img
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1,
            }}
            src="/Zenithlogo.png"
            alt="Zenith College"
            className="w-28 h-28 mx-auto mb-8 object-contain drop-shadow-2xl"
          />

          <motion.h1
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-[#D4AF37] via-[#f7d977] to-[#0B1D39] bg-clip-text text-transparent leading-tight"
          >
            Empowering Workforces Through Practical Learning
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.3,
            }}
            className="mt-8 text-lg md:text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto"
          >
            Zenith College is an accredited South African
            training institution and training partner delivering
            practical, workplace-driven education across
            corporate, public sector, industrial, technical,
            leadership, AI, digital transformation, and
            professional development programmes.
          </motion.p>

          {/* NAVIGATION BUTTONS */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">

            {[
              {
                label: "Mission",
                ref: missionRef,
              },

              {
                label: "History",
                ref: historyRef,
              },

              {
                label: "Vision",
                ref: visionRef,
              },

              {
                label: "Values",
                ref: valuesRef,
              },

            ].map((item, i) => (

              <button
                key={i}
                onClick={() =>
                  scrollTo(item.ref)
                }
                className="px-6 py-3 rounded-full bg-white/80 backdrop-blur-md border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 hover:shadow-xl transition-all duration-300 text-[#0B1D39] font-semibold"
              >
                {item.label}
              </button>

            ))}

          </div>

        </div>

      </section>

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-20 space-y-28">

        {[
          {
            ref: missionRef,

            title: "Our Mission",

            text: `At Zenith College, our mission is to equip individuals, organizations, and industries with practical, future-ready skills that directly improve workplace performance, productivity, leadership, and innovation. Through accredited programmes, workplace training, AI integration, technical skills development, and corporate learning solutions, we bridge the gap between education and real-world application.`,
          },

          {
            ref: historyRef,

            title: "Our History",

            text: `Zenith College was established to transform traditional learning into practical, industry-driven education. Over the years, the institution has grown into a trusted accredited training provider and corporate training partner serving public institutions, private companies, professionals, and workforce development programmes across multiple sectors. Our focus has always remained on delivering training that creates measurable workplace impact rather than theoretical knowledge alone.`,
          },

          {
            ref: visionRef,

            title: "Our Vision",

            text: `We envision a future where education, technology, AI, and workplace transformation work together seamlessly. Zenith College aims to become a leading African institution for accredited professional training, workforce optimization, AI-powered learning, leadership development, and practical skills advancement across modern industries.`,
          },

        ].map((section, i) => (

          <motion.section
            key={i}
            ref={section.ref}
            initial={{
              opacity: 0,
              y: 80,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative group"
          >

            {/* GLOW */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#D4AF37]/20 to-[#0B1D39]/10 blur-2xl opacity-0 group-hover:opacity-100 transition duration-500"></div>

            {/* CARD */}
            <div className="relative p-8 md:p-10 rounded-3xl bg-white/80 backdrop-blur-xl border border-[#D4AF37]/10 shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

              <h3 className="text-3xl font-bold mb-5 bg-gradient-to-r from-[#D4AF37] to-[#0B1D39] bg-clip-text text-transparent">
                {section.title}
              </h3>

              <p className="text-gray-600 text-lg leading-relaxed">
                {section.text}
              </p>

            </div>

          </motion.section>

        ))}

        {/* TRAINING AREAS */}
        <motion.section
          initial={{
            opacity: 0,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >

          <h3 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-[#D4AF37] to-[#0B1D39] bg-clip-text text-transparent">
            Training & Development Areas
          </h3>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              "AI & Workplace Productivity",
              "Emotional Intelligence",
              "Project Management",
              "Public Sector Training",
              "Corporate Training",
              "Leadership Development",
              "Excel & Data Analytics",
              "Practical Data Science",
              "SAP / HANA",
              "Warehouse Management Systems",
              "Electrical & Electronics Training",
              "Brand Management",
              "Digital Transformation",
              "Workplace Optimization",
              "Technology Skills Development",
              "AI Tools for Business",
              "Industrial Skills Training",
              "Professional Development",
            ].map((item, i) => (

              <motion.div
                key={i}
                whileHover={{
                  scale: 1.04,
                  rotateX: 4,
                  rotateY: 4,
                }}
                className="relative overflow-hidden p-6 rounded-2xl bg-white/80 backdrop-blur-lg border border-[#D4AF37]/10 shadow-lg group"
              >

                {/* GOLD SHEEN */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                <h4 className="relative z-10 text-lg font-semibold text-[#0B1D39]">
                  {item}
                </h4>

              </motion.div>

            ))}

          </div>

        </motion.section>

        {/* CORE VALUES */}
        <motion.section
          ref={valuesRef}
          initial={{
            opacity: 0,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >

          <h3 className="text-4xl font-bold mb-10 text-center bg-gradient-to-r from-[#D4AF37] to-[#0B1D39] bg-clip-text text-transparent">
            Our Core Values
          </h3>

          <div className="grid md:grid-cols-2 gap-6">

            {[
              {
                title: "Practical Excellence",
                desc: "Training designed for direct workplace application and measurable impact.",
              },

              {
                title: "Innovation",
                desc: "Integrating AI, technology, and modern systems into learning and productivity.",
              },

              {
                title: "Leadership",
                desc: "Developing confident professionals capable of leading transformation.",
              },

              {
                title: "Industry Relevance",
                desc: "Delivering skills aligned with current workplace and industry demands.",
              },

            ].map((val, i) => (

              <motion.div
                key={i}
                whileHover={{
                  scale: 1.04,
                  rotateX: 4,
                  rotateY: 4,
                }}
                className="relative overflow-hidden p-6 rounded-2xl bg-white/80 backdrop-blur-lg border border-[#D4AF37]/10 shadow-lg group"
              >

                {/* GOLD SHEEN */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                <h4 className="relative z-10 text-2xl font-semibold text-[#D4AF37]">
                  {val.title}
                </h4>

                <p className="relative z-10 text-gray-600 mt-3 leading-relaxed">
                  {val.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </motion.section>

      </main>
    </div>
  );
}