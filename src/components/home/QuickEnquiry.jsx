import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  CheckCircle2,
} from "lucide-react";

function QuickEnquiry() {
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("submitting");

    const enquiryData = {
      enquiryType: "Quick Travel Enquiry",
      destination,
      travelDate: travelDate || "Flexible",
      travellers,
    };

    try {
      const response = await fetch(import.meta.env.VITE_FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(enquiryData),
      });

      if (!response.ok) {
        throw new Error("Unable to submit enquiry.");
      }

      setStatus("success");
      setDestination("");
      setTravelDate("");
      setTravellers("2");
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section className="relative z-20 bg-[#F7F5EF] px-6 py-12 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl bg-white p-7 shadow-[0_15px_50px_rgba(16,44,37,0.08)] md:p-10">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#C6A15B]">
              Start planning
            </p>

            <h2 className="mt-3 text-2xl font-bold text-[#173F35] md:text-3xl">
              Where would you like to travel?
            </h2>

            <p className="mt-2 text-sm leading-7 text-gray-500">
              Have a destination in mind or looking for inspiration? Tell us a
              little about your trip, and let D&M Tours help you plan an
              experience worth remembering.
            </p>
          </div>

          {status === "success" ? (
            <div className="flex flex-col items-center justify-center rounded-xl bg-green-50 px-6 py-10 text-center">
              <CheckCircle2 size={40} className="text-green-600" />

              <h3 className="mt-4 text-lg font-bold text-[#173F35]">
                Enquiry Received!
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Thank you for your interest. Our team will get in touch with you
                shortly.
              </p>

              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-5 text-sm font-bold text-[#173F35] underline underline-offset-4"
              >
                Make another enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_auto]"
            >
              {/* Destination */}
              <div>
                <label className="mb-3 flex items-center gap-2 text-xs font-bold text-[#173F35]">
                  <MapPin size={16} className="text-[#C6A15B]" />
                  Destination / Experience
                </label>

                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Maasai Mara, Nairobi National Park"
                  className="w-full rounded-lg border border-gray-200 bg-[#F7F5EF]/50 px-4 py-4 text-sm outline-none transition focus:border-[#C6A15B]"
                />
              </div>

              {/* Travel Date */}
              <div>
                <label className="mb-3 flex items-center gap-2 text-xs font-bold text-[#173F35]">
                  <CalendarDays size={16} className="text-[#C6A15B]" />
                  Travel Date
                </label>

                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  min={new Date().toLocaleDateString("en-CA")}
                  className="w-full rounded-lg border border-gray-200 bg-[#F7F5EF]/50 px-4 py-4 text-sm text-gray-500 outline-none transition focus:border-[#C6A15B]"
                />
              </div>

              {/* Travellers */}
              <div>
                <label className="mb-3 flex items-center gap-2 text-xs font-bold text-[#173F35]">
                  <Users size={16} className="text-[#C6A15B]" />
                  Travellers
                </label>

                <select
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-[#F7F5EF]/50 px-4 py-4 text-sm outline-none transition focus:border-[#C6A15B]"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3-5">3–5 People</option>
                  <option value="6-10">6–10 People</option>
                  <option value="10+">More than 10</option>
                </select>
              </div>

              {/* Submit */}
              <div className="flex flex-col justify-end">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#173F35] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#C6A15B] hover:text-[#102C25] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending..." : "Send Enquiry"}

                  <ArrowRight size={17} />
                </button>
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="text-sm text-red-600 md:col-span-2 lg:col-span-4"
                >
                  We couldn't submit your enquiry. Please try again.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default QuickEnquiry;
