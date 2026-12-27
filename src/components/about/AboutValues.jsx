const values = [
  {
    number: "01",
    title: "Personalised Travel",
    description:
      "Every traveller has different interests and needs. We plan safaris, holidays and getaways around your preferences, schedule and budget.",
  },
  {
    number: "02",
    title: "Local Knowledge",
    description:
      "Based in Nairobi, we bring local knowledge and practical travel advice to help you explore Kenya's destinations with confidence.",
  },
  {
    number: "03",
    title: "Memorable Experiences",
    description:
      "From wildlife safaris to beach holidays and group adventures, we focus on creating enjoyable experiences worth remembering.",
  },
];

function AboutValues() {
  return (
    <section
      id="our-values"
      className="border-t border-[#173F35]/10 bg-white px-6 py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#C6A15B]" />
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#173F35]">
              What Guides Us
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#173F35] sm:text-4xl">
            Our Guiding Principles
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-[#252A27]/70">
            Our approach is built around understanding travellers and making it
            easier for them to explore new places.
          </p>
        </div>

        {/* Values */}
        <div className="mt-12 grid gap-10 border-t border-[#173F35]/15 pt-10 md:grid-cols-3 md:gap-12">
          {values.map((value) => (
            <article key={value.number}>
              <span className="text-sm font-bold tracking-[2px] text-[#C6A15B]">
                {value.number}
              </span>

              <h3 className="mt-4 text-xl font-bold text-[#173F35]">
                {value.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#252A27]/70">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutValues;
