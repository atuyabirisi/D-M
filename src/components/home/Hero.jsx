import { ArrowRight, Compass } from "lucide-react";
import safariImage from "../../assets/safari.jpeg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[750px] items-center overflow-hidden bg-cover bg-center md:min-h-[850px]"
      style={{
        backgroundImage: `url(${safariImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#102C25]/90 via-[#102C25]/55 to-black/20" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 lg:px-10">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#C6A15B]" />
            <span className="text-xs font-bold uppercase tracking-[4px] text-[#C6A15B]">
              Discover Kenya with D&M
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold leading-[1.2] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Tours, Safaris &
            <br />
            Holiday Packages Across Kenya.
            <br />
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-xl text-sm leading-8 text-white/80 md:text-base">
            Explore Magical Kenya with D&M Tours and Adventures. From exciting
            wildlife safaris and relaxing beach holidays to memorable group
            trips, discover affordable travel experiences and start planning
            your next adventure.
          </p>

          {/* Button */}
          <div className="mt-10">
            <a
              href="/destinations"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#C6A15B] px-8 py-4 text-sm font-bold text-[#102C25] transition hover:bg-white"
            >
              Explore Destinations
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        {/* Bottom Label */}
        <div className="mt-24 hidden items-center gap-4 md:flex">
          <span className="h-10 w-[1px] bg-[#C6A15B]" />
          <span className="text-[10px] font-semibold uppercase tracking-[3px] text-white/70">
            Explore beyond the ordinary
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
