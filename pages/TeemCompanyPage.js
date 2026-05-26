'use client';

import { useRef } from "react";
import { motion } from "framer-motion";

export default function CompanyPage() {
  const missionRef = useRef(null);
  const servicesRef = useRef(null);
  const visionRef = useRef(null);
  const valuesRef = useRef(null);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative mt-5 bg-[#f8fafc] text-gray-800 overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <img
          src="/awit.jpg"
          alt="Background"
          className="w-full h-full object-cover opacity-[0.08]"
        />
      </div>

      {/* WHITE OVERLAY */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />

      {/* GOLD + NAVY ORBS */}
      <div className="absolute top-[-100px] left-[-100px] w-[350px] h-[350px] bg-[#D4AF37]/20 rounded-full blur-[140px] opacity-60"></div>
      <div className="absolute bottom-[-120px] right-[-100px] w-[350px] h-[350px] bg-[#0b1b33]/20 rounded-full blur-[140px] opacity-60"></div>

      {/* HERO SECTION */}
      <section className="relative h-[85vh] flex items-center justify-center text-center px-6 overflow-hidden">

        {/* FLOATING GLASS OBJECT */}
        <motion.div
          className="absolute w-[260px] h-[260px] rounded-[40px] backdrop-blur-2xl border border-white/40"
          style={{
            background:
              "linear-gradient(135deg, rgba(212,175,55,0.25), rgba(11,27,51,0.15))",
            boxShadow: "0 30px 100px rgba(0,0,0,0.12)",
            transformStyle: "preserve-3d",
          }}
          animate={{
            rotateY: 360,
            rotateX: 15,
            y: [0, -20, 0],
          }}
          transition={{
            rotateY: {
              repeat: Infinity,
              duration: 14,
              ease: "linear",
            },
            y: {
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut",
            },
          }}
        />

        {/* VIDEO OVERLAY */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-[0.04]"
        >
          <source src="/pagevid2.mp4" type="video/mp4" />
        </video>

        {/* HERO CONTENT */}
        <div className="relative z-10 max-w-5xl">

          {/* LOGO */}
          <motion.img
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            src="/Teemshelogo.png"
            alt="Teemshe Logo"
            className="w-28 h-28 object-contain mx-auto mb-6"
          />

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-[#0b1b33] via-[#D4AF37] to-[#0b1b33] bg-clip-text text-transparent"
          >
            TEEMSHE SOLUTIONS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-xl text-gray-600 leading-relaxed"
          >
            A modern solutions company delivering intelligent software systems,
            AI-powered technologies, solar energy solutions, CCTV surveillance systems,
            consultancy services, and digital transformation strategies for businesses,
            institutions, governments, and individuals.
          </motion.p>

          {/* NAVIGATION BUTTONS */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {[
              { label: "Mission", ref: missionRef },
              { label: "Services", ref: servicesRef },
              { label: "Vision", ref: visionRef },
              { label: "Values", ref: valuesRef },
            ].map((item, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollTo(item.ref)}
                className="px-6 py-3 rounded-full bg-white/70 backdrop-blur-xl border border-white shadow-lg hover:shadow-2xl hover:border-[#D4AF37]/40 transition-all"
              >
                {item.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 py-24 space-y-28">

        {/* MISSION */}
        <motion.section
          ref={missionRef}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#D4AF37]/20 to-[#0b1b33]/10 blur-2xl opacity-0 group-hover:opacity-100 transition duration-700"></div>

          <div className="relative p-10 rounded-3xl bg-white/70 backdrop-blur-2xl border border-white shadow-2xl">
            <h3 className="text-4xl font-bold mb-5 bg-gradient-to-r from-[#0b1b33] to-[#D4AF37] bg-clip-text text-transparent">
              Our Mission
            </h3>

            <p className="text-gray-600 text-lg leading-relaxed">
              Teemshe exists to build impactful, future-ready solutions that combine
              technology, innovation, and practical implementation. From enterprise
              systems and AI solutions to renewable energy and security infrastructure,
              we help organizations and individuals modernize operations, improve
              efficiency, and unlock growth through intelligent solutions.
            </p>
          </div>
        </motion.section>

        {/* SERVICES */}
        <motion.section
          ref={servicesRef}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <h3 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-[#0b1b33] to-[#D4AF37] bg-clip-text text-transparent">
            Our Solutions & Services
          </h3>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              {
                title: "Mobile Development",
                desc: "Modern Android and iOS applications built for scalability and performance."
              },
              {
                title: "Web Development",
                desc: "High-performance websites and platforms tailored for businesses and institutions."
              },
              {
                title: "Systems Development",
                desc: "Custom enterprise systems, automation platforms, and intelligent digital infrastructure."
              },
              {
                title: "AI Solutions",
                desc: "AI-powered systems, data intelligence, predictive models, and smart automation."
              },
              {
                title: "Solar Energy Solutions",
                desc: "Reliable solar installations and sustainable energy systems for homes and businesses."
              },
              {
                title: "CCTV Surveillance",
                desc: "Advanced security and surveillance systems for monitoring and protection."
              },
              {
                title: "Consultancy",
                desc: "Technology, digital transformation, operational efficiency, and strategy consulting."
              },
              {
                title: "Material Development",
                desc: "Professional learning materials, digital content, and structured training resources."
              },
              {
                title: "Digital Transformation",
                desc: "Helping organizations transition into modern intelligent ecosystems."
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                whileHover={{
                  y: -10,
                  rotateX: 4,
                  rotateY: 4,
                }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden p-7 rounded-3xl bg-white/80 backdrop-blur-xl border border-white shadow-xl group"
              >

                {/* GOLD SHINE */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                <h4 className="text-2xl font-semibold text-[#0b1b33] relative z-10">
                  {service.title}
                </h4>

                <p className="text-gray-600 mt-3 relative z-10">
                  {service.desc}
                </p>

              </motion.div>
            ))}

          </div>
        </motion.section>

        {/* VISION */}
        <motion.section
          ref={visionRef}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#0b1b33]/10 to-[#D4AF37]/20 blur-2xl opacity-0 group-hover:opacity-100 transition duration-700"></div>

          <div className="relative p-10 rounded-3xl bg-white/70 backdrop-blur-2xl border border-white shadow-2xl">
            <h3 className="text-4xl font-bold mb-5 bg-gradient-to-r from-[#0b1b33] to-[#D4AF37] bg-clip-text text-transparent">
              Our Vision
            </h3>

            <p className="text-gray-600 text-lg leading-relaxed">
              To become a globally recognized solutions company driving innovation,
              sustainability, security, and digital transformation through intelligent
              systems, practical technologies, and future-focused thinking.
            </p>
          </div>
        </motion.section>

        {/* VALUES */}
        <motion.section
          ref={valuesRef}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <h3 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-[#0b1b33] to-[#D4AF37] bg-clip-text text-transparent">
            Our Core Values
          </h3>

          <div className="grid md:grid-cols-2 gap-6">

            {[
              {
                title: "Innovation",
                desc: "Developing intelligent future-ready systems and technologies."
              },
              {
                title: "Excellence",
                desc: "Delivering high-quality solutions with precision and professionalism."
              },
              {
                title: "Integrity",
                desc: "Operating with transparency, trust, and ethical responsibility."
              },
              {
                title: "Impact",
                desc: "Creating practical real-world transformation through technology."
              }
            ].map((val, i) => (
              <motion.div
                key={i}
                whileHover={{
                  scale: 1.03,
                  rotateX: 5,
                  rotateY: 5,
                }}
                className="p-8 rounded-3xl bg-white/80 backdrop-blur-xl border border-white shadow-xl"
              >
                <h4 className="text-2xl font-semibold text-[#D4AF37]">
                  {val.title}
                </h4>

                <p className="text-gray-600 mt-3">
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