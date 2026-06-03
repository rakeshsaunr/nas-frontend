import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { RiMenu4Fill } from "react-icons/ri";
import { IoMdClose } from "react-icons/io";

// Animated AnnouncementBar / MarqueeBar Component (unchanged)
const AnnouncementBar = () => {
  const announcementText =
    "🎉 Welcome to Network Automation Solutions! | 🚨 Special Offer: Get a free site survey – Contact us today! | 🏆 Trusted by 500+ businesses across India | 💡 For quick enquiry, call us at +91-9876543210";
  return (
    <div className="w-full bg-gradient-to-r from-red-600 to-red-400 py-1 px-2 text-white overflow-hidden text-xs font-medium sticky top-0 z-[70]">
      <div className="relative w-full flex items-center h-6">
        <div
          className="absolute left-0 top-0 w-full h-full overflow-hidden"
          style={{ pointerEvents: "none" }}
        >
          <div
            className="flex items-center h-full animate-marquee whitespace-nowrap"
            style={{
              animation: "marquee-scroller 36s linear infinite",
            }}
          >
            <span className="mx-2">{announcementText}</span>
            <span className="mx-2">{announcementText}</span>
            <span className="mx-2">{announcementText}</span>
          </div>
        </div>
        <span className="sr-only">{announcementText}</span>
      </div>
      <style>
        {`
          @keyframes marquee-scroller {
            0% { transform: translateX(0);}
            100% { transform: translateX(-50%);}
          }
          @media (max-width: 768px) {
            .animate-marquee {
              animation-duration: 28s !important;
            }
          }
        `}
      </style>
    </div>
  );
};

const AnimatedHamburger = ({ open, toggle }) => {
  return (
    <button
      aria-label={open ? "Close menu" : "Open menu"}
      tabIndex={0}
      type="button"
      onClick={toggle}
      className="relative w-9 h-9 rounded flex flex-col items-center justify-center focus:outline-none z-50 group text-red-600"
      style={{ background: "none", minWidth: 0, padding: 0 }}
    >
      <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      <span className="relative w-[2.2rem] h-[2.2rem] flex items-center justify-center">
        <RiMenu4Fill
          size={32}
          className={`absolute transition-all duration-300 ${open ? "opacity-0 scale-90" : "opacity-100 scale-100"}`}
        />
        <IoMdClose
          size={32}
          className={`absolute transition-all duration-300 ${open ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
        />
        {!open && (
          <span
            className="
              absolute left-1/2 -translate-x-1/2 bottom-[-5px]
              h-[0.24rem] bg-red-600 rounded-full w-0 
              group-hover:w-4/5
              transition-all duration-300
            "
            style={{ transition: "all 0.35s cubic-bezier(.4,2,.6,1)" }}
          ></span>
        )}
      </span>
    </button>
  );
};

const useDropdown = (initial = false, delay = 200) => {
  const [open, setOpen] = useState(initial);
  const timeoutRef = useRef(null);

  const clearTimeoutRef = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    clearTimeoutRef();
    setOpen(true);
  };

  const handleMouseLeave = () => {
    clearTimeoutRef();
    timeoutRef.current = setTimeout(() => setOpen(false), delay);
  };

  const handleDropdownMouseEnter = handleMouseEnter;
  const handleDropdownMouseLeave = handleMouseLeave;

  const handleToggleClick = (e) => {
    e.preventDefault();
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    return () => {
      clearTimeoutRef();
    };
  }, []);

  return {
    open,
    setOpen,
    handleMouseEnter,
    handleMouseLeave,
    handleDropdownMouseEnter,
    handleDropdownMouseLeave,
    handleToggleClick,
  };
};

const useSubDropdown = (initial = false, delay = 200) => {
  const [open, setOpen] = useState(initial);
  const timeoutRef = useRef(null);

  const clearTimeoutRef = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    clearTimeoutRef();
    setOpen(true);
  };

  const handleMouseLeave = () => {
    clearTimeoutRef();
    timeoutRef.current = setTimeout(() => setOpen(false), delay);
  };

  const handleToggleClick = (e) => {
    e?.preventDefault?.();
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    return () => {
      clearTimeoutRef();
    };
  }, []);

  return { open, handleMouseEnter, handleMouseLeave, handleToggleClick };
};

const Navbar = () => {
  const productDropdown = useDropdown(false, 200);
  const joinHandDropdown = useDropdown(false, 200);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductOpen, setMobileProductOpen] = useState(false);
  const [mobileJoinHandOpen, setMobileJoinHandOpen] = useState(false);

  const desktopProductDropdownItems = [
    {
      label: "CCTV Surveillance Systems",
      to: "/product/cctv-surveillance",
      sub: null,
    },
    {
      to: "/product/biometric-systems",
      label: "Biometric Systems",
      sub: null,
    },
    {
      to: "/product/networking-solutions",
      label: "Networking Solutions",
      sub: null,
    },
    {
      label: "EPABX Systems",
      to: "/product/epabx",
      sub: null,
    },
    {
      to: "/product/security-solution",
      label: "Security Solutions",
      sub: null,
    },
    {
      to: "/product/home-automation",
      label: "Home Automation",
      sub: null,
    },
  ];

  const mobileProductDropdownItems = desktopProductDropdownItems;

  const joinHandDropdownItems = [
    {
      to: "/pages/career",
      label: "Career With Us",
    },
    {
      to: "/pages/internship",
      label: "Internship Program",
    },
    {
      to: "/pages/partner-with-us",
      label: "Partner With Us",
    },
    {
      to: "/pages/franchise-opportunity",
      label: "Franchise Opportunity",
    },
    {
      to: "/pages/dealer-registration",
      label: "Dealer Registration",
    },
    {
      to: "/pages/vendor-registration",
      label: "Vendor Registration",
    },
  ];

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <AnnouncementBar />
      <nav className="bg-[#f2fbff] shadow-sm sticky top-[31px] md:top-[26px] z-50 animate-slide-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <div className="flex items-center flex-shrink-0 animate-fade-in-left">
              <Link
                to="/"
                aria-label="Home"
                onClick={handleLogoClick}
                className="flex items-center"
              >
                <img
                  className="h-35 w-35 object-contain transition-transform duration-300 hover:scale-105"
                  src="/logo.png"
                  alt="Logo"
                />
              </Link>
            </div>

            {/* CENTER: Nav links */}
            <div className="hidden md:flex flex-1 justify-center">
              <div className="flex items-center space-x-6">
                {/* About - NORMAL LINK, DROPDOWN REMOVED */}
                <Link
                  to="/pages/about"
                  className="hover:text-red-600 text-sm px-2 py-1 relative group animate-stagger-fade-in"
                  style={{ animationDelay: "0s" }}
                >
                  About
                  <span className="absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-red-600 -translate-x-1/2 group-hover:w-full transition-all duration-300" />
                </Link>
                {/* Product dropdown (no nested drop for CCTV, EPABX anymore) */}
                <div
                  className="relative group animate-stagger-fade-in"
                  style={{ animationDelay: "0.15s" }}
                  onMouseEnter={productDropdown.handleMouseEnter}
                  onMouseLeave={productDropdown.handleMouseLeave}
                >
                  <button
                    className="flex items-center space-x-1 hover:text-red-600 text-sm px-2 py-1 relative bg-transparent focus:outline-none"
                    onClick={productDropdown.handleToggleClick}
                  >
                    <span>Product</span>
                    <ChevronDown size={16} />
                    <span className="absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-red-600 -translate-x-1/2 group-hover:w-full transition-all duration-300"></span>
                  </button>
                  {productDropdown.open && (
                    <div
                      className="absolute left-0 mt-2 w-64 bg-white rounded-lg shadow-lg py-2 z-50 animate-fade-in-up"
                      onMouseEnter={productDropdown.handleDropdownMouseEnter}
                      onMouseLeave={productDropdown.handleDropdownMouseLeave}
                    >
                      {desktopProductDropdownItems.map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          className="block px-3 py-1 text-sm hover:bg-gray-100"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                {/* Our Work - removed */}
                <Link
                  to="/pages/services"
                  className="hover:text-red-600 text-sm px-2 py-1 relative group animate-stagger-fade-in"
                  style={{ animationDelay: "0.60s" }}
                >
                  Services
                  <span className="absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-red-600 -translate-x-1/2 group-hover:w-full transition-all duration-300" />
                </Link>
                {/* Project & People - direct link to photo-gallery */}
                <Link
                  to="/pages/photo-gallery"
                  className="hover:text-red-600 text-sm px-2 py-1 relative group animate-stagger-fade-in"
                  style={{ animationDelay: "0.75s" }}
                >
                  Project & Gallery
                  <span className="absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-red-600 -translate-x-1/2 group-hover:w-full transition-all duration-300" />
                </Link>
                {/* Contact link added after Work */}
                <Link
                  to="/pages/contact"
                  className="hover:text-red-600 text-sm px-2 py-1 relative group animate-stagger-fade-in"
                  style={{ animationDelay: "0.63s" }}
                >
                  Contact
                  <span className="absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-red-600 -translate-x-1/2 group-hover:w-full transition-all duration-300" />
                </Link>
                {/* Join Hand */}
                <div
                  className="relative group animate-stagger-fade-in"
                  style={{ animationDelay: "0.90s" }}
                  onMouseEnter={joinHandDropdown.handleMouseEnter}
                  onMouseLeave={joinHandDropdown.handleMouseLeave}
                >
                  <button
                    className="flex items-center space-x-1 hover:text-red-600 text-sm px-2 py-1 relative bg-transparent focus:outline-none"
                    onClick={joinHandDropdown.handleToggleClick}
                  >
                    <span>Join Hand</span>
                    <ChevronDown size={16} />
                    <span className="absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-red-600 -translate-x-1/2 group-hover:w-full transition-all duration-300"></span>
                  </button>
                  {joinHandDropdown.open && (
                    <div
                      className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-2 z-50 animate-fade-in-up"
                      onMouseEnter={joinHandDropdown.handleDropdownMouseEnter}
                      onMouseLeave={joinHandDropdown.handleDropdownMouseLeave}
                    >
                      {joinHandDropdownItems.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="block px-3 py-1 text-sm hover:bg-gray-100"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                {/* Enquiry Now Button - desktop */}
                <Link
                  to="/pages/enquiry-form"
                  className="ml-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-red-600 to-red-400 text-white text-sm font-semibold shadow-md hover:scale-105 hover:shadow-lg transition-transform duration-200 animate-stagger-fade-in"
                  style={{ animationDelay: "1s" }}
                >
                  Enquiry Now
                </Link>
                {/* Login Button - desktop */}
                <Link
                  to="/login"
                  className="ml-2 px-3 py-1.5 rounded-full border-2 border-red-500 text-red-600 text-sm font-semibold hover:bg-red-50 hover:scale-105 transition-all duration-200 animate-stagger-fade-in"
                  style={{ animationDelay: "1.1s" }}
                >
                  Login
                </Link>
              </div>
            </div>

            {/* RIGHT: Hamburger */}
            <div className="flex items-center space-x-3 ml-auto animate-fade-in-right">
              <div className="md:hidden flex items-center h-14">
                <AnimatedHamburger
                  open={mobileMenuOpen}
                  toggle={() => setMobileMenuOpen((o) => !o)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden bg-white shadow-lg absolute top-16 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
            mobileMenuOpen ? "max-h-[80vh] opacity-100 animate-fade-in" : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="flex flex-col px-4 py-4 space-y-2">
            {/* About (mobile) */}
            <Link
              to="/pages/about"
              className="block px-2 py-1 hover:text-red-600 text-sm animate-stagger-fade-in"
              style={{ animationDelay: "0s" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            {/* Product (mobile) - NO dropdown for CCTV/EPABX */}
            <div>
              <button
                className="flex items-center w-full justify-between px-2 py-1 text-left font-normal hover:text-red-600 text-sm"
                onClick={() => setMobileProductOpen((v) => !v)}
              >
                <span>Product</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${mobileProductOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  mobileProductOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden pl-4">
                  {mobileProductDropdownItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="block px-2 py-1 text-sm hover:bg-gray-100 rounded"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {/* Our Work - removed */}
            <Link
              to="/pages/services"
              className="hover:text-red-600 text-sm px-2 py-1 relative group animate-stagger-fade-in"
              style={{ animationDelay: "0.60s" }}
            >
              Services
              <span className="absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-red-600 -translate-x-1/2 group-hover:w-full transition-all duration-300" />
            </Link>
            {/* Project & People (mobile) - direct link to photo-gallery */}
            <Link
              to="/pages/photo-gallery"
              className="hover:text-red-600 text-sm px-2 py-1 relative group animate-stagger-fade-in"
              style={{ animationDelay: "0.75s" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Project & Gallery
              <span className="absolute -bottom-0.5 left-1/2 w-0 h-0.5 bg-red-600 -translate-x-1/2 group-hover:w-full transition-all duration-300" />
            </Link>
            {/* Contact */}
            <Link
              to="/pages/contact"
              className="block px-2 py-1 hover:text-red-600 text-sm animate-stagger-fade-in"
              style={{ animationDelay: "0.33s" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            {/* Join Hand Dropdown (Mobile) */}
            <div>
              <button
                className="flex items-center w-full justify-between px-2 py-1 text-left font-normal hover:text-red-600 text-sm"
                onClick={() => setMobileJoinHandOpen((v) => !v)}
              >
                <span>Join Hand</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${mobileJoinHandOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  mobileJoinHandOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden pl-4">
                  {joinHandDropdownItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-2 py-1 text-sm hover:bg-gray-100 rounded"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {/* CTA Buttons - Mobile Premium Styling */}
            <div className="flex flex-col items-center gap-4 mt-6 mb-2">
              <Link
                to="/pages/enquiry-form"
                className="w-[220px] px-6 py-3 rounded-full bg-gradient-to-r from-red-600 to-red-500 text-white text-base font-semibold shadow-lg shadow-red-100/50 hover:scale-[1.04] hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 text-center"
                style={{letterSpacing: 0.01}}
                onClick={() => setMobileMenuOpen(false)}
              >
                Enquiry Now
              </Link>
              <Link
                to="/login"
                className="w-[220px] px-6 py-3 rounded-full bg-white border border-red-500 text-red-600 text-base font-semibold shadow hover:shadow-lg hover:bg-red-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-300 text-center"
                style={{letterSpacing: 0.01}}
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;