function DestinationsHero() {
  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#102C25] px-6 py-24 lg:min-h-[480px] lg:px-10">
      <img
        src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=90"
        alt="Wildlife roaming across the African savannah"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#102C25] via-[#102C25]/80 to-[#102C25]/30" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#C6A15B]">
            Discover Kenya with D&M Tours
          </p>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Find Your Next
            <span className="block text-[#C6A15B]">Adventure.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
            From exciting wildlife safaris and scenic getaways to relaxing beach
            holidays, discover places worth exploring across Kenya. Find a
            destination that interests you, and let us help you plan the trip.
          </p>

          <a
            href="#destination-list"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C6A15B] px-7 py-4 text-sm font-bold text-[#102C25] transition hover:bg-white"
          >
            Explore Destinations
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default DestinationsHero;
