'use client';

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const gold = "#D4AF37";
const goldLight = "#f5d77b";
const navy = "#071529";
const navyMid = "#0B1D39";
const navyLight = "#132848";

const liquidGlass = {
  background: "rgba(11, 29, 57, 0.45)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(212, 175, 55, 0.18)",
  boxShadow: "0 8px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(212,175,55,0.12)",
};

const cardGlass = {
  background: "rgba(11, 29, 57, 0.55)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(212, 175, 55, 0.15)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(212,175,55,0.1)",
};

export default function AccreditedTraining() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const sections = [
    {
      id: "qcto",
      badge: "QCTO Accredited",
      title: "Quality Council for Trades & Occupations",
      subtitle: "National Occupational Qualifications",
      description: "Zenith College holds full QCTO accreditation, authorising us to offer nationally recognised occupational qualifications and part-qualifications across a wide range of disciplines. Our QCTO programmes are designed to meet South Africa's national skills development objectives and equip learners with competencies that are directly applicable in the workplace.",
      highlight: "All qualifications are registered on the National Qualifications Framework (NQF) and are recognised by employers across South Africa.",
      offerings: [
        { title: "Occupational Certificates", desc: "Structured programmes combining theoretical knowledge with practical workplace application, leading to nationally recognised occupational certificates." },
        { title: "Part-Qualifications", desc: "Modular learning pathways allowing professionals to build qualifications progressively around their work schedules." },
        { title: "Skills Programmes", desc: "Short focused programmes targeting specific occupational competencies aligned to QCTO unit standards." },
        { title: "RPL Assessments", desc: "Recognition of Prior Learning assessments for experienced professionals seeking formal certification of existing skills." },
        { title: "Learnership Programmes", desc: "Structured work-based learning programmes that combine institutional learning with workplace experience leading to NQF qualifications." },
        { title: "Foundational Learning", desc: "Core literacy and numeracy programmes that underpin occupational learning and workplace readiness." },
      ],
      stats: [{ val: "NQF", label: "Registered" }, { val: "QCTO", label: "Accredited" }, { val: "100%", label: "Compliant" }],
    },
    {
      id: "seta",
      badge: "SETA Accredited",
      title: "Sector Education & Training Authority",
      subtitle: "Industry-Aligned Skills Development",
      description: "Our SETA accreditations span multiple sectors, enabling Zenith College to deliver subsidised and funded training programmes that meet specific industry requirements. SETA accreditation guarantees that our programmes are developed in consultation with industry bodies and reflect the real skills needs of South African employers.",
      highlight: "Organisations that send employees for SETA-accredited training may qualify for mandatory and discretionary grant funding.",
      offerings: [
        { title: "Learnerships with Funding", desc: "SETA-funded learnerships enabling employers to upskill employees at reduced or no cost through grant mechanisms." },
        { title: "Skills Programmes", desc: "Short unit-standard-based programmes registered with relevant SETAs, contributing towards full qualifications." },
        { title: "Internship & Workplace Training", desc: "Structured internship programmes supporting youth employment and practical skills development in the workplace." },
        { title: "B-BBEE Skills Spend", desc: "Training solutions that contribute to your organisation's B-BBEE scorecard under the Skills Development element." },
        { title: "Grant Application Support", desc: "End-to-end support for employers to access mandatory and discretionary grants from their relevant SETA." },
        { title: "Sector-Specific Programmes", desc: "Customised training aligned to the specific needs of your sector, developed in partnership with the relevant SETA." },
      ],
      stats: [{ val: "Multi", label: "SETA Accredited" }, { val: "Grant", label: "Support" }, { val: "B-BBEE", label: "Compliant" }],
    },
    {
      id: "trainingpartnerships",
      badge: "Training Partnerships",
      title: "Strategic Training Partnerships",
      subtitle: "Collaborative Excellence in Skills Development",
      description: "Zenith College actively partners with organisations, government departments, corporates, and international bodies to co-develop and deliver world-class training solutions. Our partnership model is built on mutual value creation — combining our accreditation expertise and training capability with our partners' industry knowledge and reach.",
      highlight: "We are an approved training partner for organisations across Southern Africa and beyond, with a track record of successful partnership delivery.",
      offerings: [
        { title: "Corporate Partnership Programmes", desc: "Custom-built training partnerships with corporates to deliver accredited and non-accredited programmes aligned to your workforce strategy." },
        { title: "Government & Public Sector", desc: "Preferred supplier agreements with government departments for public sector capacity building and compliance training." },
        { title: "International Qualifications", desc: "Partnership programmes offering internationally benchmarked qualifications recognised beyond South African borders." },
        { title: "White-Label Training Delivery", desc: "We design and deliver training on behalf of partner organisations, maintaining full quality assurance and accreditation compliance." },
        { title: "Joint Venture Programmes", desc: "Co-branded training initiatives combining Zeniths accreditation with a partner's subject matter expertise." },
        { title: "Community & NGO Partnerships", desc: "Social impact training partnerships with NGOs and community organisations to extend skills development to underserved communities." },
      ],
      stats: [{ val: "Pan-Africa", label: "Reach" }, { val: "Multi-sector", label: "Partners" }, { val: "Certified", label: "Delivery" }],
    },
  ];

  return (
    <div style={{ background: navy, minHeight: "100vh", color: "white", overflow: "hidden" }}>

      {/* Global background effects */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: -200, left: -200, width: 600, height: 600, background: `radial-gradient(circle, ${gold}18 0%, transparent 70%)`, borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: -200, right: -200, width: 500, height: 500, background: `radial-gradient(circle, ${gold}10 0%, transparent 70%)`, borderRadius: "50%" }} />
        <div style={{ position: "absolute", top: "40%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 400, background: `radial-gradient(ellipse, ${navyLight}80 0%, transparent 70%)` }} />
      </div>

      {/* HERO */}
      <section ref={heroRef} style={{ position: "relative", minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 80px", zIndex: 1 }}>
        <motion.div style={{ y: heroY, opacity: heroOpacity }}>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 28, padding: "8px 24px", borderRadius: 50, ...liquidGlass }}
          >
          
            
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
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)", fontWeight: 700, lineHeight: 1.05, marginBottom: 24, letterSpacing: "-0.02em" }}
          >
            Accredited
            <br />
            <span style={{ background: `linear-gradient(135deg, ${gold}, ${goldLight}, ${gold})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Training Excellence
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ fontSize: "1.25rem", color: "rgba(255,255,255,0.65)", maxWidth: 640, margin: "0 auto 48px", lineHeight: 1.7, fontFamily: "'Lato', sans-serif", fontWeight: 300 }}
          >
            Nationally recognised qualifications backed by QCTO and SETA accreditations —
            empowering individuals and organisations across South Africa and beyond.
          </motion.p>

          {/* Scroll indicator links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}
          >
            {["QCTO Accredited", "SETA Accredited", "Training Partnerships"].map((label, i) => (
              <a key={i} href={`#${["qcto","seta","trainingpartnerships"][i]}`}
                style={{ padding: "10px 24px", borderRadius: 50, background: "rgba(212,175,55,0.1)", border: `1px solid ${gold}40`, color: gold, fontSize: 13, fontFamily: "'Montserrat', sans-serif", fontWeight: 600, letterSpacing: "0.08em", textDecoration: "none", transition: "all 0.3s", cursor: "pointer" }}
                onMouseEnter={e => { e.target.style.background = `${gold}25`; e.target.style.boxShadow = `0 0 24px ${gold}30`; }}
                onMouseLeave={e => { e.target.style.background = "rgba(212,175,55,0.1)"; e.target.style.boxShadow = "none"; }}
              >
                {label}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", width: 120, height: 1, background: `linear-gradient(90deg, transparent, ${gold}, transparent)` }}
        />
      </section>

      {/* SECTIONS */}
      {sections.map((section, sIdx) => (
        <section key={section.id} id={section.id} style={{ position: "relative", padding: "100px 24px", zIndex: 1 }}>

          {/* Section background accent */}
          <div style={{ position: "absolute", [sIdx % 2 === 0 ? "left" : "right"]: -100, top: "20%", width: 400, height: 400, background: `radial-gradient(circle, ${gold}08 0%, transparent 70%)`, pointerEvents: "none" }} />

          <div style={{ maxWidth: 1200, margin: "0 auto" }}>

            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ marginBottom: 64, textAlign: "center" }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20, padding: "6px 20px", borderRadius: 50, background: `${gold}15`, border: `1px solid ${gold}30` }}>
                <span style={{ color: gold, fontSize: 11, fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.25em", fontWeight: 700, textTransform: "uppercase" }}>{section.badge}</span>
              </div>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 700, marginBottom: 12, lineHeight: 1.1 }}>
                {section.title}
              </h2>
              <p style={{ color: gold, fontFamily: "'Montserrat', sans-serif", fontSize: 13, letterSpacing: "0.2em", fontWeight: 600, textTransform: "uppercase", marginBottom: 24 }}>
                {section.subtitle}
              </p>
              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.1rem", maxWidth: 780, margin: "0 auto", lineHeight: 1.8, fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                {section.description}
              </p>
            </motion.div>

            {/* Highlight box */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{ ...liquidGlass, borderRadius: 20, padding: "24px 32px", marginBottom: 56, display: "flex", alignItems: "center", gap: 20, maxWidth: 900, margin: "0 auto 56px" }}
            >
              <div style={{ width: 4, height: 60, borderRadius: 4, background: `linear-gradient(180deg, ${gold}, ${goldLight})`, flexShrink: 0 }} />
              <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1rem", lineHeight: 1.7, fontFamily: "'Lato', sans-serif", fontWeight: 400, margin: 0 }}>
                {section.highlight}
              </p>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              style={{ display: "flex", justifyContent: "center", gap: 32, marginBottom: 64, flexWrap: "wrap" }}
            >
              {section.stats.map((s, i) => (
                <div key={i} style={{ ...cardGlass, borderRadius: 16, padding: "20px 36px", textAlign: "center", minWidth: 140 }}>
                  <div style={{ fontSize: "1.8rem", fontWeight: 700, background: `linear-gradient(135deg, ${gold}, ${goldLight})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 4 }}>{s.val}</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.2em", textTransform: "uppercase" }}>{s.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Offerings grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
              {section.offerings.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  whileHover={{ y: -6, boxShadow: `0 30px 80px rgba(0,0,0,0.5), 0 0 40px ${gold}15` }}
                  style={{ ...cardGlass, borderRadius: 20, padding: "32px", cursor: "default", transition: "box-shadow 0.4s, border-color 0.4s", position: "relative", overflow: "hidden" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = `${gold}40`}
                  onMouseLeave={e => e.currentTarget.style.borderColor = `${gold}15`}
                >
                  {/* Gold corner accent */}
                  <div style={{ position: "absolute", top: 0, right: 0, width: 60, height: 60, background: `radial-gradient(circle at top right, ${gold}15, transparent 70%)` }} />
                  {/* Number */}
                  <div style={{ fontSize: "2.5rem", fontWeight: 700, color: `${gold}20`, fontFamily: "'Cormorant Garamond', serif", lineHeight: 1, marginBottom: 16 }}>0{i + 1}</div>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: 12, color: "white", lineHeight: 1.3 }}>{item.title}</h3>
                  <div style={{ width: 32, height: 2, background: `linear-gradient(90deg, ${gold}, transparent)`, marginBottom: 16, borderRadius: 2 }} />
                  <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.95rem", lineHeight: 1.75, fontFamily: "'Lato', sans-serif", fontWeight: 300, margin: 0 }}>{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Section divider */}
          {sIdx < sections.length - 1 && (
            <div style={{ maxWidth: 1200, margin: "80px auto 0", height: 1, background: `linear-gradient(90deg, transparent, ${gold}25, transparent)` }} />
          )}
        </section>
      ))}

      {/* CTA */}
      <section style={{ position: "relative", padding: "100px 24px", textAlign: "center", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ ...liquidGlass, borderRadius: 32, padding: "64px 48px", maxWidth: 800, margin: "0 auto" }}
        >
          <div style={{ position: "absolute", inset: 0, borderRadius: 32, background: `radial-gradient(ellipse at 50% 0%, ${gold}12, transparent 60%)`, pointerEvents: "none" }} />
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, marginBottom: 16 }}>
            Start Your Accredited Learning Journey
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.05rem", marginBottom: 40, lineHeight: 1.7, fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
            Join thousands of learners and professionals who have advanced their careers through Zenith Colleges nationally accredited programmes.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: `0 12px 48px ${gold}50` }}
            whileTap={{ scale: 0.97 }}
            style={{ padding: "16px 48px", borderRadius: 50, background: `linear-gradient(135deg, ${gold}, ${goldLight})`, border: "none", color: navy, fontSize: "1rem", fontFamily: "'Montserrat', sans-serif", fontWeight: 700, letterSpacing: "0.08em", cursor: "pointer", boxShadow: `0 8px 32px ${gold}30` }}
          >
            ENQUIRE NOW
          </motion.button>
        </motion.div>
      </section>

    </div>
  );
}