import { ArrowUpRight, Compass, MapPin, UsersRound, Check } from "lucide-react";

const reasons = [
  {
    number: "01",
    icon: Compass,
    title: "A Range of Travel Options",
    description:
      "Choose from a variety of trips across Kenya, whether you're looking for a wildlife safari, a beach holiday or a day trip.",
    offerings: ["Wildlife Safaris", "Beach Holidays", "Day Trips"],
  },
  {
    number: "02",
    icon: MapPin,
    title: "Trips Planned for You",
    description:
      "We help you organise your trip, from choosing where to go to arranging the travel details.",
    offerings: [
      "Destination Planning",
      "Transport Arrangements",
      "Trip Coordination",
    ],
  },
  {
    number: "03",
    icon: UsersRound,
    title: "Group Travel Made Easy",
    description:
      "Planning a trip with friends, family or colleagues? We help organise group trips that everyone can enjoy.",
    offerings: ["Friends & Family Trips", "Corporate Trips", "Group Safaris"],
  },
];

function WhyChooseUs() {
  return (
    <section className="overflow-hidden bg-[#173F35] px-6 py-10 text-[#F7F5EF] lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Introduction */}
        <div className="mb-16 max-w-3xl md:mb-20">
          <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
            Why Choose Us?
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-8 text-white/65 md:text-base">
            We offer different ways to explore Kenya, with trips for
            individuals, families, friends and groups.
          </p>
        </div>

        {/* Reasons */}
        <div className="border-t border-white/15">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                key={reason.number}
                className="grid gap-7 border-b border-white/15 py-10 md:grid-cols-[90px_1fr_1.1fr] md:items-start md:gap-10 lg:py-12"
              >
                {/* Number */}
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold tracking-widest text-[#C6A15B]">
                    {reason.number}
                  </span>

                  <div className="h-px w-8 bg-white/20 md:hidden" />
                </div>

                {/* Heading */}
                <div>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#C6A15B]/10 text-[#C6A15B]">
                    <Icon size={20} strokeWidth={1.6} />
                  </div>

                  <h3 className="max-w-sm text-xl font-bold leading-snug md:text-2xl">
                    {reason.title}
                  </h3>
                </div>

                {/* Description and offerings */}
                <div>
                  <p className="max-w-xl text-sm leading-7 text-white/65">
                    {reason.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                    {reason.offerings.map((offering) => (
                      <span
                        key={offering}
                        className="inline-flex items-center gap-2 text-xs font-medium text-white/85"
                      >
                        <Check size={14} className="text-[#C6A15B]" />
                        {offering}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
