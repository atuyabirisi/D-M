import {
  MapPin,
  Clock,
  Users,
  CalendarDays,
  CarFront,
  UserRound,
  Ticket,
  Droplets,
  Camera,
  Compass,
  Hotel,
  Mountain,
  Palmtree,
  Binoculars,
  Route,
} from "lucide-react";

import PopularDestinations from "./PopularDestinations";

const packageDetails = [
  { icon: MapPin, label: "Starting Point", value: "Nairobi" },
  { icon: Clock, label: "Trip Duration", value: "1–4+ Days" },
  { icon: Users, label: "Group Size", value: "From 2 People" },
  { icon: CalendarDays, label: "Travel Plans", value: "Flexible" },
];

const travelExperiences = [
  {
    icon: Binoculars,
    title: "Safari Experiences",
    description:
      "Explore Kenya's wildlife and national parks with arrangements that make your safari memorable.",
    items: [
      { icon: CarFront, label: "Safari transport" },
      { icon: UserRound, label: "Professional driver/guide" },
      { icon: Ticket, label: "Park entry arrangements" },
      { icon: Camera, label: "Guided game drives" },
      { icon: Droplets, label: "Drinking water" },
    ],
  },
  {
    icon: Mountain,
    title: "Adventures & Getaways",
    description:
      "Enjoy outdoor activities, scenic escapes and exciting experiences at your chosen destination.",
    items: [
      { icon: CarFront, label: "Transport arrangements" },
      { icon: Compass, label: "Guided outdoor activities" },
      { icon: Ticket, label: "Attraction arrangements" },
      { icon: Route, label: "Pick-up & drop-off" },
    ],
  },
  {
    icon: Palmtree,
    title: "Holiday Experiences",
    description:
      "Plan a relaxing holiday with accommodation, transport and activities arranged around your stay.",
    items: [
      { icon: Hotel, label: "Accommodation arrangements" },
      { icon: CarFront, label: "Transport & transfers" },
      { icon: UserRound, label: "Travel planning assistance" },
    ],
  },
];

function FeaturedPackage() {
  return (
    <section className="bg-[#F7F5EF] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Introduction */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
              Discover More. Experience More.
            </span>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#173F35] sm:text-4xl">
              Explore Kenya's Safari, Adventure & Holiday Destinations
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              From exciting wildlife safaris to scenic getaways and coastal
              holidays, discover incredible destinations across Kenya. Whether
              you have a day or several days, we'll help you plan an experience
              worth remembering.
            </p>
          </div>

          {/* Starting Price */}
          <div className="border-l-2 border-[#C6A15B] pl-5">
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
              Experiences starting from
            </p>

            <p className="mt-1 text-3xl font-semibold text-[#173F35]">
              KSh 6,500
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Per person · Selected trips
            </p>
          </div>
        </div>

        {/* Travel Information */}
        <div className="mt-10 grid grid-cols-2 gap-y-7 rounded-xl bg-[#173F35] px-6 py-8 sm:grid-cols-4 sm:px-8">
          {packageDetails.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <Icon className="h-5 w-5 shrink-0 text-[#C6A15B]" />

              <div>
                <p className="text-xs text-white/60">{label}</p>
                <p className="mt-1 text-sm font-semibold text-white">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Travel Arrangements */}
        <div className="mt-12 border-b border-[#173F35]/10 pb-12">
          <div className="mb-8 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
              Travel With Confidence
            </span>

            <h3 className="mt-2 text-xl font-semibold text-[#173F35] sm:text-2xl">
              What Your Trip Includes
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Every trip is different. From safari arrangements and outdoor
              activities to accommodation and holiday transfers, we help
              organise what you need for your chosen experience.
            </p>
          </div>

          {/* Experience Categories */}
          <div className="grid gap-10 md:grid-cols-3 md:gap-7 lg:gap-10">
            {travelExperiences.map(
              ({ icon: Icon, title, description, items }) => (
                <div key={title}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                      <Icon className="h-5 w-5 text-[#C6A15B]" />
                    </div>

                    <h4 className="text-base font-semibold text-[#173F35]">
                      {title}
                    </h4>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-gray-500">
                    {description}
                  </p>

                  <ul className="mt-5 space-y-4">
                    {items.map(({ icon: ItemIcon, label }) => (
                      <li key={label} className="flex items-center gap-3">
                        <ItemIcon className="h-4 w-4 shrink-0 text-[#C6A15B]" />

                        <span className="text-sm text-gray-600">{label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            )}
          </div>

          <p className="mt-4 border-t border-[#173F35]/10 pt-5 text-sm leading-6 text-gray-900">
            Services and inclusions vary by destination and package. Specific
            arrangements and costs will be confirmed when planning your trip.
          </p>
        </div>

        {/* Popular Destinations */}
        <PopularDestinations />
      </div>
    </section>
  );
}

export default FeaturedPackage;
