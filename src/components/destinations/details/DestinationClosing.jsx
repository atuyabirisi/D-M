import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const DestinationClosing = () => {
  return (
    <section className="border-t border-gray-100 bg-white py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left">
        <div>
          <h2 className="text-xl font-semibold text-[#102C25]">
            Still Exploring?
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-7 text-gray-600">
            Not quite ready to plan your trip? Take your time exploring our
            destinations. When you're ready, we'd love to help you make your
            next adventure happen.
          </p>
        </div>

        <Link
          to="/destinations"
          className="inline-flex shrink-0 items-center gap-2 font-semibold text-[#102C25] transition hover:text-[#C6A15B]"
        >
          Explore All Destinations
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
};

export default DestinationClosing;
