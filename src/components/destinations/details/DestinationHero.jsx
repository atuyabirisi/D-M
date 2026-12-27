import { Link } from "react-router-dom";
import { ArrowLeft, CalendarDays, MapPin, MessageCircle } from "lucide-react";

function DestinationHero({ destination }) {
  return (
    <section
      className="relative flex min-h-[70vh] items-center bg-cover bg-center"
      style={{ backgroundImage: `url(${destination.image})` }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#102C25]/90 via-[#102C25]/60 to-black/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-36 lg:px-10">
        <Link
          to="/destinations"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-[#C6A15B]"
        >
          <ArrowLeft size={17} />
          All Destinations
        </Link>

        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#C6A15B]">
            {destination.category}
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-white md:text-6xl">
            {destination.name}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-white/80">
            <span className="flex items-center gap-2">
              <MapPin size={17} className="text-[#C6A15B]" />
              {destination.location}
            </span>

            {destination.duration && (
              <span className="flex items-center gap-2">
                <CalendarDays size={17} className="text-[#C6A15B]" />
                {destination.duration}
              </span>
            )}
          </div>

          <p className="mt-7 max-w-2xl text-sm leading-8 text-white/85 md:text-base">
            {destination.description}
          </p>

          <a
            href="#enquire"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C6A15B] px-7 py-4 text-sm font-bold text-[#102C25] transition hover:bg-white"
          >
            <MessageCircle size={18} />
            Plan Your Trip
          </a>
        </div>
      </div>
    </section>
  );
}

export default DestinationHero;
