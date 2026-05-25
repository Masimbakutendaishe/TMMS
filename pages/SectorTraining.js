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

export default function SectorTraining() {

  const sections = [
    {
      id: "publicsector",
      badge: "Public Sector Training",
      title: "Training Built for Government & Public Entities",
      subtitle: "Capacity Building Across the Public Service",
      description: "Zenith College is an approved training provider for public sector institutions across South Africa. We understand the unique regulatory, compliance, and governance frameworks that govern public sector work, and our programmes are tailored to develop the competencies that government departments, municipalities, and state-owned entities need to deliver effective public services.",
      highlight: "Our public sector programmes are aligned to the Public Service Act, DPSA competency frameworks, and National Treasury regulations — ensuring full compliance and relevance.",
      modules: [
        { icon: "🏛️", title: "Public Administration & Governance", desc: "Comprehensive training on public administration principles, constitutional governance, policy implementation, and intergovernmental relations for government officials." },
        { icon: "💰", title: "Public Finance Management (PFMA)", desc: "In-depth training on the Public Finance Management Act, supply chain management, budget preparation, and financial accountability in the public sector." },
        { icon: "📋", title: "Municipal Finance (MFMA)", desc: "Specialised training for municipal officials on the Municipal Finance Management Act, budget processes, reporting requirements, and AGSA audit readiness." },
        { icon: "⚖️", title: "Compliance & Ethics in Government", desc: "Anti-corruption frameworks, ethics management, conflict of interest policies, and the practical application of the Public Service Code of Conduct." },
        { icon: "🤝", title: "Community Engagement & Service Delivery", desc: "Skills for frontline public servants in stakeholder communication, community consultation, complaint management, and service delivery improvement." },
        { icon: "📊", title: "Monitoring, Evaluation & Reporting", desc: "Practical training on government monitoring and evaluation frameworks, performance reporting, outcome measurement, and Annual Performance Plan development." },
        { icon: "🔒", title: "POPIA & Information Management", desc: "Training on the Protection of Personal Information Act compliance, records management, and responsible information governance for public institutions." },
        { icon: "🌱", title: "Leadership in the Public Service", desc: "Developing effective senior management service (SMS) competencies, strategic leadership, change management, and team performance in government contexts." },
      ],
      stats: [{ val: "DPSA", label: "Aligned" }, { val: "NTA", label: "Approved" }, { val: "PFMA/MFMA", label: "Specialist" }],
    },
    {
      id: "corporate",
      badge: "Corporate Training",
      title: "Bespoke Corporate Learning Solutions",
      subtitle: "Driving Organisational Performance Through People",
      description: "Zenith College partners with leading corporations to design and deliver high-impact training that directly addresses business challenges and workforce development goals. Our corporate training model is consultative — we take time to understand your organisation's strategy, culture, and performance gaps before recommending solutions. We deliver at your premises, online, or at our facilities.",
      highlight: "All corporate training can be customised, SETA-accredited, and structured to contribute to your B-BBEE Skills Development scorecard — maximising both impact and compliance value.",
      modules: [
        { icon: "📈", title: "Strategic Business Management", desc: "For senior leaders — strategy formulation, business model innovation, competitive analysis, and translating strategy into executable plans." },
        { icon: "💡", title: "Innovation & Design Thinking", desc: "Structured creativity frameworks to help teams solve complex problems, develop new products, and build a culture of continuous innovation." },
        { icon: "🎯", title: "Sales Excellence & Customer Experience", desc: "Consultative selling skills, key account management, customer journey mapping, and building customer-centric organisational cultures." },
        { icon: "👔", title: "Human Resources & Talent Management", desc: "Modern HR practice including talent acquisition, performance management, succession planning, employment equity, and HR analytics." },
        { icon: "📣", title: "Corporate Communication & Brand", desc: "Internal communication strategy, corporate storytelling, brand management, media relations, and crisis communication for business leaders." },
        { icon: "🔐", title: "Corporate Governance & Risk", desc: "Board governance principles, King IV compliance, enterprise risk management, internal controls, and audit committee effectiveness." },
        { icon: "🌍", title: "Diversity, Equity & Inclusion", desc: "Building inclusive workplace cultures, understanding unconscious bias, disability inclusion, gender equity, and managing diverse teams effectively." },
        { icon: "💼", title: "Finance for Non-Financial Managers", desc: "Reading financial statements, understanding cost structures, budget management, and making financially informed decisions without a finance background." },
      ],
      stats: [{ val: "B-BBEE", label: "Compliant" }, { val: "Custom", label: "Designed" }, { val: "On-site", label: "Delivery" }],
    },
    {
      id: "warehouse",
      badge: "Warehouse Management",
      title: "Warehouse & Supply Chain Training",
      subtitle: "Operational Excellence Across the Supply Chain",
      description: "The logistics and supply chain sector is one of the fastest-growing employers in South Africa. Zenith College's Warehouse Management and Supply Chain programmes provide practical, hands-on training for warehouse operatives, supervisors, and supply chain managers — covering everything from receiving and storage to inventory control, dispatch, and integrated supply chain management.",
      highlight: "Our Warehouse Management programmes are aligned to TETA (Transport Education Training Authority) and CIPS frameworks — ensuring industry recognition and certification.",
      modules: [
        { icon: "🏭", title: "Warehouse Operations & Layout", desc: "Principles of efficient warehouse layout, slotting strategies, traffic flow management, and creating safe, productive warehouse environments." },
        { icon: "📦", title: "Receiving, Putaway & Picking", desc: "Best practices for goods receiving, quality inspection, putaway processes, order picking methodologies (wave, zone, batch), and packing standards." },
        { icon: "📊", title: "Inventory Control & Stock Management", desc: "Cycle counting, stocktaking procedures, inventory accuracy improvement, ABC analysis, and managing slow-moving and obsolete stock." },
        { icon: "🚚", title: "Dispatch & Outbound Logistics", desc: "Order fulfilment processes, load planning, dispatch documentation, carrier management, proof of delivery, and last-mile logistics." },
        { icon: "💻", title: "Warehouse Management Systems (WMS)", desc: "Practical training on leading WMS platforms — SAP EWM, Manhattan Associates, and Sage — covering system configuration, transactions, and reporting." },
        { icon: "🔍", title: "Supply Chain Management Fundamentals", desc: "End-to-end supply chain principles — supplier management, demand planning, procurement, logistics, and supply chain risk management." },
        { icon: "⚠️", title: "Health, Safety & Compliance", desc: "OHS Act compliance in warehouse environments, forklift safety, racking safety, dangerous goods handling, and emergency procedures." },
        { icon: "📈", title: "KPIs, Metrics & Lean Warehousing", desc: "Key warehouse performance indicators, lean warehousing principles, waste elimination, continuous improvement, and building a performance management culture." },
      ],
      stats: [{ val: "TETA", label: "Aligned" }, { val: "CIPS", label: "Framework" }, { val: "WMS", label: "Practical Training" }],
    },
  ];

  return (
    <div style={{ background: navy, minHeight: "100vh", color: "white",  overflow: "hidden" }}>

      {/* Background */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: -200, right: -100, width: 600, height: 600, background: `radial-gradient(circle, ${gold}10 0%, transparent 70%)`, borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: -200, left: -100, width: 500, height: 500, background: `radial-gradient(circle, ${gold}08 0%, transparent 70%)`, borderRadius: "50%" }} />
      </div>

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "75vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 80px", zIndex: 1 }}>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
          style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 28, padding: "8px 24px", borderRadius: 50, ...liquidGlass }}>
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

        <motion.h1 initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
          style={{ fontSize: "clamp(3rem, 7vw, 6rem)", fontWeight: 700, lineHeight: 1.05, marginBottom: 24, letterSpacing: "-0.02em" }}>
          Sector-Specific
          <br />
          <span style={{ background: `linear-gradient(135deg, ${gold}, ${goldLight}, ${gold})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Training Programmes
          </span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.6)", maxWidth: 640, margin: "0 auto 48px", lineHeight: 1.75, fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
          Industry-relevant training tailored to the public sector, corporate environments,
          and supply chain operations — practical, compliant, and immediately applicable.
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          {[["Public Sector", "publicsector"], ["Corporate Training", "corporate"], ["Warehouse Management", "warehouse"]].map(([label, id]) => (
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

          <div style={{ position: "absolute", [sIdx % 2 === 0 ? "left" : "right"]: -80, top: "30%", width: 350, height: 350, background: `radial-gradient(circle, ${gold}06 0%, transparent 70%)`, pointerEvents: "none" }} />

          <div style={{ maxWidth: 1200, margin: "0 auto" }}>

            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              style={{ marginBottom: 48, textAlign: "center" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20, padding: "6px 20px", borderRadius: 50, background: `${gold}12`, border: `1px solid ${gold}30` }}>
                <span style={{ color: gold, fontSize: 11, fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.25em", fontWeight: 700, textTransform: "uppercase" }}>{section.badge}</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)", fontWeight: 700, marginBottom: 10, lineHeight: 1.15 }}>{section.title}</h2>
              <p style={{ color: gold, fontFamily: "'Montserrat', sans-serif", fontSize: 12, letterSpacing: "0.2em", fontWeight: 600, textTransform: "uppercase", marginBottom: 20 }}>{section.subtitle}</p>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.05rem", maxWidth: 800, margin: "0 auto", lineHeight: 1.8, fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>{section.description}</p>
            </motion.div>

            {/* Highlight */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              style={{ ...liquidGlass, borderRadius: 20, padding: "24px 32px", marginBottom: 40, display: "flex", alignItems: "center", gap: 20, maxWidth: 860, margin: "0 auto 40px" }}>
              <div style={{ width: 4, minHeight: 50, borderRadius: 4, background: `linear-gradient(180deg, ${gold}, ${goldLight})`, flexShrink: 0 }} />
              <p style={{ color: "rgba(255,255,255,0.82)", fontSize: "0.98rem", lineHeight: 1.7, fontFamily: "'Lato', sans-serif", fontWeight: 400, margin: 0 }}>{section.highlight}</p>
            </motion.div>

            {/* Stats */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 56, flexWrap: "wrap" }}>
              {section.stats.map((s, i) => (
                <div key={i} style={{ ...cardGlass, borderRadius: 16, padding: "20px 36px", textAlign: "center", minWidth: 140 }}>
                  <div style={{ fontSize: "1.5rem", fontWeight: 700, background: `linear-gradient(135deg, ${gold}, ${goldLight})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 4 }}>{s.val}</div>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.18em", textTransform: "uppercase" }}>{s.label}</div>
                </div>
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
            Train Your Workforce. Transform Your Sector.
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem", marginBottom: 40, lineHeight: 1.7, fontFamily: "'Lato', sans-serif", fontWeight: 300, position: "relative" }}>
            Whether you are a government department building capacity, a corporate upskilling your workforce, or a logistics business developing operational excellence — Zenith College has the training solution for you.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: `0 12px 48px ${gold}50` }}
              whileTap={{ scale: 0.97 }}
              style={{ padding: "16px 48px", borderRadius: 50, background: `linear-gradient(135deg, ${gold}, ${goldLight})`, border: "none", color: navy, fontSize: "1rem", fontFamily: "'Montserrat', sans-serif", fontWeight: 700, letterSpacing: "0.08em", cursor: "pointer", boxShadow: `0 8px 32px ${gold}30` }}>
              REQUEST A PROPOSAL
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              style={{ padding: "16px 48px", borderRadius: 50, background: "transparent", border: `1px solid ${gold}50`, color: gold, fontSize: "1rem", fontFamily: "'Montserrat', sans-serif", fontWeight: 600, letterSpacing: "0.08em", cursor: "pointer" }}>
              DOWNLOAD BROCHURE
            </motion.button>
          </div>
        </motion.div>
      </section>

    </div>
  );
}