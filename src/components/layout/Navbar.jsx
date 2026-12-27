import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  const isLightPage = ["/about", "/contact"].includes(location.pathname);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Destinations", href: "/destinations" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  const headerStyles =
    scrolled || isLightPage
      ? "bg-[#F7F5EF]/95 text-[#173F35] shadow-sm backdrop-blur-md"
      : "bg-transparent text-white";

  const linkStyles =
    scrolled || isLightPage ? "text-[#173F35]/90" : "text-white/90";

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${headerStyles}`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="text-current">
          <span className="block text-2xl font-bold tracking-tight">
            D&M<span className="text-[#C6A15B]">.</span>
          </span>

          <span className="text-[9px] font-semibold uppercase tracking-[3px]">
            Tours & Adventures
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`text-sm font-semibold transition hover:text-[#C6A15B] ${linkStyles}`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Contact Button */}
        <Link
          to="/plan-your-trip"
          onClick={closeMenu}
          className="rounded-full bg-[#C6A15B] px-5 py-3 text-center text-sm font-bold text-[#102C25]"
        >
          Plan Your Trip
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen((previous) => !previous)}
          className={`lg:hidden ${linkStyles}`}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className={`mx-4 mb-4 rounded-xl p-6 shadow-xl lg:hidden ${
            scrolled || isLightPage ? "bg-white" : "bg-[#102C25]"
          }`}
        >
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={closeMenu}
                className={`text-sm font-semibold transition hover:text-[#C6A15B] ${
                  scrolled || isLightPage ? "text-[#173F35]" : "text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <Link
              to="/plan-your-trip"
              onClick={closeMenu}
              className="rounded-full bg-[#C6A15B] px-5 py-3 text-center text-sm font-bold text-[#102C25]"
            >
              Plan Your Trip
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
