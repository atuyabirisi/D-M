import { CheckCircle2 } from "lucide-react";

const DestinationOverview = ({ destination }) => {
  return (
    <section className="bg-[#F7F5EF] py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-start">
        {/* Overview */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Discover the Destination
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#102C25] md:text-4xl">
            Experience {destination.name}
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            {destination.description}
          </p>
        </div>

        {/* Highlights */}
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h3 className="text-xl font-semibold text-[#102C25]">
            Trip Highlights
          </h3>

          <div className="mt-6 space-y-5">
            {destination.highlights.map((highlight, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="mt-1 shrink-0 text-[#C6A15B]"
                />

                <p className="text-gray-600">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestinationOverview;
