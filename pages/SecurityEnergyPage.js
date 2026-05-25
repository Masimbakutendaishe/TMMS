'use client';

import { motion } from "framer-motion";

export default function SecurityEnergyPage() {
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
          Security &{" "}
          <span className="bg-gradient-to-r from-[#d9e1ea] via-white to-[#94a3b8] bg-clip-text text-transparent">
            Energy Solutions
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-lg text-white/60 max-w-3xl mx-auto leading-relaxed"
        >
          We design and deliver smart security and energy systems — including solar solutions,
          CCTV monitoring, access control, and intelligent infrastructure for modern organisations.
        </motion.p>

        <div className="mt-10 mx-auto w-24 h-[2px] bg-gradient-to-r from-transparent via-[#d9e1ea]/40 to-transparent" />

      </section>

      {/* CORE SOLUTIONS */}
      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 pb-24">

        {[
          {
            icon: "☀️",
            title: "Solar Energy Systems",
            desc: "Reliable solar power solutions — grid-tied, off-grid, and hybrid systems — designed to slash energy costs and support sustainable, uninterrupted operations."
          },
          {
            icon: "📷",
            title: "CCTV Monitoring",
            desc: "Advanced IP and HD surveillance systems with real-time monitoring, cloud or local recording, motion detection, and intelligent alert capabilities."
          },
          {
            icon: "🔐",
            title: "Access Control",
            desc: "Secure entry systems using biometric, RFID, keypad, and smart card authentication to protect people, assets, and facilities around the clock."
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

      {/* SERVICES */}
      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 pb-24">

        {[
          {
            icon: "🖥️",
            title: "Remote Monitoring & Support",
            desc: "24/7 continuous remote monitoring and system management — ensuring performance, security, and maximum uptime across all deployed infrastructure."
          },
          {
            icon: "🔧",
            title: "Field Installation & Maintenance",
            desc: "On-site installation, commissioning, preventive maintenance, and rapid technical support for all security and energy systems we deploy."
          }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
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

      {/* WHY SECTION */}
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
              Why TEEMSHE
            </span>
            <h2 className="text-3xl font-bold text-white mb-6">
              Reliable, Secure &{" "}
              <span className="bg-gradient-to-r from-[#d9e1ea] via-white to-[#94a3b8] bg-clip-text text-transparent">
                Energy Smart
              </span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
              Our solutions combine cutting-edge energy efficiency with advanced physical security technologies —
              protecting your operations, reducing costs, and ensuring continuous performance for your organisation.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { stat: "Solar", label: "Grid, Off-Grid & Hybrid" },
                { stat: "24/7", label: "Remote Monitoring" },
                { stat: "End-to-End", label: "Installation & Support" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <span className="text-2xl font-extrabold text-white">{item.stat}</span>
                  <span className="text-[#d9e1ea]/60 text-sm">{item.label}</span>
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
          <span className="relative z-10">Upgrade Your Security & Energy Systems</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        </motion.button>

      </section>

    </div>
  );
}