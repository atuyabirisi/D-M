import { MapPin, ExternalLink } from "lucide-react";

const officeAddress = "";
const mapUrl = "";

function ContactLocation() {
  return (
    <section className="bg-[#F7F5EF] px-6 pb-16 lg:px-10 lg:pb-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <MapPin size={19} className="text-[#C6A15B]" />
              <span className="text-xs font-bold uppercase tracking-[2px] text-[#173F35]">
                Our Office
              </span>
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#173F35] sm:text-3xl">
              Visit D&M Tours and Adventures
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#252A27]/65">
              {officeAddress ||
                "Our office is based in Nairobi, Kenya. Please contact us for the physical address and directions before visiting."}
            </p>

            {officeAddress && (
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#173F35] transition hover:text-[#C6A15B]"
              >
                Get directions
                <ExternalLink size={15} />
              </a>
            )}
          </div>

          <div className="flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl border border-[#173F35]/10 bg-white sm:min-h-[320px]">
            {mapUrl ? (
              <iframe
                src={mapUrl}
                title="D&M Tours and Adventures office location"
                width="100%"
                height="100%"
                className="min-h-[260px] sm:min-h-[320px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="px-6 text-center">
                <MapPin size={30} className="mx-auto text-[#C6A15B]" />
                <p className="mt-3 text-sm font-semibold text-[#173F35]">
                  Office location map
                </p>
                <p className="mt-1 text-xs text-[#252A27]/50">
                  Map will appear once the office address is confirmed.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactLocation;
