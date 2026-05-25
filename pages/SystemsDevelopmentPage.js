'use client';

import { motion } from "framer-motion";

export default function SystemsDevelopmentPage() {
  return (
    <div className="relative min-h-screen bg-[#071529] text-white overflow-hidden">

      {/* BACKGROUND GLOWS */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-[#d9e1ea]/10 blur-[130px] opacity-60 rounded-full" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-[#94a3b8]/10 blur-[130px] opacity-60 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#132848]/60 blur-[120px] rounded-full" />

      {/* HERO */}
      <section className="relative text-center py-28 px-6">

        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[#d9e1ea]/60 text-xs font-semibold tracking-[0.3em] uppercase mb-4 block"
        >
          TEEMSHE Solutions
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-extrabold text-white"
        >
          Systems{" "}
          <span className="bg-gradient-to-r from-[#d9e1ea] via-white to-[#94a3b8] bg-clip-text text-transparent">
            Development
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-lg text-white/60 max-w-3xl mx-auto leading-relaxed"
        >
          From access control and IoT automation to Arduino-based electronics and
          industrial systems — we engineer intelligent physical and digital solutions
          that bring your infrastructure to life.
        </motion.p>

        <div className="mt-10 mx-auto w-24 h-[2px] bg-gradient-to-r from-transparent via-[#d9e1ea]/40 to-transparent" />

      </section>

      {/* SERVICES GRID */}
      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 pb-24">

        {[
          {
            icon: "🔐",
            title: "Access Control Systems",
            desc: "Design and installation of biometric, RFID, keypad, and card-based access control systems for offices, facilities, and secure zones."
          },
          {
            icon: "📡",
            title: "IoT Solutions",
            desc: "End-to-end Internet of Things development — smart sensors, remote monitoring, real-time dashboards, and connected device ecosystems."
          },
          {
            icon: "⚡",
            title: "Electronics & Arduino",
            desc: "Custom electronics development using Arduino, Raspberry Pi, and microcontrollers for automation, prototyping, and embedded systems."
          },
          {
            icon: "🏭",
            title: "Industrial Automation",
            desc: "Automated control systems for manufacturing, logistics, and facility management — reducing manual effort and increasing operational efficiency."
          },
          {
            icon: "📷",
            title: "CCTV & Surveillance",
            desc: "Integrated CCTV surveillance systems with smart analytics, remote viewing, motion detection, and secure cloud or local storage."
          },
          {
            icon: "🔧",
            title: "System Integration",
            desc: "Seamlessly connecting hardware, software, and network infrastructure into unified, manageable, and scalable systems."
          }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.03, y: -4 }}
            className="group relative overflow-hidden p-8 rounded-3xl
              border border-[#c0c7d1]/15 backdrop-blur-2xl
              bg-gradient-to-br from-[#0B1D39]/90 via-[#132848]/80 to-[#1e2f4d]/70
              shadow-[0_20px_60px_rgba(0,0,0,0.35)]
              hover:border-[#d9e1ea]/30 transition-all duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#d9e1ea]/8 via-transparent to-transparent opacity-80" />
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#d9e1ea]/8 rounded-full blur-2xl" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/8 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] ease-out" />

            <div className="relative z-10">
              <span className="text-3xl mb-4 block">{item.icon}</span>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <div className="w-10 h-[2px] bg-gradient-to-r from-[#d9e1ea]/60 to-transparent mb-4" />
              <p className="text-white/60 text-base leading-relaxed">{item.desc}</p>
            </div>
          </motion.div>
        ))}

      </section>

      {/* PROCESS SECTION */}
      <section className="max-w-5xl mx-auto px-6 pb-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl p-12 text-center
            border border-[#c0c7d1]/15 backdrop-blur-2xl
            bg-gradient-to-br from-[#0B1D39]/90 via-[#132848]/80 to-[#1e2f4d]/70
            shadow-[0_20px_80px_rgba(0,0,0,0.4)]"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#d9e1ea]/8 via-transparent to-transparent" />
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-32 bg-[#d9e1ea]/8 rounded-full blur-3xl" />

          <div className="relative z-10">
            <span className="text-[#d9e1ea]/60 text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">
              Our Approach
            </span>
            <h2 className="text-3xl font-bold text-white mb-6">
              How We{" "}
              <span className="bg-gradient-to-r from-[#d9e1ea] via-white to-[#94a3b8] bg-clip-text text-transparent">
                Engineer Systems
              </span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
              We follow a structured process — from requirements gathering and circuit/system design,
              through prototyping and testing, to full deployment and ongoing support.
            </p>

            <div className="mt-10 grid grid-cols-4 gap-4">
              {["Consult", "Design", "Build & Test", "Deploy"].map((step, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-full border border-[#d9e1ea]/30 bg-[#d9e1ea]/10 flex items-center justify-center text-[#d9e1ea] font-bold text-sm">
                    {i + 1}
                  </div>
                  <span className="text-[#d9e1ea]/80 text-sm font-medium">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </section>

      {/* CTA */}
      <section className="pb-28 text-center">

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="group relative overflow-hidden inline-block px-12 py-5 rounded-2xl font-semibold
            text-[#0B1D39] bg-gradient-to-r from-[#d9e1ea] to-[#ffffff]
            shadow-[0_4px_30px_rgba(192,199,209,0.3)]
            hover:shadow-[0_8px_40px_rgba(192,199,209,0.5)]
            transition-all duration-300"
        >
          <span className="relative z-10">Start Your Project With Us</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        </motion.button>

      </section>

    </div>
  );
}