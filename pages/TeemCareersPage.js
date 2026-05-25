import { motion } from "framer-motion";
import { useState } from "react";

const jobs = [
  {
    title: "Frontend & Mobile Developer",
    location: "Remote / Hybrid",
    type: "Full-time",
    description:
      "Develop modern mobile applications and responsive web platforms for enterprise, education, and government solutions.",
  },

  {
    title: "AI Solutions Engineer",
    location: "Harare / Hybrid",
    type: "Contract",
    description:
      "Build intelligent AI-powered systems including automation tools, analytics platforms, machine learning applications, and business optimization solutions.",
  },

  {
    title: "Systems & Automation Developer",
    location: "Remote",
    type: "Full-time",
    description:
      "Design and develop scalable digital systems, workflow automation platforms, monitoring systems, and operational infrastructure solutions.",
  },

  {
    title: "Solar & CCTV Solutions Technician",
    location: "Field Based",
    type: "Full-time",
    description:
      "Deploy and maintain smart solar energy systems, CCTV surveillance infrastructure, and integrated security technologies for clients.",
  },

  {
    title: "UI/UX & Brand Material Designer",
    location: "Remote",
    type: "Part-time",
    description:
      "Create modern interfaces, company branding assets, training materials, presentations, and digital media content for client solutions.",
  },

  {
    title: "Technology Consultant",
    location: "Remote / On-Site",
    type: "Consultancy",
    description:
      "Work with businesses and institutions to identify digital transformation opportunities and implement scalable technology strategies.",
  },
];

export default function CareersPage() {
  const [hoveredJob, setHoveredJob] = useState(null);

  return (
    <div className="relative min-h-screen bg-[#f4f7fb] text-[#1f2937] overflow-hidden">

      {/* BACKGROUND VIDEO */}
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

      {/* SILVER + NAVY GLOWS */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-gray-300/40 rounded-full blur-[140px]" />
      <div className="absolute bottom-[-150px] right-[-120px] w-[350px] h-[350px] bg-[#0B1D39]/20 rounded-full blur-[150px]" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">

        {/* HERO */}
        <div className="text-center mb-16">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-[#0B1D39] via-gray-500 to-[#d9d9d9] bg-clip-text text-transparent"
          >
            Build The Future With TEEMSHE
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg max-w-3xl mx-auto mt-6 leading-relaxed"
          >
            TEEMSHE is a technology and solutions company delivering intelligent
            systems, AI innovation, software development, renewable energy
            solutions, surveillance technologies, consultancy services, and
            digital transformation infrastructure across industries.
          </motion.p>

        </div>

        {/* JOB GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {jobs.map((job, index) => (

            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-[28px] border border-gray-200 bg-white/80 backdrop-blur-xl p-7 shadow-[0_15px_40px_rgba(0,0,0,0.08)] cursor-pointer"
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

              {/* SILVER SHEEN */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-300/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

              {/* CARD GLOW */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-gray-200/20 via-transparent to-[#0B1D39]/10" />

              {/* CONTENT */}
              <div className="relative z-10">

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <h3 className="text-2xl font-bold text-[#0B1D39]">
                      {job.title}
                    </h3>

                    <p className="text-gray-500 mt-1 text-sm">
                      {job.location} • {job.type}
                    </p>

                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0B1D39] to-gray-500 flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">
                      T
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

                  <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0B1D39] via-gray-600 to-[#d9d9d9] text-white text-sm font-semibold shadow-lg hover:shadow-2xl transition-all duration-300">
                    Apply Now
                  </button>

                </motion.div>

              </div>

            </motion.div>

          ))}

        </div>

        {/* BOTTOM SECTION */}
        <div className="mt-24 text-center">

          <h2 className="text-3xl font-bold text-[#0B1D39] mb-4">
            Why Join TEEMSHE?
          </h2>

          <p className="max-w-4xl mx-auto text-gray-600 leading-relaxed text-lg">
            At TEEMSHE, you work on real-world systems and technologies that
            impact businesses, education, infrastructure, security, and digital
            transformation. From AI platforms and enterprise systems to solar
            energy and intelligent surveillance solutions, our work combines
            engineering, creativity, innovation, and practical problem-solving.
          </p>

        </div>

      </div>

    </div>
  );
}