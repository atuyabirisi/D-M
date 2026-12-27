import destinations from "../../data/destinations";
import DestinationsCard from "./DestinationsCard";

function DestinationsGrid() {
  return (
    <section id="destination-list" className="bg-[#F7F5EF] px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Section Introduction */}
        <div className="mb-12 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#C6A15B]">
            Find Your Next Experience
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#173F35] sm:text-4xl">
            Explore Kenya's Destinations
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600">
            From incredible wildlife encounters and outdoor adventures to
            relaxing coastal holidays, discover places worth exploring across
            Kenya.
          </p>
        </div>

        {/* Destination List */}
        <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
          {destinations.map((destination) => (
            <DestinationsCard
              key={destination.slug}
              destination={destination}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default DestinationsGrid;
