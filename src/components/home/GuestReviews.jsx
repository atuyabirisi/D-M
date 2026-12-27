import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const reviews = [
  {
    name: "Sarah M.",
    location: "Nairobi",
    experience: "Wildlife Safari",
    review:
      "An amazing experience from beginning to end. The scenery, wildlife and time spent exploring made it a trip to remember.",
  },
  {
    name: "David K.",
    location: "Kisumu",
    experience: "Group Adventure",
    review:
      "Travelling with friends made the experience even more special. A wonderful opportunity to explore and create memories together.",
  },
  {
    name: "Grace W.",
    location: "Nakuru",
    experience: "Beach Holiday",
    review:
      "A refreshing break from the everyday routine. Beautiful destinations and memorable moments worth experiencing again.",
  },
  {
    name: "James O.",
    location: "Nairobi",
    experience: "Day Trip",
    review:
      "A wonderful opportunity to step away from the busy city and enjoy the beauty of Kenya's landscapes.",
  },
  {
    name: "Mary W.",
    location: "Mombasa",
    experience: "Family Holiday",
    review:
      "The perfect inspiration for a family getaway. Beautiful places, shared experiences and memories to cherish.",
  },
];

function GuestReviews() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-9 text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6A15B]">
            Guest Experiences
          </span>

          <h2 className="mt-3 font-comfortaa text-2xl font-bold text-[#173F35] md:text-3xl">
            Memories Worth Sharing.
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            A glimpse of the memorable experiences waiting to be discovered.
          </p>
        </div>

        {/* Slider */}
        <div className="relative px-1 md:px-12">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            loop={reviews.length > 3}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              el: ".reviews-pagination",
            }}
            navigation={{
              prevEl: ".reviews-prev",
              nextEl: ".reviews-next",
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="reviews-swiper !pb-12"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.name} className="h-auto">
                <article className="flex h-full min-h-[230px] flex-col rounded-xl border border-gray-100 bg-[#F7F5EF] p-6 transition duration-300 hover:shadow-md">
                  <div className="mb-4 flex items-center justify-between">
                    <Quote
                      size={22}
                      className="text-[#C6A15B]"
                      strokeWidth={1.5}
                    />
                  </div>

                  <p className="flex-grow text-sm leading-6 text-gray-600">
                    “{review.review}”
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#173F35]">
                        {review.name}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {review.location} · {review.experience}
                      </p>
                    </div>

                    <div className="flex shrink-0 gap-0.5 text-[#C6A15B]">
                      {[...Array(5)].map((_, index) => (
                        <Star
                          key={index}
                          size={12}
                          fill="currentColor"
                          strokeWidth={1}
                        />
                      ))}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation */}
          <button
            type="button"
            className="reviews-prev absolute left-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-[#173F35] transition hover:bg-[#173F35] hover:text-white md:flex"
            aria-label="Previous reviews"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            className="reviews-next absolute right-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-[#173F35] transition hover:bg-[#173F35] hover:text-white md:flex"
            aria-label="Next reviews"
          >
            <ChevronRight size={20} />
          </button>

          {/* Pagination */}
          <div className="reviews-pagination mt-2 flex justify-center gap-2" />
        </div>
      </div>

      {/* Pagination styling */}
      <style>{`
        .reviews-pagination .swiper-pagination-bullet {
          width: 7px;
          height: 7px;
          background: #173F35;
          opacity: 0.25;
          transition: all 0.3s ease;
        }

        .reviews-pagination .swiper-pagination-bullet-active {
          width: 20px;
          border-radius: 10px;
          opacity: 1;
        }
      `}</style>
    </section>
  );
}

export default GuestReviews;
