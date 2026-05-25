import { useState } from "react";

export default function ProductPageSoftwareWebsites() {
  const [hovered, setHovered] = useState(false);

  return (
    <div>
      {/* LARGE SCREEN */}
      <div className="hidden sm:block">
        <div className="relative min-h-screen overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover z-0"
          >
            <source src="/pagevid2.mp4" type="video/mp4" />
          </video>

          {/* Navy overlay */}
          <div className="absolute inset-0 bg-[#071529]/70 z-0" />

          <div className="relative z-10 px-6 py-12 max-w-7xl mx-auto h-screen">
            <div className="flex gap-4 h-[75%]">

              {/* Main Info Box */}
              <div
                className={`relative overflow-hidden rounded-[24px] flex flex-col justify-center p-8 transition-all duration-700 ease-in-out
                  border border-[#c0c7d1]/30 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.4)]
                  bg-gradient-to-br from-[#0B1D39]/90 via-[#132848]/80 to-[#1e2f4d]/70
                  ${hovered ? "shadow-[0_30px_100px_rgba(192,199,209,0.15)]" : ""}
                `}
                style={{ width: hovered ? "750%" : "66.666%", boxSizing: "border-box" }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                {/* Silver ambient glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#d9e1ea]/10 via-transparent to-[#8f9fb3]/5 opacity-80" />
                {/* Floating blobs */}
                <div className="absolute -top-20 -left-20 w-60 h-60 bg-[#d9e1ea]/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-48 h-48 bg-[#94a3b8]/10 rounded-full blur-3xl" />
                {/* Silver sheen on hover */}
                <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-[1400ms] ease-out ${hovered ? "translate-x-full" : "-translate-x-full"}`} />

                <div className="relative z-10">
                  <span className="text-[#d9e1ea]/60 text-xs font-semibold tracking-[0.3em] uppercase mb-3 block">
                    TEEMSHE Solutions
                  </span>
                  <h1 className="text-4xl font-bold mb-4 text-white leading-tight">
                    Powerful Websites, LMSs & ERP Solutions <br />
                    <span className="text-[#d9e1ea]">Built for Your Business</span>
                  </h1>
                  <p className="text-white/60 mb-6 leading-relaxed">
                    From sleek websites to advanced learning management systems and
                    enterprise resource planning software — we deliver digital solutions
                    that are fast, scalable, and user-friendly. Perfect for businesses,
                    schools, and organisations that want to grow in the digital age.
                  </p>
                  <button className="group relative overflow-hidden px-8 py-3 rounded-xl font-semibold text-[#0B1D39]
                    bg-gradient-to-r from-[#d9e1ea] to-[#ffffff]
                    shadow-[0_4px_24px_rgba(192,199,209,0.3)]
                    hover:shadow-[0_8px_32px_rgba(192,199,209,0.5)]
                    transition-all duration-300 hover:scale-105 w-fit">
                    <span className="relative z-10">Get Started</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </button>
                </div>
              </div>

              {/* Image Box */}
              <div
                className="relative overflow-hidden rounded-[24px] flex justify-center items-center p-8
                  border border-[#c0c7d1]/20
                  bg-gradient-to-br from-[#0B1D39] via-[#132848] to-[#1e3a5f]
                  shadow-[0_20px_80px_rgba(0,0,0,0.4)]"
                style={{
                  width: "33.333%",
                  transform: hovered ? "translateX(120%)" : "translateX(0)",
                  opacity: hovered ? 0 : 1,
                  transition: "transform 700ms ease-in-out, opacity 700ms ease-in-out",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#d9e1ea]/10 via-transparent to-[#0B1D39]/60" />
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#d9e1ea]/10 rounded-full blur-3xl" />
                <img
                  src="/websitemockup.png"
                  alt="Web / ERP / LMS Mockup"
                  className="max-h-full max-w-full object-contain relative z-10 drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                />
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex gap-4 h-[25%] mt-4">
              <div
                className="rounded-[24px] border border-[#c0c7d1]/20 relative overflow-hidden"
                style={{
                  width: "66.666%",
                  background: "linear-gradient(135deg, #0B1D39 0%, #132848 50%, #1e3a5f 100%)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#d9e1ea]/5 via-white/10 to-transparent" />
                <div className="absolute -top-10 left-10 w-40 h-40 bg-[#d9e1ea]/10 rounded-full blur-3xl" />
                <div className="relative z-10 h-full flex items-center px-8 gap-8">
                  {["Web Development", "LMS Platforms", "ERP Systems", "Mobile Apps"].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#d9e1ea]" />
                      <span className="text-[#d9e1ea]/80 text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="relative overflow-hidden rounded-[24px] flex flex-col justify-center p-6
                  border border-[#c0c7d1]/20 backdrop-blur-2xl
                  bg-gradient-to-br from-[#0B1D39]/90 via-[#132848]/80 to-[#1e2f4d]/70"
                style={{ width: "33.333%" }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#d9e1ea]/8 via-transparent to-transparent" />
                <div className="relative z-10">
                  <h2 className="text-lg font-bold text-white mb-1">Affordable Packages</h2>
                  <p className="text-white/60 text-sm">
                    Professional websites, LMS & ERP systems from just <span className="text-[#d9e1ea] font-semibold">R20,000</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE ONLY */}
      <div className="block sm:hidden">
        <div className="relative min-h-screen overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0"
          >
            <source src="/pagevid2.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-[#071529]/75 z-0" />

          <div className="relative z-10 container mx-auto p-4 h-screen flex flex-col gap-4">

            {/* Info Section */}
            <div className="relative overflow-hidden rounded-[24px] p-6 flex flex-col justify-center
              border border-[#c0c7d1]/20 backdrop-blur-2xl
              bg-gradient-to-br from-[#0B1D39]/90 via-[#132848]/80 to-[#1e2f4d]/70">
              <div className="absolute inset-0 bg-gradient-to-br from-[#d9e1ea]/8 via-transparent to-transparent" />
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#d9e1ea]/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <span className="text-[#d9e1ea]/60 text-[10px] font-semibold tracking-[0.3em] uppercase mb-2 block">
                  TEEMSHE Solutions
                </span>
                <h1 className="text-2xl font-bold text-white mb-3 leading-tight">
                  Websites, LMSs & ERP Solutions <br />
                  <span className="text-[#d9e1ea]">Tailored for You</span>
                </h1>
                <p className="text-white/60 mb-5 text-sm leading-relaxed">
                  High-performance websites, learning management systems, and ERP solutions —
                  built with speed, scalability, and simplicity.
                </p>
                <button className="group relative overflow-hidden px-6 py-3 rounded-xl font-semibold text-[#0B1D39]
                  bg-gradient-to-r from-[#d9e1ea] to-[#ffffff]
                  shadow-[0_4px_20px_rgba(192,199,209,0.3)]
                  transition-all duration-300 hover:scale-105 mx-auto block">
                  <span className="relative z-10">Get Started</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </button>
              </div>
            </div>

            {/* Mockup Image */}
            <div className="relative overflow-hidden rounded-[24px] flex justify-center items-center p-6
              border border-[#c0c7d1]/20
              bg-gradient-to-br from-[#0B1D39] via-[#132848] to-[#1e3a5f]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#d9e1ea]/10 via-transparent to-[#0B1D39]/60" />
              <img
                src="/websitemockup.png"
                alt="Web / ERP / LMS Mockup"
                className="max-h-48 max-w-full object-contain relative z-10 drop-shadow-[0_0_20px_rgba(255,255,255,0.15)]"
              />
            </div>

            {/* Pricing */}
            <div className="relative overflow-hidden rounded-[24px] p-6 flex flex-col justify-center
              border border-[#c0c7d1]/20 backdrop-blur-2xl
              bg-gradient-to-br from-[#0B1D39]/90 via-[#132848]/80 to-[#1e2f4d]/70">
              <div className="absolute inset-0 bg-gradient-to-br from-[#d9e1ea]/8 via-transparent to-transparent" />
              <div className="relative z-10">
                <h2 className="text-base font-bold text-white mb-1">Affordable Packages</h2>
                <p className="text-white/60 text-sm">
                  Websites, LMSs & ERPs from as little as <span className="text-[#d9e1ea] font-semibold">R20,000</span>
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}