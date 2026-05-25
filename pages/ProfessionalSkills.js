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

export default function ProfessionalSkills() {

  const sections = [
    {
      id: "projectmanagement",
      badge: "Project Management",
      title: "Master the Art of Project Delivery",
      subtitle: "From Planning to Successful Execution",
      description: "Zenith College's Project Management programmes equip professionals with the frameworks, tools, and leadership capabilities needed to plan, execute, and close projects on time, within budget, and to scope. Our courses span foundational to advanced levels and are aligned to internationally recognised methodologies.",
      highlight: "Our Project Management programmes are aligned to PMI, PRINCE2, and Agile frameworks — preparing you for global certification and workplace application.",
      modules: [
        { icon: "📋", title: "Project Planning & Scope Management", desc: "Master work breakdown structures, scope definition, project charters, and baseline planning to set every project up for success from day one." },
        { icon: "⏱️", title: "Time & Schedule Management", desc: "Develop expertise in Gantt charts, critical path analysis, resource scheduling, and milestone tracking to keep projects on track." },
        { icon: "💰", title: "Budget & Cost Control", desc: "Learn earned value management, cost estimation, budget forecasting, and variance analysis to deliver projects within financial constraints." },
        { icon: "⚠️", title: "Risk Management", desc: "Identify, assess, and mitigate project risks using proven frameworks — turning uncertainty into manageable, quantified factors." },
        { icon: "🔄", title: "Agile & Scrum Methodology", desc: "Practical Agile project management using Scrum, Kanban, and hybrid approaches for dynamic, fast-moving environments." },
        { icon: "🤝", title: "Stakeholder & Communication Management", desc: "Build strategies for stakeholder engagement, reporting, conflict resolution, and cross-functional team communication." },
        { icon: "📊", title: "MS Project & PM Tools", desc: "Hands-on training with Microsoft Project, Asana, Monday.com, and other leading project management platforms." },
        { icon: "🏆", title: "PMP & PRINCE2 Exam Preparation", desc: "Structured preparation for internationally recognised certifications with mock exams, study guides, and expert coaching." },
      ],
      outcomes: ["Confident project leadership", "On-time, on-budget delivery", "International certification readiness", "Agile team facilitation"],
    },
    {
      id: "leadershiptraining",
      badge: "Leadership Training",
      title: "Develop Leaders Who Drive Results",
      subtitle: "Strategic, Authentic & Transformational Leadership",
      description: "Great organisations are built by great leaders. Zenith College's Leadership Development programmes are designed for current and emerging leaders who want to elevate their influence, inspire high-performance teams, and lead with clarity, confidence, and purpose. Our programmes blend theory with real-world application.",
      highlight: "Leadership training at Zenith is grounded in evidence-based models — from Situational Leadership and Servant Leadership to Transformational and Authentic Leadership frameworks.",
      modules: [
        { icon: "🧭", title: "Strategic Leadership & Vision", desc: "Develop the ability to create compelling visions, think strategically, and align teams around organisational goals and long-term direction." },
        { icon: "👥", title: "Team Leadership & Motivation", desc: "Master team dynamics, motivational theory, performance coaching, and how to build psychologically safe, high-performing teams." },
        { icon: "🗣️", title: "Executive Communication & Presence", desc: "Build commanding communication skills — from boardroom presentations to difficult conversations and organisational messaging." },
        { icon: "🔍", title: "Decision Making Under Pressure", desc: "Learn structured decision-making frameworks and develop the mental resilience to lead effectively in uncertain, high-stakes environments." },
        { icon: "🌱", title: "Change Leadership", desc: "Lead organisational change with confidence — managing resistance, building buy-in, and sustaining transformation over time." },
        { icon: "⚖️", title: "Ethics & Governance in Leadership", desc: "Explore the ethical foundations of leadership, corporate governance principles, and how to build cultures of integrity and accountability." },
        { icon: "🎯", title: "Personal Leadership Development", desc: "Deep self-awareness work including personality profiling, values clarification, and identifying your unique leadership strengths." },
        { icon: "📈", title: "Leading High-Performance Cultures", desc: "Practical tools for setting performance standards, managing accountability, and creating cultures where excellence becomes the norm." },
      ],
      outcomes: ["Authentic leadership identity", "High-performance team culture", "Strategic thinking capability", "Confident decision-making"],
    },
    {
      id: "emotionalintelligence",
      badge: "Emotional Intelligence",
      title: "The Power of Emotional Intelligence",
      subtitle: "Self-Awareness, Empathy & Relational Excellence",
      description: "Research consistently shows that Emotional Intelligence (EQ) is a stronger predictor of professional success than IQ alone. Zenith College's EQ programmes help individuals and teams develop the self-awareness, empathy, and interpersonal skills that drive exceptional performance, healthy relationships, and resilient organisations.",
      highlight: "Our EQ programmes are based on the Goleman and Mayer-Salovey-Caruso models of Emotional Intelligence and are applicable across all levels of an organisation.",
      modules: [
        { icon: "🪞", title: "Self-Awareness & Self-Assessment", desc: "Explore your emotional triggers, patterns, strengths, and blind spots through validated EQ assessments and guided reflection." },
        { icon: "🧠", title: "Self-Regulation & Emotional Control", desc: "Develop techniques to manage emotional reactions, maintain composure under pressure, and respond rather than react in challenging situations." },
        { icon: "💪", title: "Intrinsic Motivation & Resilience", desc: "Build inner drive, optimism, and the psychological resilience to bounce back from setbacks and sustain high performance over time." },
        { icon: "❤️", title: "Empathy & Perspective-Taking", desc: "Deepen your ability to understand others' emotions, read non-verbal cues, and respond with genuine understanding and compassion." },
        { icon: "🌐", title: "Social Skills & Relationship Management", desc: "Master the art of building trust, influencing without authority, managing conflict constructively, and cultivating meaningful professional relationships." },
        { icon: "🏢", title: "EQ in the Workplace", desc: "Practical application of emotional intelligence in meetings, feedback conversations, team conflict, and cross-cultural work environments." },
        { icon: "🎭", title: "EQ for Leaders & Managers", desc: "How leaders can use emotional intelligence to inspire loyalty, navigate organisational politics, and create psychologically safe teams." },
        { icon: "📊", title: "Measuring & Growing Your EQ", desc: "Pre and post assessments, personal development planning, and coaching conversations to track and sustain EQ growth over time." },
      ],
      outcomes: ["Deeper self-awareness", "Stronger professional relationships", "Reduced workplace conflict", "Resilient leadership mindset"],
    },
  ];

  return (
    <div style={{ background: navy, minHeight: "100vh", color: "white", overflow: "hidden" }}>

      {/* Fixed background effects */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: -200, right: -100, width: 600, height: 600, background: `radial-gradient(circle, ${gold}12 0%, transparent 70%)`, borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: -100, left: -200, width: 500, height: 500, background: `radial-gradient(circle, ${gold}08 0%, transparent 70%)`, borderRadius: "50%" }} />
      </div>

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "75vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 80px", zIndex: 1 }}>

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
          Professional
          <br />
          <span style={{ background: `linear-gradient(135deg, ${gold}, ${goldLight}, ${gold})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Skills Development
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.6)", maxWidth: 640, margin: "0 auto 48px", lineHeight: 1.75, fontFamily: "'Lato', sans-serif", fontWeight: 300 }}
        >
          Build the human capabilities that define extraordinary careers — from project mastery
          and leadership presence to the emotional intelligence that sets great professionals apart.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}
        >
          {["Project Management", "Leadership Training", "Emotional Intelligence"].map((label, i) => (
            <a key={i} href={`#${["projectmanagement","leadershiptraining","emotionalintelligence"][i]}`}
              style={{ padding: "10px 24px", borderRadius: 50, background: "rgba(212,175,55,0.1)", border: `1px solid ${gold}40`, color: gold, fontSize: 13, fontFamily: "'Montserrat', sans-serif", fontWeight: 600, letterSpacing: "0.06em", textDecoration: "none", transition: "all 0.3s" }}
              onMouseEnter={e => { e.target.style.background = `${gold}25`; e.target.style.boxShadow = `0 0 24px ${gold}30`; }}
              onMouseLeave={e => { e.target.style.background = "rgba(212,175,55,0.1)"; e.target.style.boxShadow = "none"; }}
            >
              {label}
            </a>
          ))}
        </motion.div>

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

          <div style={{ position: "absolute", [sIdx % 2 === 0 ? "right" : "left"]: -80, top: "30%", width: 350, height: 350, background: `radial-gradient(circle, ${gold}08 0%, transparent 70%)`, pointerEvents: "none" }} />

          <div style={{ maxWidth: 1200, margin: "0 auto" }}>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ marginBottom: 56, textAlign: "center" }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20, padding: "6px 20px", borderRadius: 50, background: `${gold}12`, border: `1px solid ${gold}30` }}>
                <span style={{ color: gold, fontSize: 11, fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.25em", fontWeight: 700, textTransform: "uppercase" }}>{section.badge}</span>
              </div>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 700, marginBottom: 12, lineHeight: 1.15 }}>{section.title}</h2>
              <p style={{ color: gold, fontFamily: "'Montserrat', sans-serif", fontSize: 12, letterSpacing: "0.2em", fontWeight: 600, textTransform: "uppercase", marginBottom: 24 }}>{section.subtitle}</p>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.05rem", maxWidth: 780, margin: "0 auto", lineHeight: 1.8, fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>{section.description}</p>
            </motion.div>

            {/* Highlight */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              style={{ ...liquidGlass, borderRadius: 20, padding: "24px 32px", marginBottom: 56, display: "flex", alignItems: "center", gap: 20, maxWidth: 860, margin: "0 auto 56px" }}
            >
              <div style={{ width: 4, minHeight: 50, borderRadius: 4, background: `linear-gradient(180deg, ${gold}, ${goldLight})`, flexShrink: 0 }} />
              <p style={{ color: "rgba(255,255,255,0.82)", fontSize: "0.98rem", lineHeight: 1.7, fontFamily: "'Lato', sans-serif", fontWeight: 400, margin: 0 }}>{section.highlight}</p>
            </motion.div>

            {/* Modules grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 56 }}>
              {section.modules.map((mod, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  whileHover={{ y: -5 }}
                  style={{ ...cardGlass, borderRadius: 18, padding: "28px", position: "relative", overflow: "hidden", transition: "border-color 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = `${gold}40`}
                  onMouseLeave={e => e.currentTarget.style.borderColor = `${gold}15`}
                >
                  <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, background: `radial-gradient(circle at top right, ${gold}12, transparent 70%)` }} />
                  <div style={{ fontSize: "1.8rem", marginBottom: 14 }}>{mod.icon}</div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 10, color: "white", lineHeight: 1.35, fontFamily: "'Montserrat', sans-serif" }}>{mod.title}</h3>
                  <div style={{ width: 28, height: 2, background: `linear-gradient(90deg, ${gold}, transparent)`, marginBottom: 12, borderRadius: 2 }} />
                  <p style={{ color: "rgba(255,255,255,0.58)", fontSize: "0.9rem", lineHeight: 1.7, fontFamily: "'Lato', sans-serif", fontWeight: 300, margin: 0 }}>{mod.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Outcomes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ ...liquidGlass, borderRadius: 20, padding: "32px 40px", textAlign: "center" }}
            >
              <p style={{ color: gold, fontSize: 11, fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.25em", fontWeight: 700, textTransform: "uppercase", marginBottom: 20 }}>Key Outcomes</p>
              <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
                {section.outcomes.map((o, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: gold, boxShadow: `0 0 8px ${gold}` }} />
                    <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.95rem", fontFamily: "'Lato', sans-serif" }}>{o}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {sIdx < sections.length - 1 && (
            <div style={{ maxWidth: 1200, margin: "80px auto 0", height: 1, background: `linear-gradient(90deg, transparent, ${gold}20, transparent)` }} />
          )}
        </section>
      ))}

      {/* CTA */}
      <section style={{ position: "relative", padding: "100px 24px", textAlign: "center", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ ...liquidGlass, borderRadius: 32, padding: "64px 48px", maxWidth: 800, margin: "0 auto", position: "relative", overflow: "hidden" }}
        >
          <div style={{ position: "absolute", inset: 0, borderRadius: 32, background: `radial-gradient(ellipse at 50% 0%, ${gold}10, transparent 60%)`, pointerEvents: "none" }} />
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, marginBottom: 16, position: "relative" }}>
            Invest in Your Professional Growth
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem", marginBottom: 40, lineHeight: 1.7, fontFamily: "'Lato', sans-serif", fontWeight: 300, position: "relative" }}>
            Whether you are building a team of project managers, developing leaders, or cultivating emotional intelligence across your organisation — Zenith College has the programme for you.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: `0 12px 48px ${gold}50` }}
            whileTap={{ scale: 0.97 }}
            style={{ padding: "16px 48px", borderRadius: 50, background: `linear-gradient(135deg, ${gold}, ${goldLight})`, border: "none", color: navy, fontSize: "1rem", fontFamily: "'Montserrat', sans-serif", fontWeight: 700, letterSpacing: "0.08em", cursor: "pointer", boxShadow: `0 8px 32px ${gold}30`, position: "relative" }}
          >
            BOOK A CONSULTATION
          </motion.button>
        </motion.div>
      </section>

    </div>
  );
}