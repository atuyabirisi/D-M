import { CalendarDays, MessageCircle, MapPin } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Tell Us Your Plans",
    description:
      "Share where you'd like to go, when you want to travel and who you'll be travelling with.",
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Discuss Your Trip",
    description:
      "We'll discuss your travel plans, preferred experiences and the arrangements you're looking for.",
  },
  {
    number: "03",
    icon: MapPin,
    title: "Get Ready to Explore",
    description:
      "Work with our team to plan the details of your trip before setting off on your adventure.",
  },
];

function DestinationPlanning({ destination }) {
  return (
    <section className="bg-[#F7F5EF] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Travel With D&M
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#102C25] md:text-4xl">
            Let's Plan Your Trip Together
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Planning a trip to {destination.name} doesn't have to be
            complicated. Here's how to get started with us.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article key={step.number} className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#102C25] text-[#C6A15B]">
                    <Icon size={21} />
                  </div>

                  <span className="text-4xl font-light text-[#C6A15B]/50">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-[#102C25]">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default DestinationPlanning;
