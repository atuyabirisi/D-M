import { Link } from "react-router-dom";
import { MapPin, ArrowUpRight } from "lucide-react";

function DestinationsCard({ destination }) {
  return (
    <article className="group flex flex-col gap-5 border-b border-[#173F35]/15 pb-6 sm:flex-row">
      {/* Image */}
      <div className="h-56 w-full shrink-0 overflow-hidden rounded-xl sm:h-48 sm:w-2/5">
        <img
          src={destination.image}
          alt={`${destination.name}, Kenya`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-center py-1">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C6A15B]">
          {destination.category}
        </span>

        <h2 className="mt-3 text-xl font-bold text-[#173F35]">
          {destination.name}
        </h2>

        <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={15} className="shrink-0 text-[#C6A15B]" />
          {destination.location}
        </div>

        <p className="mt-3 text-sm leading-6 text-gray-600">
          {destination.description}
        </p>

        <div className="mt-5">
          <Link
            to={`/destinations/${destination.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#173F35] transition hover:text-[#C6A15B]"
          >
            Explore Destination
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default DestinationsCard;
