import { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function AboutUsPage() {

  const team = [
    {
      name: "Executive Leadership",
      role: "Academic & Strategic Management",
      image: "/ceo.jpg",
      bio: "Leads institutional growth, accreditation strategy, academic partnerships, and workforce transformation initiatives across multiple industries.",
    },

    {
      name: "Corporate Training Division",
      role: "Workplace Skills Development",
      image: "/cto.jpg",
      bio: "Delivers accredited and practical workplace training programmes focused on productivity, leadership, emotional intelligence, compliance, and organizational performance.",
    },

    {
      name: "Technology & AI Training",
      role: "Digital Transformation & AI",
      image: "/engineer.jpg",
      bio: "Provides practical AI, automation, Excel, data science, SAP/HANA, digital systems, and workplace technology training aligned with modern industry demands.",
    },

    {
      name: "Engineering & Technical Faculty",
      role: "Electrical • Electronics • Technical Skills",
      image: "/datascientist.jpg",
      bio: "Specializes in electrical, electronics, engineering systems, technical operations, warehouse systems, and industrial skills development programmes.",
    },

    {
      name: "Public & Corporate Sector Training",
      role: "Leadership & Professional Development",
      image: "/designer.jpg",
      bio: "Facilitates project management, leadership development, brand management, public sector capacity building, and high-performance workforce programmes.",
    },

    {
      name: "Research & Innovation Unit",
      role: "Future Skills & Industry Innovation",
      image: "/ceo.jpg",
      bio: "Develops future-focused learning programmes integrating AI productivity systems, workplace optimization, analytics, innovation strategy, and practical business intelligence.",
    },
  ];

  // 3D Tilt Card
  function TiltCard({ children }) {

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(
      y,
      [-50, 50],
      [14, -14]
    );

    const rotateY = useTransform(
      x,
      [-50, 50],
      [-14, 14]
    );

    function handleMouseMove(event) {

      const rect =
        event.currentTarget.getBoundingClientRect();

      const posX =
        event.clientX -
        rect.left -
        rect.width / 2;

      const posY =
        event.clientY -
        rect.top -
        rect.height / 2;

      x.set(posX);
      y.set(posY);
    }

    function handleMouseLeave() {
      x.set(0);
      y.set(0);
    }

    return (

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1000,
          cursor: "pointer",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{
          scale: 1.03,
          y: -8,
        }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
        }}
        className="
          relative overflow-hidden
          rounded-[30px]
          border border-[#D4AF37]/20
          bg-white/10
          backdrop-blur-2xl
          shadow-[0_20px_60px_rgba(0,0,0,0.18)]
          p-8
        "
      >

        {/* GOLD SHEEN */}
        <div className="
          absolute inset-0
          bg-gradient-to-r
          from-transparent
          via-[#D4AF37]/20
          to-transparent
          -translate-x-full
          hover:translate-x-full
          transition-transform
          duration-1000
        " />

        {/* GOLD GLOW */}
        <div className="
          absolute -top-20 -right-20
          w-40 h-40
          bg-[#D4AF37]/20
          rounded-full
          blur-3xl
        " />

        <div className="relative z-10">
          {children}
        </div>

      </motion.div>
    );
  }

  return (

    <div className="
      relative min-h-screen
      bg-[#f8f9fc]
      text-[#1f2937]
      overflow-hidden
    ">

      {/* BACKGROUND VIDEO */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="
          absolute top-0 left-0
          w-full h-full
          object-cover
          opacity-[0.08]
          z-0
        "
      >
        <source src="/teamvid.mp4" type="video/mp4" />
      </video>

      {/* OVERLAY */}
      <div className="
        absolute inset-0
        bg-gradient-to-br
        from-white/90
        via-[#fffdf8]/85
        to-[#f8f5ec]/90
      " />

      {/* GOLD BLOBS */}
      <div className="
        absolute -top-40 -left-40
        w-[450px] h-[450px]
        bg-[#D4AF37]/20
        rounded-full
        blur-[140px]
      " />

      <div className="
        absolute bottom-0 right-0
        w-[450px] h-[450px]
        bg-[#0b1b33]/10
        rounded-full
        blur-[160px]
      " />

      {/* MAIN CONTENT */}
      <div className="
        relative z-10
        max-w-7xl
        mx-auto
        px-6
        py-20
      ">

        {/* HEADER */}
        <div className="text-center mb-16">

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
            className="
              text-5xl md:text-6xl
              font-extrabold
              tracking-wide
              bg-gradient-to-r
              from-[#D4AF37]
              via-[#f5d77b]
              to-[#9f7928]
              bg-clip-text
              text-transparent
            "
          >
            ZENITH COLLEGE
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.2,
            }}
            className="
              mt-6
              text-lg
              text-gray-600
              max-w-5xl
              mx-auto
              leading-relaxed
            "
          >
            Zenith College is a modern accredited education, training, and workforce
            development institution focused on practical skills, corporate growth,
            digital transformation, AI integration, and industry-aligned professional
            development. Accredited through QCTO and SETA-aligned frameworks in South Africa,
            Zenith delivers future-focused learning designed for both public and private sectors.
          </motion.p>

        </div>

        {/* FEATURE TAGS */}
        <div className="
          flex flex-wrap
          justify-center
          gap-3
          mb-20
        ">

          {[
            "QCTO Accredited",
            "SETA Training",
            "Corporate Training",
            "Public Sector Training",
            "AI Workplace Training",
            "SAP/HANA",
            "Project Management",
            "Emotional Intelligence",
            "Leadership Development",
            "Warehouse Systems",
            "Electrical Training",
            "Electronics Training",
            "Excel & Productivity",
            "Data Science",
            "AI Productivity Systems",
            "Digital Skills",
            "Brand Management",
            "Technology Training",
          ].map((item, idx) => (

            <motion.div
              key={idx}
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: idx * 0.05,
              }}
              className="
                px-4 py-2
                rounded-full
                bg-white/70
                backdrop-blur-xl
                border border-[#D4AF37]/20
                text-gray-700
                text-sm
                shadow-md
                hover:shadow-xl
                hover:-translate-y-1
                hover:border-[#D4AF37]/50
                transition-all
                duration-300
              "
            >
              {item}
            </motion.div>

          ))}

        </div>

        {/* DIVISIONS */}
        <div className="
          grid grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-10
        ">

          {team.map((member, idx) => (

            <TiltCard key={idx}>

              <div className="
                w-28 h-28
                mx-auto mb-5
                rounded-full
                overflow-hidden
                border-4 border-white/60
                shadow-xl
              ">

                <img
                  src={member.image}
                  alt={member.name}
                  className="
                    w-full h-full
                    object-cover
                  "
                />

              </div>

              <h3 className="
                text-2xl
                font-bold
                text-center
                text-[#1f2937]
                mb-2
              ">
                {member.name}
              </h3>

              <p className="
                text-center
                text-[#D4AF37]
                font-semibold
                mb-4
              ">
                {member.role}
              </p>

              <p className="
                text-sm
                text-gray-600
                leading-relaxed
                text-center
              ">
                {member.bio}
              </p>

            </TiltCard>

          ))}

        </div>

      </div>

    </div>
  );
}