import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Clock,
  Users,
  CalendarDays,
  CarFront,
  UserRound,
  Ticket,
  Droplets,
  Camera,
} from "lucide-react";

const destinations = [
  {
    name: "Maasai Mara",
    slug: "maasai-mara",
    description:
      "Experience Kenya's iconic wildlife and breathtaking landscapes.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=500&q=80",
    tag: "Wildlife Safari",
  },
  {
    name: "Lake Naivasha",
    slug: "lake-naivasha",
    description:
      "Enjoy beautiful lake scenery and unforgettable nature experiences.",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=500&q=80",
    tag: "Nature Escape",
  },
  {
    name: "Hell's Gate",
    slug: "hells-gate",
    description:
      "Discover dramatic gorges, cycling trails and striking scenery.",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=500&q=80",
    tag: "Outdoor Adventure",
  },
  {
    name: "Mt. Longonot",
    slug: "mt-longonot",
    description:
      "Take on a rewarding hike with spectacular views of the Rift Valley.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80",
    tag: "Hiking Adventure",
  },
  {
    name: "Elephant Orphanage",
    slug: "elephant-orphanage",
    description:
      "Get closer to Kenya's conservation efforts and rescued elephants.",
    image:
      "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=500&q=80",
    tag: "Wildlife Experience",
  },
];

const inclusions = [
  { icon: CarFront, label: "Comfortable transport" },
  { icon: UserRound, label: "Professional driver/guide" },
  { icon: Ticket, label: "Park entry fees" },
  { icon: Camera, label: "Game drives & activities" },
  { icon: Droplets, label: "Bottled drinking water" },
  { icon: MapPin, label: "Nairobi pick-up & drop-off" },
];

const FeaturedPackage = () => {
  const handleEnquiry = (destination) => {
    const message = `Hello D&M Tours and Adventures!

I am interested in your Day Trip & Adventure package.

Destination: ${destination}

Please share the available dates, itinerary and pricing.

Thank you.`;

    window.open(
      `https://wa.me/254708511132?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section className="bg-[#F7F5EF] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Package introduction */}
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
              Escape the Ordinary
            </span>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#173F35] sm:text-4xl">
              Day Trips & Adventures Across Kenya
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              Discover Kenya one adventure at a time. Explore remarkable
              destinations, experience incredible landscapes and make the most
              of your day with D&M Tours.
            </p>
          </div>

          {/* Starting price */}
          <div className="flex items-center gap-4 border-l-2 border-[#C6A15B] pl-5 lg:mb-1">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Starting from
              </p>

              <p className="mt-1 text-3xl font-semibold text-[#173F35]">
                KSh 6,500
              </p>

              <p className="text-xs text-gray-500">
                Per person · Minimum 2 people
              </p>
            </div>
          </div>
        </div>

        {/* Package overview */}
        <div className="mt-10 grid grid-cols-2 gap-5 border-y border-[#173F35]/10 py-6 sm:grid-cols-4">
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 shrink-0 text-[#C6A15B]" />
            <div>
              <p className="text-xs text-gray-500">Departure</p>
              <p className="mt-1 text-sm font-semibold text-[#173F35]">
                Nairobi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 shrink-0 text-[#C6A15B]" />
            <div>
              <p className="text-xs text-gray-500">Duration</p>
              <p className="mt-1 text-sm font-semibold text-[#173F35]">
                One Day
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 shrink-0 text-[#C6A15B]" />
            <div>
              <p className="text-xs text-gray-500">Minimum Group</p>
              <p className="mt-1 text-sm font-semibold text-[#173F35]">
                2 People
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CalendarDays className="h-5 w-5 shrink-0 text-[#C6A15B]" />
            <div>
              <p className="text-xs text-gray-500">Departures</p>
              <p className="mt-1 text-sm font-semibold text-[#173F35]">Daily</p>
            </div>
          </div>
        </div>

        {/* Destinations */}
        <div className="mt-14">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
                Find Your Experience
              </span>

              <h3 className="mt-2 text-2xl font-semibold text-[#173F35] sm:text-3xl">
                Popular Day Trip Destinations
              </h3>
            </div>

            <p className="max-w-md text-sm leading-6 text-gray-500">
              Explore some of Kenya's most exciting destinations and choose
              where your next adventure takes you.
            </p>
          </div>

          {/* Compact destination list */}
          <div className="grid gap-x-10 lg:grid-cols-2">
            {destinations.map((destination, index) => (
              <article
                key={destination.slug}
                className="group flex gap-4 border-b border-[#173F35]/10 py-5 first:border-t lg:first:border-t-0"
              >
                <Link
                  to={`/destinations/${destination.slug}`}
                  className="h-24 w-28 shrink-0 overflow-hidden rounded-md sm:h-28 sm:w-36"
                >
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C6A15B]">
                      {destination.tag}
                    </span>

                    <h4 className="mt-1 text-base font-semibold text-[#173F35] sm:text-lg">
                      {destination.name}
                    </h4>

                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-gray-500 sm:text-sm">
                      {destination.description}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Link
                      to={`/destinations/${destination.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#173F35] transition hover:text-[#C6A15B]"
                    >
                      Explore
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleEnquiry(destination.name)}
                      className="text-xs font-semibold text-[#173F35]/60 transition hover:text-[#C6A15B]"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* What's included */}
        <div className="mt-14 rounded-lg bg-white p-6 sm:p-8">
          <div className="mb-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
              Your Trip
            </span>

            <h3 className="mt-2 text-xl font-semibold text-[#173F35] sm:text-2xl">
              What's Included
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {inclusions.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} className="flex items-center gap-3">
                  <Icon className="h-5 w-5 shrink-0 text-[#C6A15B]" />

                  <span className="text-sm text-gray-600">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPackage;
