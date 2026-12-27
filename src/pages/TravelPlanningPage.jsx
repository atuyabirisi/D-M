import TravelPlanningHero from "../components/travel-planning/TravelPlanningHero";
import TravelPlanningForm from "../components/travel-planning/TravelPlanningForm";
import TravelPlanningContact from "../components/travel-planning/TravelPlanningContact";

function TravelPlanningPage() {
  return (
    <>
      <TravelPlanningHero />

      {/* Travel Planning Form */}
      <section
        id="travel-enquiry"
        className="bg-[#F7F5EF] px-6 py-20 lg:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-10 lg:p-12">
            <div className="mb-9">
              <p className="text-xs font-bold uppercase tracking-[3px] text-[#C6A15B]">
                Start Planning
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#173F35] md:text-4xl">
                Tell Us About Your Plans.
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Share a few details about the trip or experience you're
                considering. We'll get in touch to discuss the next steps.
              </p>
            </div>

            <TravelPlanningForm />
          </div>
        </div>
      </section>

      <TravelPlanningContact />
    </>
  );
}

export default TravelPlanningPage;
