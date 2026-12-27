import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

function DestinationGallery({ destination }) {
  const sliderRef = useRef(null);

  const scrollGallery = (direction) => {
    if (!sliderRef.current) return;

    const scrollAmount = sliderRef.current.clientWidth * 0.75;

    sliderRef.current.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  if (!destination.gallery?.length) return null;

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading and Controls */}
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C6A15B]">
              Photo Gallery
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#102C25] md:text-4xl">
              A Glimpse of {destination.name}
            </h2>

            <p className="mt-3 text-gray-600">
              Take a look at what awaits you.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="hidden shrink-0 gap-3 sm:flex">
            <button
              type="button"
              onClick={() => scrollGallery("prev")}
              aria-label="Previous photos"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-[#102C25] transition hover:border-[#102C25] hover:bg-[#102C25] hover:text-white"
            >
              <ArrowLeft size={19} />
            </button>

            <button
              type="button"
              onClick={() => scrollGallery("next")}
              aria-label="Next photos"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-[#102C25] transition hover:border-[#102C25] hover:bg-[#102C25] hover:text-white"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>

        {/* Image Slider */}
        <div
          ref={sliderRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {destination.gallery.map((item, index) => (
            <div
              key={index}
              className="h-64 w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl sm:h-72 sm:w-[48%] lg:h-80 lg:w-[32%]"
            >
              <img
                src={item.image}
                alt={item.alt || `${destination.name} - view ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>

        <p className="mt-2 text-sm text-gray-400 sm:hidden">
          Swipe to explore more photos
        </p>
      </div>
    </section>
  );
}

export default DestinationGallery;
