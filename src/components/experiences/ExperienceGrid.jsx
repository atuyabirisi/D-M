import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import experiences from "../../data/experiences";

function ExperienceGrid() {
  return (
    <section className="bg-[#F7F5EF] px-6 pb-24 lg:px-10 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
          {experiences.map((experience) => (
            <article
              key={experience.number}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden sm:h-80">
                <img
                  src={experience.image}
                  alt={experience.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#102C25]/60 via-transparent to-transparent" />

                <span className="absolute bottom-5 left-6 text-sm font-bold tracking-widest text-white/80">
                  {experience.number}
                </span>
              </div>

              {/* Content */}
              <div className="p-7 sm:p-9">
                <h3 className="text-2xl font-bold text-[#173F35]">
                  {experience.title}
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#252A27]/65">
                  {experience.description}
                </p>

                <Link
                  to={`/contact?interest=${encodeURIComponent(experience.interest)}`}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#173F35] transition hover:text-[#C6A15B]"
                >
                  Enquire about this experience
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceGrid;
