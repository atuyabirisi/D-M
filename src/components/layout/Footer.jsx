import { Phone, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer id="contact" className="bg-[#0c3b2f] px-6 pb-8 pt-16 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 border-b border-white/10 pb-14 md:grid-cols-3">
        <div>
          <a href="#home" className="text-white">
            <span className="block text-3xl font-bold">
              D&M<span className="text-[#C6A15B]">.</span>
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-[3px]">
              Tours & Adventures
            </span>
          </a>

          <p className="mt-6 max-w-sm text-sm leading-8 text-white/60">
            Discover new places, explore beautiful destinations and make every
            journey an adventure worth remembering.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">Explore</h3>

          <div className="mt-6 flex flex-col gap-4 text-sm text-white/60">
            <a href="#home" className="hover:text-[#C6A15B]">
              Home
            </a>
            <a href="#destinations" className="hover:text-[#C6A15B]">
              Destinations
            </a>
            <a href="#experiences" className="hover:text-[#C6A15B]">
              Experiences
            </a>
            <a href="#about" className="hover:text-[#C6A15B]">
              About Us
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">Get in Touch</h3>

          <div className="mt-6 flex flex-col gap-5 text-sm text-white/60">
            <a
              href="https://wa.me/254708511132"
              className="flex items-center gap-3 hover:text-[#C6A15B]"
            >
              <Phone size={17} />
              +254 708 511 132
            </a>

            <a
              href="mailto:info@dmtoursandadventures.com"
              className="flex items-center gap-3 hover:text-[#C6A15B]"
            >
              <Mail size={17} />
              Email us
            </a>
          </div>

          <div className="mt-7 flex gap-4 text-white/70">
            <a href="#contact" aria-label="Facebook">
              <FaFacebookF size={20} />
            </a>
            <a href="#contact" aria-label="Instagram">
              <FaInstagram size={20} />
            </a>
            <a href="#contact" aria-label="Twitter">
              <FaXTwitter size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 pt-8 text-xs text-white/40 md:flex-row">
        <p>
          © {new Date().getFullYear()} D&M Tours and Adventures. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
