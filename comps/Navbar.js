import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  HiOutlinePhone,
  HiPhone,
  HiOutlineMail,
  HiMail,
} from "react-icons/hi";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [clickTriggered, setClickTriggered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const dropdownRef = useRef(null);

  const handleClickOutside = (e) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(e.target)
    ) {
      setActiveDropdown(null);
      setClickTriggered(false);
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    if (mobileMenuOpen) {
      setShowMobileMenu(true);
    } else {
      const timeout = setTimeout(() => {
        setShowMobileMenu(false);
      }, 300);

      return () => clearTimeout(timeout);
    }
  }, [mobileMenuOpen]);

  const handleScroll = () => {
    setActiveDropdown(null);
    setClickTriggered(false);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const teemsheLinks = [
    {
      label: "Company",
      sublinks: [
        { href: "/TeemCompanyPage", label: "Our Mission" },
        { href: "/TeemCompanyPage", label: "Our Team" },
        { href: "/TeemCompanyPage", label: "History" },
      ],
    },
    {
      label: "Leadership",
      sublinks: [
        { href: "/TeemAboutUsPage", label: "CEO" },
        { href: "/TeemAboutUsPage", label: "CFO" },
        { href: "/TeemAboutUsPage", label: "CTO" },
      ],
    },
    {
      label: "Careers",
      sublinks: [
        { href: "/TeemCareersPage", label: "Jobs" },
        { href: "/TeemCareersPage", label: "Internships" },
        { href: "/TeemCareersPage", label: "Apply Now" },
      ],
    },
    {
      label: "Contact",
      sublinks: [
        { href: "/TeemContactUsPage", label: "Email Us" },
        { href: "/TeemContactUsPage", label: "Call Us" },
        { href: "/TeemContactUsPage", label: "Visit Us" },
      ],
    },
  ];

  const zenithLinks = [
    {
      label: "Company",
      sublinks: [
        { href: "/ZenithCompanyPage", label: "Our Mission" },
        { href: "/ZenithCompanyPage", label: "Our Team" },
        { href: "/ZenithCompanyPage", label: "History" },
      ],
    },
    {
      label: "Leadership",
      sublinks: [
        { href: "/ZenithAboutUsPage", label: "CEO" },
        { href: "/ZenithAboutUsPage", label: "CFO" },
        { href: "/ZenithAboutUsPage", label: "CTO" },
      ],
    },
    {
      label: "Careers",
      sublinks: [
        { href: "/ZenithCareersPage", label: "Jobs" },
        { href: "/ZenithCareersPage", label: "Internships" },
        { href: "/ZenithCareersPage", label: "Apply Now" },
      ],
    },
    {
      label: "Contact",
      sublinks: [
        { href: "/ZenithContactUsPage", label: "Email Us" },
        { href: "/ZenithContactUsPage", label: "Call Us" },
        { href: "/ZenithContactUsPage", label: "Visit Us" },
      ],
    },
  ];



  const mainLinks = [
    {
      href: "/about",
      label: "ABOUT US",
    },

    {
      href: "/products-services",
      label: "PRODUCTS & SERVICES",
    },

    
  ];

  const teemsheProductLinks = [
    {
      label: "Web Development",
      sublinks: [
        { href: "/ProductPageSoftwareWebsites", label: "Web Apps" },
        { href: "/ProductPageSoftwareWebsites", label: "E-Commerce" },
        { href: "/ProductPageSoftwareWebsites", label: "Landing Pages" },
      ],
    },
    {
      label: "Mobile Development",
      sublinks: [
        { href: "/ProductPageSoftwareMobileApps", label: "iOS Apps" },
        { href: "/ProductPageSoftwareMobileApps", label: "Android Apps" },
        { href: "/ProductPageSoftwareMobileApps", label: "Cross-Platform" },
      ],
    },
    {
      label: "Systems & AI",
      sublinks: [
        { href: "/SystemsDevelopmentPage", label: "Systems Development" },
        { href: "/AIAppsPage", label: "AI Solutions" },
        { href: "/AIAppsPage", label: "Material Development" },
      ],
    },
    {
      label: "Infrastructure",
      sublinks: [
        { href: "/SecurityEnergyPage", label: "Solar Energy Solutions" },
        { href: "/SecurityEnergyPage", label: "CCTV & Surveillance" },
        { href: "/teemshe/consultancy", label: "Consultancy" },
      ],
    },
  ];
  
  const zenithProductLinks = [
    {
      label: "Accredited Training",
      sublinks: [
        { href: "/AccreditedTraining#qcto", label: "QCTO Accredited" },
        { href: "/AccreditedTraining#seta", label: "SETA Accredited" },
        { href: "/AccreditedTraining#trainingpartnerships", label: "Training Partnerships" },
      ],
    },
    {
      label: "Professional Skills",
      sublinks: [
        { href: "/ProfessionalSkills#projectmanagement", label: "Project Management" },
        { href: "/ProfessionalSkills#leadershiptraining", label: "Leadership Training" },
        { href: "/ProfessionalSkills#emotionalintelligence", label: "Emotional Intelligence" },
      ],
    },
    {
      label: "Technology Training",
      sublinks: [
        { href: "/TechnologyTraining#ai", label: "AI & Data Science" },
        { href: "/TechnologyTraining#SAP", label: "SAP / HANA" },
        { href: "/TechnologyTraining#excel", label: "Excel & Productivity Tools" },
      ],
    },
    {
      label: "Sector Training",
      sublinks: [
        { href: "/SectorTraining#publicsector", label: "Public Sector" },
        { href: "/SectorTraining#corporate", label: "Corporate Training" },
        { href: "/SectorTraining#warehouse", label: "Warehouse Management" },
      ],
    },
  ];

  return (
    <div>

      {/* NAVBAR */}

      <div className="flex justify-between items-center h-[72px] px-6 bg-white backdrop-blur-xl border-b border-[#D4AF37]/20 w-full fixed top-0 left-0 right-0 z-50 shadow-[0_8px_40px_rgba(0,0,0,0.25)]">

        {/* LEFT LOGO */}

        <div className="flex items-center space-x-4">

          <Link href="/">
            <Image
              src="/TMMSlogo.png"
              alt="Left Logo"
              width={60}
              height={60}
              className="drop-shadow-lg"
            />
          </Link>

          <Link href="/">
            <Image
              src="/TMMStext.png"
              alt="Logo Text"
              height={54}
              width={220}
              className="hidden sm:block"
            />
          </Link>

        </div>

        {/* DESKTOP LINKS */}

        <div className="hidden sm:flex space-x-12 font-semibold relative z-50">

          {mainLinks.map((item, idx) => (

            <div
              key={idx}
              className="relative"
              onMouseEnter={() => {
                setActiveDropdown(idx);
                setClickTriggered(false);
              }}
              onMouseLeave={(e) => {
                if (!clickTriggered && !e.relatedTarget?.closest?.('[data-dropdown]')) {
                  setActiveDropdown(null);
                }
              }}
            >

              <span
                onClick={() => {
                  if (
                    activeDropdown === idx &&
                    clickTriggered
                  ) {
                    setActiveDropdown(null);
                    setClickTriggered(false);
                  } else {
                    setActiveDropdown(idx);
                    setClickTriggered(true);
                  }
                }}
                className={`
                  px-5 py-2 rounded-xl cursor-pointer transition-all duration-300
                  border border-transparent hover:border-[#D4AF37]/30
                  ${
                    activeDropdown === idx
                      ? "bg-gradient-to-r from-[#D4AF37] to-[#f5d77b] text-[#071529] shadow-lg"
                      : "text-[#D4AF37] hover:text-[#D4AF37] hover:bg-white/5"
                  }
                `}
              >
                {item.label}
              </span>

            </div>

          ))}

        </div>

        {/* CONTACT ICONS */}

        <div className="hidden sm:flex items-center space-x-5 mr-6 text-2xl">

          <div className="group cursor-pointer p-2 rounded-full border border-[#D4AF37]/20 hover:bg-[#D4AF37]/10 transition-all duration-300">

            <HiOutlinePhone className="text-[#D4AF37] group-hover:hidden" />

            <HiPhone className="text-[#D4AF37] hidden group-hover:inline" />

          </div>

          <div className="group cursor-pointer p-2 rounded-full border border-[#D4AF37]/20 hover:bg-[#D4AF37]/10 transition-all duration-300">

            <HiOutlineMail className="text-[#D4AF37] group-hover:hidden" />

            <HiMail className="text-[#D4AF37] hidden group-hover:inline" />

          </div>

        </div>

        {/* MOBILE LOGO */}

        <div className="sm:hidden absolute left-1/2 transform -translate-x-1/2">

          <Link href="/">
            <Image
              src="/TMMStext.png"
              alt="Centered Logo"
              height={60}
              width={170}
            />
          </Link>

        </div>

        {/* MOBILE MENU BUTTON */}

        <div className="sm:hidden z-50">

          <button
            onClick={() => {
              if (mobileMenuOpen) {
                setMobileActiveIndex(null);
                setMobileMenuOpen(false);
              } else {
                setMobileMenuOpen(true);
              }
            }}
            className="text-[#D4AF37]"
          >

            {mobileMenuOpen ? (
              <FiX size={30} />
            ) : (
              <FiMenu size={30} />
            )}

          </button>

        </div>

      </div>

    {/* DESKTOP DROPDOWN */}

{activeDropdown !== null && (

<div
  ref={dropdownRef}
  data-dropdown
  className="fixed top-[72px] left-0 w-screen min-h-[55vh] bg-[#071529]/85 backdrop-blur-2xl border-t border-[#D4AF37]/20 z-40 flex justify-center items-center py-10"
  onMouseEnter={() => setActiveDropdown(activeDropdown)}
  onMouseLeave={() => {
    if (!clickTriggered) {
      setActiveDropdown(null);
    }
  }}
>

  <div className="w-[94%] grid grid-cols-2 gap-8">

    {/* ========================= */}
    {/* TEEMSHE BOX */}
    {/* ========================= */}
    <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#0b1b33]/80 via-[#1b2a44]/60 to-[#f5f7fa]/5 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.45)] hover:border-white/30 transition-all duration-700">

{/* Animated Gradient Layer */}
<div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-[#0b1b33]/60 opacity-70 transform translate-x-[-20%] group-hover:translate-x-0 transition-all duration-700" />

{/* Glow */}
<div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-[#0B1D39]/60 opacity-70" />

{/* Floating Effects */}
<div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
<div className="absolute bottom-0 left-0 w-48 h-48 bg-[#1E3A5F]/40 rounded-full blur-3xl" />

{/* Header */}
<div className="relative z-10 border-b border-white/10 px-8 py-6 flex items-center justify-between">

  <div>
    <h2 className="text-3xl font-extrabold text-white tracking-wide">
      TEEMSHE
    </h2>

    <p className="text-white/60 text-sm mt-1">
      Innovation • Technology • Future Learning
    </p>
  </div>

  <div className="hidden lg:block">
    <Image
      src="/Teemshelogo.png"
      alt="Teemshe"
      width={90}
      height={90}
      className="opacity-90"
    />
  </div>

</div>

{/* Categories */}
<div className="relative z-10 grid grid-cols-2 gap-5 p-8">

{(activeDropdown === 0 ? teemsheLinks : teemsheProductLinks).map((linkGroup, i) => {

    return (

      <div
        key={i}
        className="group/card relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 via-[#0b1b33]/40 to-[#1e2f4d]/30 p-5 hover:border-white/30 hover:-translate-y-1 transition-all duration-500"
      >

        {/* Hover Gradient Sweep */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/card:translate-x-full transition-transform duration-700" />

        <h3 className="text-lg font-bold text-white mb-4 relative z-10">
          {linkGroup.label}
        </h3>

        <ul className="space-y-2 relative z-10">

          {linkGroup.sublinks?.map((sublink, j) => (
            <li key={j}>
              <Link href={sublink.href}>
                <span className="text-white/70 hover:text-white transition-all duration-300 text-sm cursor-pointer">
                  {sublink.label}
                </span>
              </Link>
            </li>
          ))}

        </ul>

      </div>

    );
  })}

</div>

</div>

    {/* ========================= */}
    {/* ZENITH COLLEGE BOX */}
    {/* ========================= */}
    <div className="group relative overflow-hidden rounded-[32px] border border-[#D4AF37]/25 bg-[#0b0b0b]/50 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.35)] hover:border-[#D4AF37]/60 transition-all duration-500">

{/* Gold Glow Base */}
<div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 via-transparent to-[#0B1D39]/60 opacity-80" />

{/* Floating Gold Depth */}
<div className="absolute -top-20 -left-20 w-60 h-60 bg-[#D4AF37]/20 rounded-full blur-3xl" />
<div className="absolute bottom-0 right-0 w-48 h-48 bg-[#D4AF37]/10 rounded-full blur-3xl" />

{/* ✨ Gold Sheen Hover Overlay (NEW) */}
<div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

{/* Header */}
<div className="relative z-10 border-b border-[#D4AF37]/25 px-8 py-6 flex items-center justify-between">

  <div>

    <h2 className="text-3xl font-extrabold text-[#D4AF37] tracking-wide">
      ZENITH COLLEGE
    </h2>

    <p className="text-white/60 text-sm mt-1">
      Academic Excellence • Leadership • Opportunity
    </p>

  </div>

  <div className="hidden lg:block">
    <Image
      src="/Zenithlogo.png"
      alt="Zenith College"
      width={90}
      height={90}
      className="opacity-90"
    />
  </div>

</div>

{/* Categories */}
<div className="relative z-10 grid grid-cols-2 gap-5 p-8">

{(activeDropdown === 0 ? zenithLinks : zenithProductLinks).map((linkGroup, i) => {
    return (

      <div
        key={i}
        className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/15 bg-[#0b1b33]/60 p-5 hover:border-[#D4AF37]/50 hover:-translate-y-1 transition-all duration-500"
      >

        {/* ✨ Card Gold Sheen Hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

        <h3 className="text-lg font-bold text-[#D4AF37] mb-4 relative z-10">
          {linkGroup.label}
        </h3>

        <ul className="space-y-2 relative z-10">

          {linkGroup.sublinks?.map((sublink, j) => (

            <li key={j}>

              <Link href={sublink.href}>

                <span className="text-white/80 hover:text-[#D4AF37] transition-all duration-300 text-sm cursor-pointer">

                  {sublink.label}

                </span>

              </Link>

            </li>

          ))}

        </ul>

      </div>

    );
  })}

</div>

</div>

  </div>

</div>

)}

      {/* MOBILE MENU */}
{/* MOBILE MENU */}

{showMobileMenu && (

<div
  className={`
    sm:hidden fixed top-[72px] left-0 w-full z-40 px-4 py-5
    bg-[#071529]/95 backdrop-blur-2xl
    transition-all duration-300 overflow-y-auto max-h-[calc(100vh-72px)]
    ${
      mobileMenuOpen
        ? "opacity-100 translate-y-0"
        : "opacity-0 -translate-y-5 pointer-events-none"
    }
  `}
>

  <div className="space-y-5">

    {mainLinks.map((item, idx) => {

      const isActive =
        mobileActiveIndex === idx;

      return (

        <div
          key={idx}
          className="bg-white/5 mt-5 border border-[#D4AF37]/20 rounded-3xl overflow-hidden backdrop-blur-xl"
        >

          {/* MAIN BUTTON */}

          <button
            onClick={() =>
              setMobileActiveIndex(
                isActive ? null : idx
              )
            }
            className="w-full px-5 py-4 flex items-center justify-between text-left"
          >

            <span className="text-[#D4AF37] font-bold tracking-wide text-[15px]">
              {item.label}
            </span>

            <span className="text-[#D4AF37] text-xl">
              {isActive ? "−" : "+"}
            </span>

          </button>

          {/* DROPDOWN */}

          <div
            className={`
              overflow-hidden transition-all duration-500
              ${
                isActive
                  ? "max-h-[2500px] opacity-100"
                  : "max-h-0 opacity-0"
              }
            `}
          >

            <div className="px-2 pb-5">

              {/* SIDE BY SIDE */}

              <div className="grid grid-cols-2 gap-3">

         {/* ======================= */}
{/* TEEMSHE */}
{/* ======================= */}

<div className="group relative rounded-3xl border border-[#c0c7d1]/20 bg-gradient-to-br from-[#0B1D39]/90 via-[#132848]/80 to-[#dfe6ee]/5 overflow-hidden backdrop-blur-2xl shadow-[0_15px_60px_rgba(0,0,0,0.35)]">

  {/* Silver Ambient Glow */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#d9e1ea]/10 via-transparent to-[#8f9fb3]/10 opacity-80" />

  {/* Floating Silver Blobs */}
  <div className="absolute -top-12 -left-12 w-40 h-40 bg-[#d9e1ea]/10 rounded-full blur-3xl" />
  <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#94a3b8]/10 rounded-full blur-3xl" />

  {/* ✨ Silver Sheen */}
  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1400ms] ease-out" />

  {/* Header */}
  <div className="relative z-10 border-b border-[#cbd5e1]/10 px-3 py-3 flex flex-col items-center text-center">

    <Image
      src="/Teemshelogo.png"
      alt="Teemshe"
      width={45}
      height={45}
      className="mb-2 drop-shadow-[0_0_15px_rgba(255,255,255,0.25)]"
    />

    <h2 className="text-[#d9e1ea] text-sm font-extrabold tracking-[0.2em]">
      TEEMSHE
    </h2>

    <p className="text-white/50 text-[10px] mt-1">
      Innovation • Technology
    </p>

  </div>

  <div className="p-3 space-y-3 relative z-10">

  {(mobileActiveIndex === 0 ? teemsheLinks : teemsheProductLinks).map(
      (group, gIdx) => (

        <div
          key={gIdx}
          className="group/card relative overflow-hidden rounded-2xl border border-[#d9e1ea]/10 bg-white/[0.03] p-3 backdrop-blur-xl hover:border-[#d9e1ea]/30 transition-all duration-500"
        >

          {/* Silver Card Sheen */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/card:translate-x-full transition-transform duration-1000 ease-out" />

          <p className="text-[#d9e1ea] font-semibold mb-2 text-xs relative z-10">
            {group.label}
          </p>

          <ul className="space-y-1.5 relative z-10">

            {group.sublinks?.map(
              (sublink, sIdx) => (

                <li key={sIdx}>

                  <Link href={sublink.href}>

                    <span className="text-white/75 hover:text-[#d9e1ea] transition-all duration-300 text-[11px] block leading-relaxed">

                      {sublink.label}

                    </span>

                  </Link>

                </li>

              )
            )}

          </ul>

        </div>

      )
    )}

  </div>

</div>

{/* ======================= */}
{/* ZENITH */}
{/* ======================= */}

<div className="group relative rounded-3xl border border-[#D4AF37]/20 bg-[#0B1D39]/75 overflow-hidden backdrop-blur-2xl shadow-[0_15px_60px_rgba(0,0,0,0.35)]">

  {/* Gold Ambient Glow */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/15 via-transparent to-[#0B1D39]/40 opacity-90" />

  {/* Floating Gold Blobs */}
  <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#D4AF37]/15 rounded-full blur-3xl" />
  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-3xl" />

  {/* ✨ Gold Sheen */}
  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1400ms] ease-out" />

  {/* Header */}
  <div className="relative z-10 border-b border-[#D4AF37]/10 px-3 py-3 flex flex-col items-center text-center">

    <Image
      src="/Zenithlogo.png"
      alt="Zenith"
      width={45}
      height={45}
      className="mb-2 drop-shadow-[0_0_15px_rgba(212,175,55,0.35)]"
    />

    <h2 className="text-[#D4AF37] text-sm font-extrabold tracking-[0.2em]">
      ZENITH
    </h2>

    <p className="text-white/50 text-[10px] mt-1">
      Academic Excellence
    </p>

  </div>

  <div className="p-3 space-y-3 relative z-10">

  {(mobileActiveIndex === 0 ? zenithLinks : zenithProductLinks).map(
      (group, gIdx) => (

        <div
          key={gIdx}
          className="group/card relative overflow-hidden rounded-2xl border border-[#D4AF37]/10 bg-white/[0.03] p-3 backdrop-blur-xl hover:border-[#D4AF37]/40 transition-all duration-500"
        >

          {/* Gold Card Sheen */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full group-hover/card:translate-x-full transition-transform duration-1000 ease-out" />

          <p className="text-[#D4AF37] font-semibold mb-2 text-xs relative z-10">
            {group.label}
          </p>

          <ul className="space-y-1.5 relative z-10">

            {group.sublinks?.map(
              (sublink, sIdx) => (

                <li key={sIdx}>

                  <Link href={sublink.href}>

                    <span className="text-white/80 hover:text-[#D4AF37] transition-all duration-300 text-[11px] block leading-relaxed">

                      {sublink.label}

                    </span>

                  </Link>

                </li>

              )
            )}

          </ul>

        </div>

      )
    )}

  </div>

</div>
          

              </div>

            </div>

          </div>

        </div>

      );
    })}

    {/* MOBILE CONTACT */}

    <div className="flex justify-center gap-6 pt-2 pb-6">

      <div className="p-3 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20">

        <HiPhone className="text-[#D4AF37] text-2xl" />

      </div>

      <div className="p-3 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20">

        <HiMail className="text-[#D4AF37] text-2xl" />

      </div>

    </div>

  </div>

</div>

)}

    </div>
  );
};

export default Navbar;
