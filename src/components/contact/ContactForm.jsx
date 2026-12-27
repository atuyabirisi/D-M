import { useState } from "react";
import { Send } from "lucide-react";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

function ContactForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState("idle");

  const inputClasses =
    "mt-2 w-full rounded-xl border border-[#173F35]/10 bg-[#F7F5EF] px-4 py-3.5 text-sm text-[#252A27] outline-none transition placeholder:text-[#252A27]/35 focus:border-[#C6A15B] focus:ring-2 focus:ring-[#C6A15B]/20";

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    if (!endpoint) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          _subject: `Website Contact: ${formData.subject}`,
        }),
      });

      if (!response.ok) {
        throw new Error("Message submission failed");
      }

      setFormData(initialFormData);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg shadow-[#173F35]/5 sm:p-9">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[3px] text-[#C6A15B]">
          Contact Form
        </span>

        <h2 className="mt-3 text-2xl font-bold text-[#173F35] sm:text-3xl">
          Send us a message.
        </h2>

        <p className="mt-3 text-sm leading-7 text-[#252A27]/60">
          Have a question, need assistance or want to share feedback? Fill in
          the form below and we'll get back to you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="text-sm font-bold text-[#173F35]">
            Full Name *
          </label>

          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            autoComplete="name"
            className={inputClasses}
            required
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="text-sm font-bold text-[#173F35]">
              Email Address *
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              className={inputClasses}
              required
            />
          </div>

          <div>
            <label htmlFor="phone" className="text-sm font-bold text-[#173F35]">
              Phone Number
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+254..."
              autoComplete="tel"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="text-sm font-bold text-[#173F35]">
            Subject *
          </label>

          <select
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={inputClasses}
            required
          >
            <option value="">Select a subject</option>
            <option value="General Enquiry">General enquiry</option>
            <option value="Booking Enquiry">Booking enquiry</option>
            <option value="Existing Reservation">Existing reservation</option>
            <option value="Payment Enquiry">Payment enquiry</option>
            <option value="Partnership">Partnership opportunity</option>
            <option value="Feedback">Feedback</option>
            <option value="Complaint">Complaint</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="text-sm font-bold text-[#173F35]">
            Your Message *
          </label>

          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            rows={5}
            className={`${inputClasses} resize-none`}
            required
          />
        </div>

        {status === "success" && (
          <p className="rounded-xl bg-green-50 p-4 text-sm text-green-700">
            Your message has been sent successfully. Thank you for contacting
            D&M Tours and Adventures.
          </p>
        )}

        {status === "error" && (
          <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
            We couldn't send your message. Please try again or contact us
            directly by phone.
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex w-full items-center justify-center gap-3 rounded-full bg-[#173F35] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#102C25] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
          <Send size={17} />
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
