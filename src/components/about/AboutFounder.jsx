import { MessageCircle } from "lucide-react";

const AboutFounder = () => {
  return (
    <section className="bg-[#F7F5EF] px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Founder Image */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -bottom-4 -left-4 h-full w-full rounded-2xl border border-[#C6A15B]" />

          <div className="relative h-[420px] overflow-hidden rounded-2xl bg-[#173F35]">
            <img
              src="src/assets/founder.png"
              alt="Founder of D&M Tours and Adventures"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Founder Introduction */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#C6A15B]" />
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#173F35]">
              The Founder D&M Tours and Adventures
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight text-[#173F35] sm:text-4xl">
            A little introduction goes a long way.
          </h2>

          <p className="mt-6 text-base leading-8 text-[#252A27]/70">
            Behind every journey is a person who cares about making the
            experience worthwhile. At D&M Tours and Adventures, we believe in
            building genuine connections with the people who trust us with their
            travel plans.
          </p>

          <p className="mt-5 text-base leading-8 text-[#252A27]/70">
            Whether you're exploring destinations, asking questions or planning
            your next getaway, we're always happy to hear from you.
          </p>

          {/* Replace with verified details */}
          <div className="mt-8 border-t border-[#173F35]/10 pt-6">
            <h3 className="text-xl font-bold text-[#173F35]">Fitz Gerald</h3>

            <p className="mt-1 text-sm font-medium text-[#C6A15B]">
              Founder / CEO
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFounder;
