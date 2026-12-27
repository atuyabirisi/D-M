import { MapPin } from "lucide-react";

const teamMembers = [
  {
    name: "David K",
    role: "Co-Founder & Lead Planner",
    image: "src/assets/david-kamau.png",
    bio: "Born in Nakuru and based in Nairobi, David spent a decade exploring Kenya’s national parks before starting D&M to help travellers experience the country at an unhurried pace.",
    favoritePlace: "Laikipia Plateau at dawn",
  },
  {
    name: "Mercy W",
    role: "Co-Founder & Guest Experience",
    image: "src/assets/mercy-wanjiku.png",
    bio: "Mercy oversees every itinerary from the first conversation to the flight home, ensuring seamless logistics and genuine connections with local hosts along the coast and in the bush.",
    favoritePlace: "Lamu Old Town",
  },
  {
    name: "Samuel M",
    role: "Senior Safari Guide",
    image: "src/assets/samuel-ole-ntiati.png",
    bio: "Raised near the Maasai Mara, Samuel brings deep knowledge of animal behaviour, birdlife, and conservation—turning quiet game drives into unforgettable field lessons.",
    favoritePlace: "Mara River crossings",
  },
];

function AboutTeam() {
  return (
    <section
      id="our-team"
      className="border-t border-[#173F35]/10 bg-[#F7F5EF] px-6 py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#C6A15B]" />
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#173F35]">
              The People Behind D&M
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#173F35] sm:text-4xl">
            Small team, firsthand knowledge.
          </h2>

          <p className="mt-4 text-base leading-7 text-[#252A27]/70">
            Meet the people bringing local knowledge and personal attention to
            every travel experience.
          </p>
        </div>

        {/* Team Members */}
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {teamMembers.map((member) => (
            <article key={member.name}>
              <div className="h-[280px] overflow-hidden rounded-2xl bg-[#173F35]/10 sm:h-[320px]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover object-center transition duration-500 hover:scale-105"
                />
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#C6A15B]">
                  {member.role}
                </p>

                <h3 className="mt-2 text-xl font-bold text-[#173F35]">
                  {member.name}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutTeam;
