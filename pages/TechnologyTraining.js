'use client';

import { motion } from "framer-motion";

const gold = "#D4AF37";
const goldLight = "#f5d77b";
const navy = "#071529";
const navyMid = "#0B1D39";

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

export default function TechnologyTraining() {

  const sections = [
    {
      id: "ai",
      badge: "AI & Data Science",
      title: "Artificial Intelligence & Data Science Training",
      subtitle: "Practical Skills for the AI-Driven Workplace",
      description: "The world of work is being reshaped by Artificial Intelligence and data. Zenith College's AI & Data Science programmes are designed for professionals at every level — from beginners who need to understand AI fundamentals, to technical practitioners building machine learning models and working with real-world datasets. Our training bridges theory and hands-on application.",
      highlight: "Our AI training is designed for the modern workplace — whether you're in finance, HR, operations, or technology, we have a programme that will make AI work for you.",
      tools: ["Python", "TensorFlow", "Power BI", "ChatGPT & LLMs", "SQL", "Jupyter", "Scikit-learn", "Azure AI"],
      modules: [
        { icon: "🤖", title: "AI Fundamentals for Professionals", desc: "A non-technical introduction to how AI works, its business applications, ethical implications, and how to identify AI opportunities in your organisation." },
        { icon: "📊", title: "Data Analysis & Visualisation", desc: "Master Excel, Power BI, and Python for data cleaning, exploration, and creating compelling visualisations that drive business decisions." },
        { icon: "🧬", title: "Machine Learning Essentials", desc: "Hands-on training in supervised and unsupervised learning, model training, evaluation, and deployment using Scikit-learn and Python." },
        { icon: "💬", title: "Generative AI & Prompt Engineering", desc: "Learn to harness ChatGPT, Claude, Copilot, and other LLMs for productivity, content creation, coding assistance, and business automation." },
        { icon: "🗄️", title: "Data Engineering & SQL", desc: "Build the data pipeline skills needed to collect, clean, transform, and store data effectively using SQL, Python, and cloud tools." },
        { icon: "🔮", title: "Predictive Analytics", desc: "Apply statistical modelling and machine learning to forecast trends, model customer behaviour, and support strategic business planning." },
        { icon: "⚖️", title: "AI Ethics & Responsible Use", desc: "Explore bias, fairness, transparency, and governance in AI systems — essential for any professional working with or overseeing AI deployment." },
        { icon: "☁️", title: "Cloud AI Platforms", desc: "Practical experience with Microsoft Azure AI, Google Cloud AI, and AWS SageMaker for enterprise-scale AI solution deployment." },
      ],
    },
    {
      id: "SAP",
      badge: "SAP / HANA",
      title: "SAP & SAP HANA Enterprise Training",
      subtitle: "World-Class ERP Skills for the Modern Enterprise",
      description: "SAP remains the world's leading enterprise resource planning platform, used by thousands of organisations globally including major South African corporates and government entities. Zenith College offers comprehensive SAP and SAP HANA training that equips professionals with the skills to implement, manage, and optimise SAP environments across key business functions.",
      highlight: "SAP-certified professionals command some of the highest salaries in the enterprise technology sector. Our training prepares you for SAP certification and real-world implementation roles.",
      tools: ["SAP S/4HANA", "SAP Fiori", "SAP BW", "ABAP", "SAP MM", "SAP FI/CO", "SAP SD", "SAP HANA Studio"],
      modules: [
        { icon: "🏗️", title: "SAP Fundamentals & Navigation", desc: "Comprehensive introduction to the SAP ecosystem, system navigation, organisational structures, master data, and cross-module integration." },
        { icon: "💼", title: "SAP Financial Accounting (FI)", desc: "In-depth training in general ledger, accounts payable, accounts receivable, asset accounting, and financial reporting within SAP." },
        { icon: "📦", title: "SAP Materials Management (MM)", desc: "End-to-end procurement processes, inventory management, goods receipts, invoice verification, and vendor master data in SAP MM." },
        { icon: "🚚", title: "SAP Sales & Distribution (SD)", desc: "Order-to-cash process, pricing, billing, customer master data, and sales order management within the SAP SD module." },
        { icon: "🗃️", title: "SAP HANA In-Memory Database", desc: "Architecture, data modelling, and administration of SAP HANA — the in-memory platform that powers real-time analytics and applications." },
        { icon: "📈", title: "SAP Business Warehouse (BW)", desc: "Data warehousing, reporting, and analytics using SAP BW and BW/4HANA — turning enterprise data into actionable business intelligence." },
        { icon: "📱", title: "SAP Fiori & User Experience", desc: "Designing and deploying SAP Fiori apps for a modern, role-based user experience across SAP S/4HANA environments." },
        { icon: "🔧", title: "SAP Basis & System Administration", desc: "System landscape management, transport management, user administration, and performance tuning for SAP Basis administrators." },
      ],
    },
    {
      id: "excel",
      badge: "Excel & Productivity Tools",
      title: "Excel, Office & Productivity Mastery",
      subtitle: "Tools That Power Every Professional",
      description: "Proficiency in Microsoft Excel and the broader Microsoft 365 suite is one of the most universally demanded skills in the workplace. Zenith College's productivity training programmes take professionals from basic competency to advanced power-user capability — covering Excel, Word, PowerPoint, Outlook, Teams, SharePoint, and emerging AI-powered productivity tools.",
      highlight: "Studies show that advanced Excel and productivity tool skills can save professionals 2–5 hours per week. Our training delivers measurable, immediate workplace impact.",
      tools: ["Microsoft Excel", "Power Query", "Power BI", "Microsoft 365", "SharePoint", "MS Teams", "Outlook", "Copilot AI"],
      modules: [
        { icon: "📗", title: "Excel Essentials & Intermediate", desc: "From workbook basics to intermediate formulas — SUM, VLOOKUP, IF statements, data sorting, filtering, and professional formatting for everyday workplace use." },
        { icon: "⚡", title: "Advanced Excel & Power Functions", desc: "Master INDEX-MATCH, XLOOKUP, dynamic arrays, LAMBDA functions, complex nested formulas, and multi-sheet data management for power users." },
        { icon: "🔄", title: "Power Query & Data Transformation", desc: "Automate data imports, cleaning, and transformation from multiple sources using Excel's powerful Power Query (Get & Transform) engine." },
        { icon: "📉", title: "Excel Dashboards & Data Visualisation", desc: "Build professional interactive dashboards using pivot tables, pivot charts, slicers, conditional formatting, and dynamic named ranges." },
        { icon: "🤖", title: "Excel Macros & VBA Automation", desc: "Record and write VBA macros to automate repetitive tasks, build custom Excel tools, and dramatically increase personal productivity." },
        { icon: "🖥️", title: "Microsoft 365 Suite Mastery", desc: "Comprehensive training across Word, PowerPoint, Outlook, OneNote, and Teams — maximising collaboration and communication productivity." },
        { icon: "🌐", title: "SharePoint & Teams Collaboration", desc: "Set up and manage SharePoint sites, document libraries, Teams channels, and workflows to power modern workplace collaboration." },
        { icon: "✨", title: "Microsoft Copilot & AI Productivity", desc: "Leverage Microsoft Copilot across Word, Excel, PowerPoint, Outlook, and Teams to generate content, analyse data, and automate tasks with AI." },
      ],
    },
  ];

  return (
    <div style={{ background: navy, minHeight: "100vh", color: "white",  overflow: "hidden" }}>

      {/* Background */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: -150, left: -150, width: 550, height: 550, background: `radial-gradient(circle, ${gold}10 0%, transparent 70%)`, borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: -150, right: -150, width: 500, height: 500, background: `radial-gradient(circle, ${gold}08 0%, transparent 70%)`, borderRadius: "50%" }} />
      </div>

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "75vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 80px", zIndex: 1 }}>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
          style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 28, padding: "8px 24px", borderRadius: 50, ...liquidGlass }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: gold, boxShadow: `0 0 12px ${gold}` }} />
          <span style={{ color: gold, fontSize: 11, fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.3em", fontWeight: 700, textTransform: "uppercase" }}>Zenith College</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
          style={{ fontSize: "clamp(3rem, 7vw, 6rem)", fontWeight: 700, lineHeight: 1.05, marginBottom: 24, letterSpacing: "-0.02em" }}>
          Technology
          <br />
          <span style={{ background: `linear-gradient(135deg, ${gold}, ${goldLight}, ${gold})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Training Programmes
          </span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.6)", maxWidth: 640, margin: "0 auto 48px", lineHeight: 1.75, fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
          Stay ahead in a technology-driven world. From AI and Data Science to SAP enterprise systems
          and Microsoft productivity mastery — we train the skills that employers demand most.
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          {[["AI & Data Science", "ai"], ["SAP / HANA", "SAP"], ["Excel & Productivity", "excel"]].map(([label, id]) => (
            <a key={id} href={`#${id}`}
              style={{ padding: "10px 24px", borderRadius: 50, background: "rgba(212,175,55,0.1)", border: `1px solid ${gold}40`, color: gold, fontSize: 13, fontFamily: "'Montserrat', sans-serif", fontWeight: 600, letterSpacing: "0.06em", textDecoration: "none", transition: "all 0.3s" }}
              onMouseEnter={e => { e.target.style.background = `${gold}25`; e.target.style.boxShadow = `0 0 24px ${gold}30`; }}
              onMouseLeave={e => { e.target.style.background = "rgba(212,175,55,0.1)"; e.target.style.boxShadow = "none"; }}>
              {label}
            </a>
          ))}
        </motion.div>

        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.6 }}
          style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", width: 120, height: 1, background: `linear-gradient(90deg, transparent, ${gold}, transparent)` }} />
      </section>

      {/* SECTIONS */}
      {sections.map((section, sIdx) => (
        <section key={section.id} id={section.id} style={{ position: "relative", padding: "100px 24px", zIndex: 1 }}>

          <div style={{ position: "absolute", [sIdx % 2 === 0 ? "left" : "right"]: -80, top: "25%", width: 350, height: 350, background: `radial-gradient(circle, ${gold}06 0%, transparent 70%)`, pointerEvents: "none" }} />

          <div style={{ maxWidth: 1200, margin: "0 auto" }}>

            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              style={{ marginBottom: 48, textAlign: "center" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20, padding: "6px 20px", borderRadius: 50, background: `${gold}12`, border: `1px solid ${gold}30` }}>
                <span style={{ color: gold, fontSize: 11, fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.25em", fontWeight: 700, textTransform: "uppercase" }}>{section.badge}</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)", fontWeight: 700, marginBottom: 10, lineHeight: 1.15 }}>{section.title}</h2>
              <p style={{ color: gold, fontFamily: "'Montserrat', sans-serif", fontSize: 12, letterSpacing: "0.2em", fontWeight: 600, textTransform: "uppercase", marginBottom: 20 }}>{section.subtitle}</p>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.05rem", maxWidth: 780, margin: "0 auto", lineHeight: 1.8, fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>{section.description}</p>
            </motion.div>

            {/* Highlight */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              style={{ ...liquidGlass, borderRadius: 20, padding: "24px 32px", marginBottom: 40, display: "flex", alignItems: "center", gap: 20, maxWidth: 860, margin: "0 auto 40px" }}>
              <div style={{ width: 4, minHeight: 50, borderRadius: 4, background: `linear-gradient(180deg, ${gold}, ${goldLight})`, flexShrink: 0 }} />
              <p style={{ color: "rgba(255,255,255,0.82)", fontSize: "0.98rem", lineHeight: 1.7, fontFamily: "'Lato', sans-serif", fontWeight: 400, margin: 0 }}>{section.highlight}</p>
            </motion.div>

            {/* Tools row */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginBottom: 56 }}>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.2em", textTransform: "uppercase", alignSelf: "center", marginRight: 8 }}>Tools:</span>
              {section.tools.map((tool, i) => (
                <motion.div key={i} whileHover={{ scale: 1.08, y: -2 }}
                  style={{ padding: "6px 18px", borderRadius: 50, background: `${gold}12`, border: `1px solid ${gold}25`, color: "rgba(255,255,255,0.75)", fontSize: 12, fontFamily: "'Montserrat', sans-serif", fontWeight: 600, cursor: "default" }}>
                  {tool}
                </motion.div>
              ))}
            </motion.div>

            {/* Modules grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
              {section.modules.map((mod, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
                  whileHover={{ y: -5 }}
                  style={{ ...cardGlass, borderRadius: 18, padding: "28px", position: "relative", overflow: "hidden", transition: "border-color 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = `${gold}40`}
                  onMouseLeave={e => e.currentTarget.style.borderColor = `${gold}15`}>
                  <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, background: `radial-gradient(circle at top right, ${gold}10, transparent 70%)` }} />
                  <div style={{ fontSize: "1.8rem", marginBottom: 14 }}>{mod.icon}</div>
                  <h3 style={{ fontSize: "0.98rem", fontWeight: 700, marginBottom: 10, color: "white", lineHeight: 1.35, fontFamily: "'Montserrat', sans-serif" }}>{mod.title}</h3>
                  <div style={{ width: 28, height: 2, background: `linear-gradient(90deg, ${gold}, transparent)`, marginBottom: 12, borderRadius: 2 }} />
                  <p style={{ color: "rgba(255,255,255,0.57)", fontSize: "0.88rem", lineHeight: 1.7, fontFamily: "'Lato', sans-serif", fontWeight: 300, margin: 0 }}>{mod.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {sIdx < sections.length - 1 && (
            <div style={{ maxWidth: 1200, margin: "80px auto 0", height: 1, background: `linear-gradient(90deg, transparent, ${gold}20, transparent)` }} />
          )}
        </section>
      ))}

      {/* CTA */}
      <section style={{ position: "relative", padding: "100px 24px", textAlign: "center", zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ ...liquidGlass, borderRadius: 32, padding: "64px 48px", maxWidth: 800, margin: "0 auto", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 32, background: `radial-gradient(ellipse at 50% 0%, ${gold}10, transparent 60%)`, pointerEvents: "none" }} />
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, marginBottom: 16, position: "relative" }}>
            Future-Proof Your Career With Technology
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem", marginBottom: 40, lineHeight: 1.7, fontFamily: "'Lato', sans-serif", fontWeight: 300, position: "relative" }}>
            The demand for AI, SAP, and advanced productivity skills is growing exponentially. Position yourself and your organisation at the forefront of the digital economy.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: `0 12px 48px ${gold}50` }}
            whileTap={{ scale: 0.97 }}
            style={{ padding: "16px 48px", borderRadius: 50, background: `linear-gradient(135deg, ${gold}, ${goldLight})`, border: "none", color: navy, fontSize: "1rem", fontFamily: "'Montserrat', sans-serif", fontWeight: 700, letterSpacing: "0.08em", cursor: "pointer", boxShadow: `0 8px 32px ${gold}30`, position: "relative" }}>
            ENROL NOW
          </motion.button>
        </motion.div>
      </section>

    </div>
  );
}