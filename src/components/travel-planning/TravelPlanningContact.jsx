import { MessageCircle, ArrowUpRight } from "lucide-react";

function TravelPlanningContact() {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  const message = encodeURIComponent(
    "Hello D&M Tours and Adventures! I would like to discuss my travel plans. Please help me organise my trip.",
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <section className="bg-[#F7F5EF] px-6 py-12 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-2xl bg-[#173F35] px-8 py-10 text-center text-white md:flex-row md:text-left lg:px-12">
        <div>
          <h3 className="text-xl font-bold md:text-2xl">
            Prefer speaking to someone directly?
          </h3>

          <p className="mt-2 text-sm leading-7 text-white/65">
            Have a conversation with our team about your safari, holiday,
            getaway or any other travel plans.
          </p>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#C6A15B] px-7 py-4 text-sm font-bold text-[#102C25] transition hover:bg-white"
        >
          <MessageCircle size={19} />
          Chat on WhatsApp
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}

export default TravelPlanningContact;
