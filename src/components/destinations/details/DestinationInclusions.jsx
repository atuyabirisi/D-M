import {
  CarFront,
  Hotel,
  Binoculars,
  Ticket,
  Utensils,
  MapPinned,
} from "lucide-react";

const arrangements = [
  {
    icon: CarFront,
    title: "Transport",
    description: "Travel arrangements to and around your destination.",
  },
  {
    icon: Hotel,
    title: "Accommodation",
    description: "Accommodation options to suit your travel plans and budget.",
  },
  {
    icon: Binoculars,
    title: "Activities & Experiences",
    description:
      "Discover the activities and experiences available at your destination.",
  },
  {
    icon: Ticket,
    title: "Park & Attraction Fees",
    description: "Assistance with park entry and attraction arrangements.",
  },
  {
    icon: Utensils,
    title: "Meals",
    description: "Meal arrangements based on your chosen travel package.",
  },
  {
    icon: MapPinned,
    title: "Trip Planning",
    description:
      "Help organising your itinerary around your interests and schedule.",
  },
];

function DestinationInclusions({ destination }) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* Introduction */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Your Trip, Made Easier
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#102C25] md:text-4xl">
            What's Included in Your {destination.name} Trip?
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            From getting there to enjoying your stay, we can help arrange the
            important details of your trip. Tell us what you have in mind, and
            we'll help you put the pieces together.
          </p>

          <a
            href="#enquire"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#102C25] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#173F35]"
          >
            Plan Your Trip
          </a>
        </div>

        {/* Arrangements */}
        <div className="divide-y divide-gray-100">
          {arrangements.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex gap-5 py-6 first:pt-0 last:pb-0"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7F5EF] text-[#C6A15B]">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[#102C25]">
                    {item.title}
                  </h3>

                  <p className="mt-2 leading-7 text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default DestinationInclusions;
