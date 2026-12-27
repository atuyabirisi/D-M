import { MapPin, Compass } from "lucide-react";

function AboutHero() {
  return (
    <section className="bg-[#F7F5EF] px-6 pb-20 pt-32 lg:px-10 lg:pb-28 lg:pt-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-[2px] w-10 bg-[#C6A15B]" />
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#173F35]">
            About D&M
          </span>
        </div>

        <div className="grid gap-10 border-b border-[#173F35]/15 pb-12 lg:grid-cols-2 lg:gap-20 lg:pb-16">
          {/* Main Heading */}
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#173F35] sm:text-5xl lg:text-6xl">
              D&amp;M Tours
              <span className="block text-[#C6A15B]">&amp; Adventures</span>
            </h1>
          </div>

          {/* Introduction */}
          <div className="flex flex-col justify-center">
            <p className="text-lg leading-8 text-[#252A27]/80">
              We are a Nairobi-based team of travel planners, naturalists, and
              guides brought together by a simple belief: exploring Kenya should
              feel personal, unhurried, and deeply connected to the places you
              visit.
            </p>

            <div className="mt-8 grid gap-6 border-t border-[#173F35]/15 pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 shrink-0 text-[#C6A15B]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#173F35]">
                    Our Location
                  </p>
                  <p className="mt-1 text-sm text-[#252A27]/65">
                    Nairobi, Kenya
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Compass size={20} className="mt-1 shrink-0 text-[#C6A15B]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#173F35]">
                    What We Do
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#252A27]/65">
                    Safaris, holidays and group travel across Kenya and beyond.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
