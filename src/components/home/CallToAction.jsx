import { ArrowRight } from "lucide-react";

function CallToAction() {
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center px-6 py-28 text-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=85')",
      }}
    >
      <div className="absolute inset-0 bg-[#102C25]/85" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[4px] text-[#C6A15B]">
          Your next adventure awaits
        </span>

        <h2 className="mt-6 text-3xl font-bold leading-snug text-white md:text-5xl">
          The world is waiting.
          <br />
          Where will you go?
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/70">
          Have a destination in mind? Let's talk about your next travel
          experience.
        </p>

        <a
          href="https://wa.me/254708511132?text=Hello%20D%26M%20Tours%20and%20Adventures.%20I%20would%20like%20to%20discuss%20a%20trip."
          target="_blank"
          rel="noreferrer"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C6A15B] px-9 py-4 text-sm font-bold text-[#102C25] transition hover:bg-white"
        >
          Let's Plan Your Trip
          <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

export default CallToAction;
