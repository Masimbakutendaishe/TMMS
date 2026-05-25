import { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function AboutUsPage() {

  const team = [
    {
      name: "Strategic Innovation Team",
      role: "Technology & Solutions Leadership",
      image: "/ceo.jpg",
      bio: "Leads enterprise transformation initiatives across AI systems, digital infrastructure, software platforms, and intelligent automation solutions.",
    },

    {
      name: "Software Engineering Division",
      role: "Mobile • Web • Systems Development",
      image: "/cto.jpg",
      bio: "Designs scalable mobile applications, enterprise web platforms, cloud systems, dashboards, and integrated digital ecosystems for modern businesses.",
    },

    {
      name: "AI & Data Solutions Team",
      role: "Artificial Intelligence & Automation",
      image: "/engineer.jpg",
      bio: "Develops intelligent AI-powered systems, machine learning models, automation workflows, predictive analytics, and practical AI business integrations.",
    },

    {
      name: "Energy & Security Solutions",
      role: "Solar & CCTV Infrastructure",
      image: "/datascientist.jpg",
      bio: "Implements modern solar energy systems, smart surveillance infrastructure, CCTV deployments, remote monitoring systems, and security integrations.",
    },

    {
      name: "Consulting & Digital Transformation",
      role: "Business Consultancy",
      image: "/designer.jpg",
      bio: "Provides strategic technology consulting, systems optimization, digital transformation planning, workflow modernization, and enterprise solution advisory services.",
    },

    {
      name: "Creative & Material Development",
      role: "Training & Technical Content",
      image: "/ceo.jpg",
      bio: "Develops modern digital learning materials, technical documentation, branded educational content, multimedia systems, and interactive training resources.",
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
          border border-white/20
          bg-white/10
          backdrop-blur-2xl
          shadow-[0_20px_60px_rgba(0,0,0,0.18)]
          p-8
        "
      >

        {/* Silver Shine */}
        <div className="
          absolute inset-0
          bg-gradient-to-r
          from-transparent
          via-white/20
          to-transparent
          -translate-x-full
          hover:translate-x-full
          transition-transform
          duration-1000
        " />

        {/* Ambient Glow */}
        <div className="
          absolute -top-20 -right-20
          w-40 h-40
          bg-white/20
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
      bg-[#f4f7fb]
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

      {/* WHITE OVERLAY */}
      <div className="
        absolute inset-0
        bg-gradient-to-br
        from-white/90
        via-[#f8fafc]/80
        to-[#eef2f7]/90
      " />

      {/* SILVER BLOBS */}
      <div className="
        absolute -top-40 -left-40
        w-[450px] h-[450px]
        bg-gray-300/30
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
              from-[#7d8796]
              via-[#d6d9de]
              to-[#3c4657]
              bg-clip-text
              text-transparent
            "
          >
            TEEMSHE SOLUTIONS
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
              max-w-4xl
              mx-auto
              leading-relaxed
            "
          >
            TEEMSHE is a modern technology and solutions company focused on
            intelligent software systems, AI innovation, enterprise digital
            transformation, renewable energy infrastructure, surveillance systems,
            consultancy, and scalable business technologies built for the future.
          </motion.p>

        </div>

        {/* FEATURE STRIP */}
        <div className="
          flex flex-wrap
          justify-center
          gap-3
          mb-20
        ">

          {[
            "Mobile Development",
            "Web Development",
            "Systems Development",
            "AI Solutions",
            "Solar Energy",
            "CCTV Surveillance",
            "Consultancy",
            "Automation",
            "Cloud Systems",
            "Material Development",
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
                border border-white/30
                text-gray-700
                text-sm
                shadow-md
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >
              {item}
            </motion.div>

          ))}

        </div>

        {/* TEAM / DIVISIONS */}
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
                border-4 border-white/50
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
                text-[#7d8796]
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