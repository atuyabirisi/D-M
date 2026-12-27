import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import destinations from "../../data/destinations";

function PopularDestinations() {
  return (
    <div id="destinations" className="pt-12 sm:pt-14">
      {/* Destination Introduction */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Find Your Next Experience
          </span>

          <h3 className="mt-3 text-2xl font-semibold leading-tight text-[#173F35] sm:text-3xl">
            Explore Kenya's Top Destinations
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
            Explore wildlife safaris, scenic outdoor adventures and relaxing
            coastal holidays across Kenya.
          </p>
        </div>

        <Link
          to="/destinations"
          className="inline-flex shrink-0 items-center gap-2 border-b border-[#173F35]/30 pb-2 text-sm font-semibold text-[#173F35] transition hover:border-[#C6A15B] hover:text-[#C6A15B]"
        >
          Explore All Destinations
          <ArrowRight size={17} />
        </Link>
      </div>

      {/* Destination List */}
      <div className="mt-7 grid gap-x-12 md:grid-cols-2 lg:gap-x-16">
        {destinations.map((destination) => (
          <Link
            key={destination.slug}
            to={
              destination.hasDetails
                ? `/destinations/${destination.slug}`
                : "/destinations"
            }
            className="group grid grid-cols-[30px_1fr_36px] items-center gap-4 border-b border-[#173F35]/15 py-6 transition hover:border-[#C6A15B] sm:py-7"
          >
            <span className="pt-1 text-xs font-bold tracking-wider text-[#C6A15B]">
              {destination.number}
            </span>

            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-gray-400">
                {destination.region}
              </p>

              <h4 className="text-lg font-semibold text-[#173F35] transition group-hover:text-[#C6A15B] sm:text-xl">
                {destination.name}
              </h4>

              <p className="mt-2 text-xs leading-6 text-gray-500 sm:text-sm">
                {destination.description}
              </p>
            </div>

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#173F35]/20 text-[#173F35] transition group-hover:border-[#C6A15B] group-hover:bg-[#C6A15B] group-hover:text-[#102C25]">
              <ArrowDownRight size={19} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default PopularDestinations;
