import { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";

function DestinationInquiryForm({ destination }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    travelDate: "",
    travellers: "2",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const whatsappMessage = `
Hello D&M Tours and Adventures!

I would like to enquire about a trip to ${destination.name}.

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || "Not provided"}
Preferred Travel Date: ${formData.travelDate || "Flexible"}
Number of Travellers: ${formData.travellers}

Additional Details:
${formData.message || "No additional details provided."}
    `;

    const whatsappUrl = `https://wa.me/254708511132?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const inputClasses =
    "mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]";

  return (
    <section id="enquire" className="bg-[#F7F5EF] py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Introduction */}
        <div className="lg:pt-6">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
            Plan Your Trip
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#102C25] md:text-4xl">
            Let's Plan Your {destination.name} Adventure
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Interested in visiting {destination.name}? Tell us a little about
            your travel plans and our team will get in touch to help you plan
            your trip.
          </p>

          <div className="mt-8 flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#102C25] text-[#C6A15B]">
              <MessageCircle size={20} />
            </div>

            <div>
              <h3 className="font-semibold text-[#102C25]">Prefer WhatsApp?</h3>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                You can also contact us directly if you would rather discuss
                your plans with our team.
              </p>

              <a
                href="https://wa.me/254708511132"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#102C25] hover:text-[#C6A15B]"
              >
                Chat with us <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-6 shadow-sm md:p-9"
        >
          <h3 className="text-xl font-semibold text-[#102C25]">
            Tell Us About Your Trip
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Share your details below. We'll help you with the rest.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="text-sm font-medium text-gray-700"
              >
                Full Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                className={inputClasses}
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="text-sm font-medium text-gray-700"
              >
                Phone / WhatsApp Number *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+254 7XX XXX XXX"
                value={formData.phone}
                onChange={handleChange}
                className={inputClasses}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>

            {/* Travel Date */}
            <div>
              <label
                htmlFor="travelDate"
                className="text-sm font-medium text-gray-700"
              >
                Preferred Travel Date
              </label>
              <input
                id="travelDate"
                name="travelDate"
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={formData.travelDate}
                onChange={handleChange}
                className={inputClasses}
              />
              <p className="mt-1 text-xs text-gray-400">
                Leave blank if your dates are flexible.
              </p>
            </div>

            {/* Travellers */}
            <div className="sm:col-span-2">
              <label
                htmlFor="travellers"
                className="text-sm font-medium text-gray-700"
              >
                Number of Travellers *
              </label>
              <select
                id="travellers"
                name="travellers"
                value={formData.travellers}
                onChange={handleChange}
                className={inputClasses}
                required
              >
                <option value="1">1 Traveller</option>
                <option value="2">2 Travellers</option>
                <option value="3">3 Travellers</option>
                <option value="4">4 Travellers</option>
                <option value="5">5 Travellers</option>
                <option value="6">6 Travellers</option>
                <option value="7">7 Travellers</option>
                <option value="8">8 Travellers</option>
                <option value="9">9 Travellers</option>
                <option value="10+">10+ Travellers</option>
              </select>
            </div>

            {/* Additional Details */}
            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="text-sm font-medium text-gray-700"
              >
                Anything Else We Should Know?
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Tell us about your plans, special requests or the experience you're looking for..."
                value={formData.message}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#102C25] px-6 py-4 font-semibold text-white transition hover:bg-[#173F35]"
          >
            Send Trip Enquiry
            <ArrowRight size={18} />
          </button>

          <p className="mt-4 text-center text-xs leading-5 text-gray-400">
            No payment required. Simply tell us what you're planning, and we'll
            help you get started.
          </p>
        </form>
      </div>
    </section>
  );
}

export default DestinationInquiryForm;
