import { motion } from "framer-motion";
import { useState } from "react";

const jobs = [
  {
    title: "AI & Digital Skills Facilitator",
    location: "Johannesburg / Hybrid",
    type: "Full-time",
    description:
      "Train learners and professionals in AI workplace tools, prompt engineering, digital productivity, automation, and emerging technologies used in modern industries.",
  },

  {
    title: "Project Management Trainer",
    location: "Remote",
    type: "Contract",
    description:
      "Deliver practical project management and workplace optimization programmes for corporate, government, and public sector organizations.",
  },

  {
    title: "SAP/HANA & Enterprise Systems Lecturer",
    location: "Hybrid",
    type: "Part-time",
    description:
      "Facilitate enterprise systems training including SAP/HANA, warehouse management systems, ERP fundamentals, and business process optimization.",
  },

  {
    title: "Electrical & Electronics Facilitator",
    location: "On-Site",
    type: "Full-time",
    description:
      "Provide accredited practical training in electrical systems, electronics, industrial technologies, and workplace-ready technical skills.",
  },

  {
    title: "Corporate Training Consultant",
    location: "Remote / Client Sites",
    type: "Consultancy",
    description:
      "Work with organizations to design customized corporate learning programmes focused on leadership, productivity, emotional intelligence, and workforce transformation.",
  },

  {
    title: "Data Science & AI Instructor",
    location: "Remote",
    type: "Full-time",
    description:
      "Teach practical data science, AI applications, business analytics, Excel automation, and intelligent workplace systems using real-world tools and datasets.",
  },

  {
    title: "Public Sector Training Specialist",
    location: "Pretoria / Hybrid",
    type: "Contract",
    description:
      "Deliver accredited public sector training programmes focused on compliance, governance, administration, leadership, and operational efficiency.",
  },

  {
    title: "Leadership & Brand Management Facilitator",
    location: "Remote",
    type: "Part-time",
    description:
      "Train professionals in leadership development, communication, branding strategy, workplace influence, and organizational growth skills.",
  },
];

export default function CareersPage() {
  const [hoveredJob, setHoveredJob] = useState(null);

  return (
    <div className="relative min-h-screen bg-[#f8f9fc] text-[#1f2937] overflow-hidden">

      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-[0.08] z-0"
      >
        <source src="/teamvid.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* GOLD GLOWS */}
      <div className="absolute top-[-120px] left-[-100px] w-[350px] h-[350px] bg-[#D4AF37]/20 rounded-full blur-[140px]" />

      <div className="absolute bottom-[-150px] right-[-120px] w-[350px] h-[350px] bg-[#0B1D39]/20 rounded-full blur-[160px]" />

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">

        {/* HERO */}
        <div className="text-center mb-16">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-[#D4AF37] via-[#f3d57b] to-[#0B1D39] bg-clip-text text-transparent"
          >
            Build The Future With Zenith College
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-4xl mx-auto mt-6 leading-relaxed"
          >
            Zenith College is an accredited South African education and training
            institution offering QCTO, SETA, and workplace-aligned programmes
            focused on practical skills development, AI transformation,
            leadership, business productivity, technical education, and digital
            workforce advancement.
          </motion.p>

          {/* ACCREDITATION TAGS */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">

            {[
              "QCTO Accredited",
              "SETA Training",
              "Corporate Training",
              "AI Workplace Skills",
              "Public Sector Training",
              "Practical Skills Development",
            ].map((tag, idx) => (

              <div
                key={idx}
                className="px-4 py-2 rounded-full bg-white/80 border border-[#D4AF37]/30 text-[#D4AF37] text-sm font-medium shadow-sm backdrop-blur-md"
              >
                {tag}
              </div>

            ))}

          </div>

        </div>

        {/* JOBS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {jobs.map((job, index) => (

            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-[28px] border border-[#D4AF37]/15 bg-white/80 backdrop-blur-xl p-7 shadow-[0_15px_40px_rgba(0,0,0,0.08)] cursor-pointer"
              whileHover={{
                scale: 1.02,
                rotateX: 2,
                rotateY: -2,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
              }}
              onMouseEnter={() => setHoveredJob(index)}
              onMouseLeave={() => setHoveredJob(null)}
            >

              {/* GOLD SHEEN */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

              {/* GLOW */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-[#D4AF37]/10 via-transparent to-[#0B1D39]/10" />

              {/* CONTENT */}
              <div className="relative z-10">

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <h3 className="text-2xl font-bold text-[#0B1D39]">
                      {job.title}
                    </h3>

                    <p className="text-[#D4AF37] mt-1 text-sm font-medium">
                      {job.location} • {job.type}
                    </p>

                  </div>

                  {/* ICON */}
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#f3d57b] flex items-center justify-center shadow-lg">

                    <span className="text-[#0B1D39] font-bold text-lg">
                      Z
                    </span>

                  </div>

                </div>

                <p className="text-gray-600 mt-5 leading-relaxed">
                  {job.description}
                </p>

                {/* APPLY BUTTON */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: hoveredJob === index ? 1 : 0,
                    y: hoveredJob === index ? 0 : 10,
                  }}
                  transition={{ duration: 0.25 }}
                  className="mt-6"
                >

                  <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#f3d57b] text-[#0B1D39] text-sm font-bold shadow-lg hover:shadow-2xl transition-all duration-300">
                    Apply Now
                  </button>

                </motion.div>

              </div>

            </motion.div>

          ))}

        </div>

        {/* BOTTOM SECTION */}
        <div className="mt-24 text-center">

          <h2 className="text-3xl font-bold text-[#0B1D39] mb-5">
            Why Zenith College?
          </h2>

          <p className="max-w-5xl mx-auto text-gray-600 leading-relaxed text-lg">
            Zenith College bridges the gap between education and real workplace
            demands through accredited, practical, and future-focused training.
            Our programmes empower students, professionals, organizations, and
            public sector institutions with modern skills in AI, leadership,
            project management, SAP/HANA, workplace optimization, technical
            systems, data science, digital transformation, and productivity
            enhancement using emerging technologies.
          </p>

        </div>

      </div>

    </div>
  );
}