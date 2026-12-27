import { ArrowDown } from "lucide-react";

function TravelPlanningHero() {
  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#102C25] px-6 py-24 lg:min-h-[480px] lg:px-10">
      <img
        src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=2000&q=85"
        alt="Travellers enjoying a memorable travel experience"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#102C25] via-[#102C25]/85 to-[#102C25]/40" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#C6A15B]">
            Your Next Adventure Starts Here
          </p>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Let's Plan Your Next
            <span className="block text-[#C6A15B]">Trip.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-8 text-white/75 md:text-base">
            Whether you're dreaming of a wildlife safari, a relaxing beach
            holiday, a weekend getaway or an exciting adventure, we're here to
            help you make it happen. Tell us what you're planning, and let's put
            together a trip you'll love.
          </p>

          <a
            href="#travel-enquiry"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C6A15B] px-7 py-4 text-sm font-bold text-[#102C25] transition hover:bg-white"
          >
            Start Planning
            <ArrowDown size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default TravelPlanningHero;
