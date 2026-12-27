import { ArrowUpRight } from "lucide-react";

const contactDetails = [
  {
    title: "Call Us",
    description: "Speak to our team directly.",
    value: "+254 708 511 132",
    href: "tel:+254708511132",
    action: "Call now",
  },
  {
    title: "Email Us",
    description: "Send us an email for enquiries.",
    value: "info@dmtourskenya.co.ke",
    href: "mailto:info@dmtourskenya.co.ke",
    action: "Email us",
  },
  {
    title: "Instagram",
    description: "Follow our travel updates and activities.",
    value: "@dmtourskenya_",
    href: "https://www.instagram.com/dmtourskenya_/",
    action: "Visit Instagram",
  },
];

function ContactDetails() {
  return (
    <section className="border-t border-[#173F35]/10 bg-white px-6 py-16 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#C6A15B]">
            Reach Us
          </span>

          <h2 className="mt-3 text-2xl font-bold text-[#173F35] sm:text-3xl">
            Our contact details
          </h2>
        </div>

        <div className="grid gap-8 border-t border-[#173F35]/15 pt-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {contactDetails.map((contact) => (
            <article key={contact.title}>
              <h3 className="text-lg font-bold text-[#173F35]">
                {contact.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#252A27]/60">
                {contact.description}
              </p>

              {contact.href ? (
                <a
                  href={contact.href}
                  target={
                    contact.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    contact.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#173F35] transition hover:text-[#C6A15B]"
                >
                  {contact.value}
                  <ArrowUpRight size={16} />
                </a>
              ) : (
                <p className="mt-5 text-sm font-semibold text-[#173F35]/40">
                  {contact.value}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ContactDetails;
