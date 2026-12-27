import { ArrowDown } from "lucide-react";

function ExperiencesHero() {
  return (
    <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden bg-[#102C25] px-6 pt-28 text-center">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=90"
        alt="African wildlife safari landscape"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Image overlay */}
      <div className="absolute inset-0 bg-[#102C25]/60" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto max-w-4xl">
        <p className="mb-5 text-xs font-bold uppercase tracking-[4px] text-[#C6A15B]">
          Discover Your Kind of Adventure
        </p>

        <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
          More Than Places.
          <br />
          <span className="text-[#C6A15B]">Unforgettable Experiences.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
          From the excitement of wildlife adventures to peaceful getaways and
          cultural discoveries, explore different ways to make your next journey
          memorable.
        </p>

        <a
          href="#experience-categories"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#C6A15B] px-7 py-4 text-sm font-bold text-[#102C25] transition hover:bg-white"
        >
          Explore Experiences
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  );
}

export default ExperiencesHero;
