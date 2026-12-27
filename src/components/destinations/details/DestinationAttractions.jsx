import { MapPin } from "lucide-react";

const DestinationAttractions = ({ destination }) => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Places to Explore
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#102C25] md:text-4xl">
            What You Can Discover
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Explore some of the places and experiences that make{" "}
            {destination.name} worth visiting.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destination.attractions.map((attraction, index) => (
            <article
              key={index}
              className="rounded-2xl border border-gray-100 bg-[#F7F5EF] p-7 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#102C25] text-[#C6A15B]">
                <MapPin size={20} />
              </div>

              <h3 className="text-xl font-semibold text-[#102C25]">
                {attraction.name}
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                {attraction.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationAttractions;
