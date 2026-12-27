import nairobiImage from "../assets/nairobi-national-park.jpg";
import maasaiMaraImage from "../assets/maasai-mara.jpg";
import naivashaImage from "../assets/nakuru.jpg";

const destinations = [
  // 01. NAIROBI NATIONAL PARK
  {
    number: "01",
    name: "Nairobi National Park",
    location: "Nairobi, Kenya",
    region: "Nairobi",
    category: "Wildlife & Safari",
    slug: "nairobi-national-park",
    hasDetails: true,
    duration: "1 Day",

    image: nairobiImage,

    description:
      "Enjoy an unforgettable wildlife safari just minutes from Nairobi's city centre.",

    highlights: [
      "See lions, giraffes, zebras and other wildlife.",
      "Enjoy game drives across the open grasslands.",
      "Capture views of wildlife against Nairobi's skyline.",
      "Visit scenic picnic and viewing spots.",
    ],

    attractions: [
      {
        name: "Ivory Burning Site",
        description:
          "Visit the historic site that marks Kenya's stand against the illegal ivory trade.",
      },
      {
        name: "Hippo Pools",
        description:
          "Explore a scenic area along the Mbagathi River and enjoy the surrounding natural environment.",
      },
      {
        name: "Kingfisher Picnic Site",
        description: "Take a break and enjoy the park's natural surroundings.",
      },
    ],

    itinerary: [
      {
        day: "Morning",
        title: "Arrival and Morning Game Drive",
        description:
          "Enter Nairobi National Park and explore its open grasslands in search of lions, giraffes, zebras, rhinos and other wildlife.",
      },
      {
        day: "Midday",
        title: "Explore the Park",
        description:
          "Continue your safari through different areas of the park, with opportunities to stop at designated picnic and viewing areas.",
      },
      {
        day: "Afternoon",
        title: "Final Game Drive and Departure",
        description:
          "Enjoy more wildlife viewing before exiting the park and returning to Nairobi.",
      },
    ],

    inclusions: [
      "Transport in a safari vehicle",
      "Professional driver-guide",
      "Game drive",
    ],

    exclusions: ["Park entry fees", "Meals and drinks", "Personal expenses"],

    gallery: [
      {
        image: nairobiImage,
        alt: "Wildlife in Nairobi National Park",
      },
      {
        image:
          "https://images.unsplash.com/photo-1635595358293-03620e36be48?auto=format&fit=crop&w=1400&q=85",
        alt: "Zebras grazing against Nairobi's city skyline",
      },
      {
        image:
          "https://images.unsplash.com/photo-1690831195945-31fd13dda712?auto=format&fit=crop&w=1400&q=85",
        alt: "Giraffe standing against the Nairobi skyline",
      },
      {
        image:
          "https://images.unsplash.com/photo-1736680839097-d1a2fefe7de5?auto=format&fit=crop&w=1400&q=85",
        alt: "Giraffes in the open grasslands of Nairobi National Park",
      },
    ],
  },

  // 02. MAASAI MARA
  {
    number: "02",
    name: "Maasai Mara",
    location: "Narok County, Kenya",
    region: "Southwestern Kenya",
    category: "Wildlife & Safari",
    slug: "maasai-mara",
    hasDetails: true,
    duration: "3 Days / 2 Nights",

    image:
      "https://images.unsplash.com/photo-1704495669300-216e12543f9f?auto=format&fit=crop&w=1400&q=85",

    description:
      "Experience unforgettable wildlife encounters, vast savannahs and breathtaking hot-air balloon safaris.",

    highlights: [
      "See lions, elephants, cheetahs and other wildlife.",
      "Experience the Great Wildebeest Migration season.",
      "Enjoy guided game drives across the reserve.",
      "Take in breathtaking views of the Mara plains.",
      "Experience an optional hot-air balloon safari.",
    ],

    attractions: [
      {
        name: "Mara River",
        description:
          "Explore the famous river associated with the Great Wildebeest Migration and its seasonal crossings.",
      },
      {
        name: "Mara Triangle",
        description:
          "Discover an area known for its rich wildlife and beautiful open grasslands.",
      },
      {
        name: "Talek River",
        description:
          "Enjoy wildlife viewing around the riverbanks and surrounding savannah.",
      },
      {
        name: "Maasai Cultural Experiences",
        description:
          "Learn about Maasai traditions, culture and way of life through community visits.",
      },
    ],

    itinerary: [
      {
        day: "Day 1",
        title: "Journey to Maasai Mara",
        description:
          "Depart Nairobi and travel through the Great Rift Valley towards Maasai Mara. Arrive at your accommodation, settle in and enjoy the surrounding landscape.",
      },
      {
        day: "Day 2",
        title: "Full-Day Wildlife Safari",
        description:
          "Spend the day exploring the reserve on game drives. Look out for elephants, lions, cheetahs, giraffes and other wildlife. A picnic lunch can be arranged during the day's exploration.",
      },
      {
        day: "Day 3",
        title: "Morning Game Drive and Return",
        description:
          "Enjoy an early morning game drive before breakfast. Afterward, begin your journey back to Nairobi.",
      },
    ],

    inclusions: [
      "Transport in a safari vehicle",
      "Professional driver-guide",
      "Accommodation",
      "Meals as specified in the package",
      "Scheduled game drives",
    ],

    exclusions: [
      "Park entry and conservation fees unless specified",
      "Hot-air balloon safari",
      "Personal expenses",
      "Tips and gratuities",
    ],

    gallery: [
      {
        image:
          "https://www.yettosee.com/uploads/sutirta-budiman-kjOBqwMUnWw-unsplash.jpg",
        alt: "Hot-air balloon floating above zebras in the Maasai Mara",
      },
      {
        image:
          "https://images.unsplash.com/photo-1704495669300-216e12543f9f?auto=format&fit=crop&w=1400&q=85",
        alt: "the Maasai Mara people and tourists in the Maasai Mara",
      },
      {
        image:
          "https://images.unsplash.com/photo-1504236092291-38e52534cf1f?auto=format&fit=crop&w=1400&q=85",
        alt: "Lioness in the Maasai Mara grasslands",
      },
      {
        image:
          "https://images.unsplash.com/photo-1520323246351-4a1c96fc0a60?auto=format&fit=crop&w=1400&q=85",
        alt: "Herd of zebras on the Maasai Mara plains",
      },
    ],
  },

  // 03. LAKE NAIVASHA
  {
    number: "03",
    name: "Lake Naivasha",
    location: "Nakuru County, Kenya",
    region: "Great Rift Valley",
    category: "Nature & Adventure",
    slug: "lake-naivasha",
    hasDetails: true,
    duration: "1–2 Days",

    image: naivashaImage,

    description:
      "Enjoy peaceful lake views, spot hippos and discover the birdlife of the Great Rift Valley.",

    highlights: [
      "Enjoy a scenic boat ride on Lake Naivasha.",
      "Spot hippos in their natural habitat.",
      "Discover the lake's rich birdlife.",
      "Explore nearby nature and wildlife attractions.",
    ],

    attractions: [
      {
        name: "Crescent Island",
        description:
          "Enjoy guided walking safaris among giraffes, zebras and other wildlife.",
      },
      {
        name: "Lake Naivasha",
        description:
          "Take a boat ride and look out for hippos and the lake's abundant birdlife.",
      },
      {
        name: "Hell's Gate National Park",
        description:
          "Explore dramatic cliffs, gorges and scenic cycling trails nearby.",
      },
    ],

    itinerary: [
      {
        day: "Day 1",
        title: "Arrival and Lake Experience",
        description:
          "Travel to Naivasha and enjoy the beautiful surroundings of the Great Rift Valley. Take an optional boat ride on Lake Naivasha to see hippos and birdlife.",
      },
      {
        day: "Day 2",
        title: "Nature Exploration and Departure",
        description:
          "Visit Crescent Island for a guided walking experience or explore a nearby attraction before returning to Nairobi.",
      },
    ],

    inclusions: [
      "Transport from the agreed pick-up point",
      "Professional driver-guide",
      "Scheduled activities as agreed",
    ],

    exclusions: [
      "Accommodation unless specified",
      "Boat ride fees",
      "Park and attraction entry fees",
      "Meals and personal expenses",
    ],

    gallery: [
      {
        image:
          "https://images.unsplash.com/photo-1521762695480-fc8d4b6c3e63?auto=format&fit=crop&w=1400&q=85",
        alt: "Hippopotamus in Lake Naivasha",
      },
      {
        image:
          "https://images.unsplash.com/photo-1783263140179-7dda93a746f9?auto=format&fit=crop&w=1400&q=85",
        alt: "African fish eagle flying above Lake Naivasha",
      },
      {
        image:
          "https://images.unsplash.com/photo-1791717371781-ae440ac53d82?auto=format&fit=crop&w=1400&q=85",
        alt: "Pelican beside Lake Naivasha",
      },
      {
        image:
          "https://images.unsplash.com/photo-1733151071605-9951e4105674?auto=format&fit=crop&w=1400&q=85",
        alt: "Pelicans swimming in Lake Naivasha",
      },
    ],
  },

  // 04. AMBOSELI NATIONAL PARK
  {
    number: "04",
    name: "Amboseli National Park",
    location: "Kajiado County, Kenya",
    region: "Southern Kenya",
    category: "Wildlife & Safari",
    slug: "amboseli",
    hasDetails: false,
    duration: "2–3 Days",

    image:
      "https://images.unsplash.com/photo-1791714703346-c06e7e5adb82?auto=format&fit=crop&w=1400&q=85",

    description:
      "See large elephant herds roaming beneath the breathtaking backdrop of Mount Kilimanjaro.",

    highlights: [
      "See large herds of elephants in the wild.",
      "Enjoy views of Mount Kilimanjaro.",
      "Spot lions, giraffes, zebras and other wildlife.",
      "Explore Amboseli's open plains and wetlands.",
    ],

    attractions: [
      {
        name: "Observation Hill",
        description:
          "Enjoy panoramic views of Amboseli's plains, wetlands and Mount Kilimanjaro.",
      },
      {
        name: "Enkongo Narok Swamp",
        description:
          "Observe elephants and other wildlife around one of the park's important wetlands.",
      },
      {
        name: "Amboseli Plains",
        description:
          "Explore the open landscapes and wildlife-viewing areas that make Amboseli famous.",
      },
    ],

    itinerary: [
      {
        day: "Day 1",
        title: "Journey to Amboseli",
        description:
          "Depart for Amboseli and enjoy the changing landscapes along the way. Arrive at your accommodation and settle in before an afternoon game drive, depending on arrival time.",
      },
      {
        day: "Day 2",
        title: "Wildlife and Kilimanjaro Views",
        description:
          "Enjoy morning and afternoon game drives. Look out for Amboseli's famous elephant herds, other wildlife and clear views of Mount Kilimanjaro.",
      },
      {
        day: "Day 3",
        title: "Morning Safari and Return",
        description:
          "Enjoy a final morning game drive before breakfast and the return journey.",
      },
    ],

    inclusions: [
      "Transport in a safari vehicle",
      "Professional driver-guide",
      "Accommodation",
      "Scheduled game drives",
    ],

    exclusions: [
      "Park entry and conservation fees unless specified",
      "Meals not included in the package",
      "Personal expenses",
      "Tips and gratuities",
    ],

    gallery: [
      {
        image:
          "https://images.unsplash.com/photo-1738508798495-32d5de3f2eda?auto=format&fit=crop&w=1400&q=85",
        alt: "Elephants walking in Amboseli National Park",
      },
      {
        image:
          "https://images.unsplash.com/photo-1791714703346-c06e7e5adb82?auto=format&fit=crop&w=1400&q=85",
        alt: "Elephants walking beneath Mount Kilimanjaro",
      },
      {
        image:
          "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1400&q=85",
        alt: "Mount Kilimanjaro rising above Amboseli",
      },
      {
        image:
          "https://images.unsplash.com/photo-1791714703346-c06e7e5adb82?auto=format&fit=crop&w=1400&q=85",
        alt: "Wild elephants in the Amboseli landscape",
      },
      {
        image:
          "https://images.unsplash.com/photo-1738508798495-32d5de3f2eda?auto=format&fit=crop&w=1400&q=85",
        alt: "Elephant herd crossing the Amboseli plains",
      },
    ],
  },

  // 05. HELL'S GATE NATIONAL PARK
  {
    number: "05",
    name: "Hell's Gate National Park",
    location: "Naivasha, Kenya",
    region: "Great Rift Valley",
    category: "Adventure & Outdoors",
    slug: "hells-gate",
    hasDetails: true,
    duration: "1 Day",

    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Hell%27s_Gate_National_Park_%28Kenya%29_01.jpg/1280px-Hell%27s_Gate_National_Park_%28Kenya%29_01.jpg",

    description:
      "Explore dramatic rock formations, narrow gorges and scenic trails in the Rift Valley.",

    highlights: [
      "Explore dramatic rock formations and gorges.",
      "Enjoy cycling along scenic park trails.",
      "Discover the park's unique landscapes.",
      "Spot wildlife such as zebras, giraffes and gazelles.",
      "Visit the famous Fischer's Tower.",
    ],

    attractions: [
      {
        name: "Fischer's Tower",
        description:
          "See the park's famous volcanic rock formation rising above the surrounding landscape.",
      },
      {
        name: "Hell's Gate Gorge",
        description:
          "Explore dramatic rock walls and narrow passages on a guided gorge walk.",
      },
      {
        name: "Central Tower",
        description:
          "Discover another striking volcanic formation within the park.",
      },
    ],

    itinerary: [
      {
        day: "Morning",
        title: "Arrival and Park Exploration",
        description:
          "Travel to Hell's Gate National Park and begin exploring its dramatic landscapes. Depending on your preference, enjoy a guided walk or cycling experience.",
      },
      {
        day: "Midday",
        title: "Gorge and Rock Formations",
        description:
          "Discover the park's distinctive rock formations and gorge areas with an experienced guide, subject to access and safety conditions.",
      },
      {
        day: "Afternoon",
        title: "Final Exploration and Departure",
        description:
          "Enjoy more of the park's scenery before leaving for Naivasha or returning to Nairobi.",
      },
    ],

    inclusions: [
      "Transport from the agreed pick-up point",
      "Professional driver-guide",
      "Scheduled park activities as agreed",
    ],

    exclusions: [
      "Park entry fees",
      "Bicycle hire",
      "Gorge guide fees where applicable",
      "Meals and personal expenses",
    ],

    gallery: [
      {
        image:
          "https://commons.wikimedia.org/wiki/Special:FilePath/Hell%27s_Gate_Gorge_01.jpg?width=1400",
        alt: "Central Tower viewed from Hell's Gate Gorge",
      },
      {
        image:
          "https://commons.wikimedia.org/wiki/Special:FilePath/Unwinding.jpg?width=1400",
        alt: "Visitors cycling through Hell's Gate National Park",
      },
      {
        image:
          "https://commons.wikimedia.org/wiki/Special:FilePath/Hell%27s_Gate_Gorge_02.jpg?width=1400",
        alt: "The dramatic rock walls of Hell's Gate Gorge",
      },
      {
        image:
          "https://commons.wikimedia.org/wiki/Special:FilePath/Hellsgategorge.JPG?width=1400",
        alt: "Ol Njorowa Gorge in Hell's Gate National Park",
      },

      {
        image:
          "https://commons.wikimedia.org/wiki/Special:FilePath/Hell%27s_Gate_National_Park_%28Kenya%29_01.jpg?width=1400",
        alt: "Landscape of Hell's Gate National Park",
      },
    ],
  },

  // 06. DIANI BEACH
  {
    number: "06",
    name: "Diani Beach",
    location: "Kwale County, Kenya",
    region: "Kenyan Coast",
    category: "Beach Holiday",
    slug: "diani-beach",
    hasDetails: false,
    duration: "3–5 Days",

    image:
      "https://images.unsplash.com/photo-1651860282131-e3257674ccd1?auto=format&fit=crop&w=1400&q=85",

    description:
      "Escape to white-sand beaches, turquoise waters and the relaxed atmosphere of Kenya's coast.",

    highlights: [
      "Relax on Diani's white sandy beaches.",
      "Enjoy swimming in the Indian Ocean.",
      "Try water activities and ocean excursions.",
      "Explore the local coastal culture and dining.",
    ],

    attractions: [
      {
        name: "Diani Beach",
        description:
          "Relax along the beautiful white-sand coastline and enjoy the Indian Ocean.",
      },
      {
        name: "Kongo River",
        description:
          "Enjoy the scenic meeting point of the river and ocean, particularly beautiful at sunset.",
      },
      {
        name: "Kisite-Mpunguti Marine Park",
        description:
          "Discover coral reefs and marine life through boat excursions and snorkelling trips.",
      },
    ],

    itinerary: [
      {
        day: "Day 1",
        title: "Arrival at the Coast",
        description:
          "Travel to Diani and check in at your accommodation. Spend the rest of the day relaxing by the beach.",
      },
      {
        day: "Day 2",
        title: "Beach and Ocean Experiences",
        description:
          "Enjoy a relaxed day by the Indian Ocean. Optional activities may include snorkelling, diving or other water sports.",
      },
      {
        day: "Day 3",
        title: "Explore the Coast",
        description:
          "Discover nearby coastal attractions or enjoy another relaxing day at the beach before departure or an extended stay.",
      },
    ],

    inclusions: [
      "Accommodation as agreed",
      "Transport where included in the package",
      "Activities specified in the package",
    ],

    exclusions: [
      "Flights or train tickets unless specified",
      "Optional water activities",
      "Meals not included in the package",
      "Personal expenses",
    ],

    gallery: [
      {
        image:
          "https://images.unsplash.com/photo-1651860282131-e3257674ccd1?auto=format&fit=crop&w=1400&q=85",
        alt: "Turquoise ocean and white sands at Diani Beach",
      },
      {
        image:
          "https://images.unsplash.com/photo-1642741743536-7f4daeadc8b0?auto=format&fit=crop&w=1400&q=85",
        alt: "Visitors enjoying Diani Beach",
      },
      {
        image:
          "https://images.unsplash.com/photo-1667935837291-1dc178866251?auto=format&fit=crop&w=1400&q=85",
        alt: "Clear blue water along the Kenyan coast",
      },
      {
        image:
          "https://images.unsplash.com/photo-1691161510065-298039a5b51b?auto=format&fit=crop&w=1400&q=85",
        alt: "Palm trees and beach scenery at Diani",
      },
      {
        image:
          "https://images.unsplash.com/photo-1633161112703-70b4751e9a97?auto=format&fit=crop&w=1400&q=85",
        alt: "Sailing on the Indian Ocean near Diani Beach",
      },
    ],
  },
];

export default destinations;
