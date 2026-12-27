import { ArrowRight, Users, Compass, Waves, Heart } from "lucide-react";
import { Link } from "react-router-dom";

function GroupTravel() {
  const experiences = [
    {
      icon: Compass,
      title: "Group Safaris",
      description:
        "Explore Kenya's wildlife destinations and enjoy unforgettable safari experiences together.",
    },
    {
      icon: Waves,
      title: "Beach Getaways",
      description:
        "Escape to Kenya's beautiful coastline for relaxing beach holidays and coastal adventures.",
    },
    {
      icon: Heart,
      title: "Friends & Family Trips",
      description:
        "Bring everyone together for memorable holidays, weekend escapes and shared adventures.",
    },
  ];

  return (
    <section className="overflow-hidden bg-white px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <div className="relative">
          <div className="relative h-[380px] overflow-hidden rounded-2xl sm:h-[480px]">
            <img
              src="https://images.unsplash.com/photo-1704495669300-216e12543f9f?auto=format&fit=crop&w=1400&q=85"
              alt="Visitors sharing a cultural experience with Maasai community members in Kenya"
              loading="lazy"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#102C25]/40 to-transparent" />
          </div>

          {/* Floating Label */}
          <div className="absolute -bottom-6 right-5 rounded-xl bg-[#173F35] p-6 text-white shadow-xl sm:-right-6 sm:p-8">
            <Users size={27} className="mb-3 text-[#C6A15B]" />

            <p className="text-2xl font-bold">Travel Together</p>

            <p className="mt-1 text-xs text-white/70">
              More moments. More memories.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="pt-5 lg:pt-0">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#C6A15B]">
            Group Travel Experiences
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#173F35] md:text-4xl lg:text-5xl">
            Experience Group Safaris, Getaways & Adventures Together.
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-500 md:text-base">
            Some adventures are even better when shared. Whether it's a wildlife
            safari, a relaxing beach holiday or a getaway with friends and
            family, we help bring your travel plans to life. Gather your people
            and let D&M Tours and Adventures take care of the journey.
          </p>

          {/* Travel Experiences */}
          <div className="mt-9 space-y-6">
            {experiences.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7F5EF] text-[#173F35]">
                  <Icon size={21} />
                </div>

                <div>
                  <h3 className="font-bold text-[#173F35]">{title}</h3>

                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <Link
            to="/plan-your-trip"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#173F35] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#C6A15B] hover:text-[#102C25]"
          >
            Plan a Group Trip
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default GroupTravel;
