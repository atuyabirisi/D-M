import { useState } from "react";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  planningType: "",
  destination: "",
  travellers: "",
  travelDate: "",
  message: "",
};

function TravelPlanningForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState("idle");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch(import.meta.env.VITE_FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Unable to submit your enquiry.");
      }

      setStatus("success");
      setFormData(initialFormData);
    } catch {
      setStatus("error");
    }
  };

  const inputStyles =
    "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#173F35] outline-none transition placeholder:text-gray-400 focus:border-[#C6A15B] focus:ring-2 focus:ring-[#C6A15B]/10";

  const labelStyles = "text-sm font-semibold text-[#173F35]";

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-green-100 bg-green-50 px-6 py-16 text-center">
        <CheckCircle2 size={48} className="mx-auto text-green-600" />

        <h3 className="mt-5 text-2xl font-bold text-[#173F35]">Thank You!</h3>

        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-600">
          We've received your planning enquiry. The team at D&M Tours and
          Adventures will be in touch to discuss your ideas and help you
          organise your next experience.
        </p>

        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-7 text-sm font-bold text-[#173F35] underline underline-offset-4"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form id="travel-enquiry" onSubmit={handleSubmit} className="space-y-9">
      {/* Personal Details */}
      <div>
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#C6A15B]">
            Step 01
          </p>

          <h3 className="mt-2 text-xl font-bold text-[#173F35]">
            Your Details
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Tell us how we can get in touch with you.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className={labelStyles}>
              Full Name *
            </label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              className={inputStyles}
              autoComplete="name"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className={labelStyles}>
              Email Address *
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={inputStyles}
              autoComplete="email"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="phone" className={labelStyles}>
              Phone Number *
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+254 7XX XXX XXX"
              className={inputStyles}
              autoComplete="tel"
              required
            />
          </div>
        </div>
      </div>

      {/* Planning Details */}
      <div className="border-t border-gray-100 pt-9">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#C6A15B]">
            Step 02
          </p>

          <h3 className="mt-2 text-xl font-bold text-[#173F35]">
            What Are You Planning?
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Share a few details about the experience you're looking for.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="planningType" className={labelStyles}>
              Type of Experience *
            </label>

            <select
              id="planningType"
              name="planningType"
              value={formData.planningType}
              onChange={handleChange}
              className={inputStyles}
              required
            >
              <option value="">Select an option</option>
              <option value="Safari">Safari</option>
              <option value="Holiday">Holiday</option>
              <option value="Weekend Getaway">Weekend Getaway</option>
              <option value="Group Trip">Group Trip</option>
              <option value="Family Trip">Family Trip</option>
              <option value="Adventure">Adventure</option>
              <option value="Corporate Travel">Corporate Travel</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="destination" className={labelStyles}>
              Preferred Destination
            </label>

            <input
              id="destination"
              name="destination"
              type="text"
              value={formData.destination}
              onChange={handleChange}
              placeholder="Where would you like to go?"
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="travellers" className={labelStyles}>
              Number of Travellers
            </label>

            <input
              id="travellers"
              name="travellers"
              type="number"
              min="1"
              value={formData.travellers}
              onChange={handleChange}
              placeholder="e.g. 4"
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="travelDate" className={labelStyles}>
              Preferred Date
            </label>

            <input
              id="travelDate"
              name="travelDate"
              type="date"
              min={new Date().toLocaleDateString("en-CA")}
              value={formData.travelDate}
              onChange={handleChange}
              className={inputStyles}
            />
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="border-t border-gray-100 pt-9">
        {/* <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#C6A15B]">
            Step 03
          </p>

          <h3 className="mt-2 text-xl font-bold text-[#173F35]">
            Tell Us More
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Let us know what you have in mind.
          </p>
        </div> */}

        <div>
          <label htmlFor="message" className={labelStyles}>
            Additional Details (Optional)
          </label>

          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            placeholder="Share your ideas, budget, preferences, activities or any special requests..."
            className={`${inputStyles} resize-none`}
          />
        </div>
      </div>

      {/* Error Message */}
      {status === "error" && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          We couldn't submit your enquiry. Please try again. If the problem
          persists, contact us through WhatsApp.
        </div>
      )}

      {/* Submit */}
      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#173F35] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#C6A15B] hover:text-[#102C25] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? "Sending..." : "Send Planning Enquiry"}

          {status === "submitting" ? (
            <Send size={17} />
          ) : (
            <ArrowRight size={18} />
          )}
        </button>
      </div>
    </form>
  );
}

export default TravelPlanningForm;
