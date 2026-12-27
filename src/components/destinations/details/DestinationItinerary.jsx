const DestinationItinerary = ({ destination }) => {
  return (
    <section className="bg-[#F7F5EF] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Your Trip
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#102C25] md:text-4xl">
            Suggested Itinerary
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Here's an idea of how you could spend your time in{" "}
            {destination.name}. Your trip can be adjusted to suit your plans.
          </p>
        </div>

        <div className="relative ml-3 space-y-10 border-l border-[#C6A15B]/50 pl-8 md:ml-6 md:pl-12">
          {destination.itinerary.map((item, index) => (
            <article key={index} className="relative">
              {/* Timeline marker */}
              <span className="absolute -left-[39px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#F7F5EF] bg-[#C6A15B] md:-left-[55px]" />

              <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
                <span className="text-sm font-semibold uppercase tracking-wider text-[#C6A15B]">
                  {item.day}
                </span>

                <h3 className="mt-2 text-xl font-semibold text-[#102C25]">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationItinerary;
