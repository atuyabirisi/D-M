import { ArrowRight, Compass } from "lucide-react";

const experiences = [
  {
    number: "01",
    title: "Wildlife Safaris",
    description:
      "Discover the beauty of Kenya's wildlife. Experience remarkable landscapes, incredible animals and the excitement of exploring the wild.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
    label: "Explore the Wild",
    interest: "Wildlife Safaris",
  },
  {
    number: "02",
    title: "Beach Holidays",
    description:
      "Take a break and enjoy the Kenyan coast. Discover beautiful beaches, relaxing getaways and memorable coastal experiences.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    label: "Discover the Coast",
    interest: "Beach Holidays",
  },
  {
    number: "03",
    title: "Group Trips",
    description:
      "Bring people together through travel. Plan memorable adventures with friends, family or colleagues.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
    label: "Travel Together",
    interest: "Group Trips and Corporate Tours",
  },
];

function Experiences() {
  return (
    <section
      id="experiences"
      className="bg-[#F7F5EF] px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#C6A15B]">
            Find Your Kind of Adventure
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#173F35] md:text-4xl lg:text-5xl">
            Explore Our <span className="text-[#C6A15B]">Experiences</span>
          </h2>

          <p className="mt-5 text-sm leading-8 text-gray-500 md:text-base">
            However you love to travel, there's a way to experience Magical
            Kenya with D&M Tours and Adventures.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((experience) => (
            <article
              key={experience.number}
              className="group relative min-h-[440px] overflow-hidden rounded-2xl bg-[#102C25]"
            >
              <img
                src={experience.image}
                alt={experience.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#102C25] via-[#102C25]/40 to-transparent" />

              {/* Number */}
              <span className="absolute right-7 top-7 text-sm font-bold tracking-widest text-white/70">
                {experience.number}
              </span>

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-8">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[3px] text-[#C6A15B]">
                  {experience.label}
                </p>

                <h3 className="text-2xl font-bold md:text-3xl">
                  {experience.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/75">
                  {experience.description}
                </p>

                <a
                  href={`/contact?interest=${encodeURIComponent(experience.interest)}`}
                  className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-[#C6A15B] transition group-hover:gap-5"
                >
                  Plan This Experience
                  <ArrowRight size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experiences;
