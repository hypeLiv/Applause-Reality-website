/** Sections of a project gallery, in display order. */
export const GALLERY_GROUPS = ["Exteriors", "Landscape", "Clubhouse", "Pool & podium", "Residences"] as const;
export type GalleryGroup = (typeof GALLERY_GROUPS)[number];

/** One gallery image; `caption` names the space, `alt` describes the picture. */
export type GalleryImage = { src: string; alt: string; caption: string; group: GalleryGroup; width: number; height: number };

/** Current launches shown on /projects (order = display order). */
export type Project = {
  key: string;
  name: string;
  location: string;
  /** Area used to group the project on /projects when `location` doesn't name it, e.g. "Greater Noida". */
  region?: string;
  /** Release date, "YYYY-MM-DD" (Sanity's Launch date). */
  launchDate?: string;
  featured?: boolean;
  /** Not yet registered or bank-approved: swaps those claims for pre-launch wording. */
  preLaunch?: boolean;
  /** UP-RERA registration number, once granted. */
  rera?: string;
  /** UP-RERA registration date, "YYYY-MM-DD". */
  reraDate?: string;
  logo: { src: string; alt: string; w: number; h: number };
  photo: string;
  photoAlt: string;
  /** One-page highlights graphic; leave out while it's out of date. */
  highlights?: string;
  facts: { value: string; label: string }[];
  summary: string;
  /** Search-result title when "name, location" runs long (the brand is appended). */
  seoTitle?: string;
  /** Search-snippet description, kept under ~155 characters. */
  metaDescription: string;
  /** Long-form description for the project's own page (from the live site). */
  overview: string[];
  /** Developer credit shown beside the location, e.g. "Hero Realty". */
  developer?: string;
  /** Floor plans on offer, shown as a table on the project page. */
  unitPlans?: { plan: string; area: string; towers?: string }[];
  /** One line under the unit plans about what every home includes. */
  planNote?: string;
  /** Specifications included in the price. */
  specs?: { title: string; detail?: string }[];
  /** Short amenity highlights, shown as chips. */
  amenities?: string[];
  /** Renders shown in the project page's gallery, grouped by GALLERY_GROUPS. */
  gallery?: GalleryImage[];
  /** Optional walkthrough film shown on the project page. */
  film?: { src: string; poster: string; title: string; portrait?: boolean };
  /** Leave out until the developer's PDF is in hand; the brochure buttons hide. */
  brochure?: string;
  /** Brochure size in bytes for the download button; update it when replacing a PDF in public/brochures. */
  brochureBytes?: number;
};

/** Gallery rows: [group, file name in /images/<dir>, width, height, caption, alt]. */
function galleryFrom(dir: string, rows: [GalleryGroup, string, number, number, string, string][]): GalleryImage[] {
  return rows.map(([group, file, width, height, caption, alt]) => ({
    src: `/images/${dir}/${file}.jpg`,
    alt,
    caption,
    group,
    width,
    height,
  }));
}

export const projects: Project[] = [
  {
    key: "godrej-golf-reserve",
    name: "Godrej Golf Reserve",
    location: "GBC in DMIC Corridor",
    region: "Greater Noida",
    developer: "Godrej Properties",
    seoTitle: "Godrej Golf Reserve, Greater Noida",
    featured: true,
    preLaunch: true,
    rera: "UPRERAPRJ80585/12/2026",
    reraDate: "2026-12-10",
    logo: { src: "/images/godrej.png", alt: "Godrej Properties logo", w: 1881, h: 836 },
    photo: "/images/godrej-global-business-city/towers-dusk.jpg",
    photoAlt: "Artistic impression of Godrej Golf Reserve's towers and clubhouse at dusk, Greater Noida",
    facts: [
      { value: "1, 2 & 3 BHK", label: "Premium residences" },
      { value: "~985–2,500", label: "Sq. ft. homes" },
      { value: "~23 acres", label: "In a ~750-acre township" },
      { value: "~1 km", label: "To Eastern Peripheral Expy" },
    ],
    metaDescription:
      "Godrej Golf Reserve, Greater Noida: UP-RERA registered (UPRERAPRJ80585/12/2026) 1, 2 & 3 BHK golf-inspired homes on the DMIC corridor.",
    summary:
      "Golf-inspired 1, 2 and 3 BHK homes by Godrej Properties on about 23 acres in a government-backed DMIC township, registered with UP-RERA.",
    overview: [
      "Godrej Golf Reserve is a golf-inspired project by Godrej Properties in Greater Noida: a residential enclave of about 23 acres inside a roughly 750-acre, government-backed integrated township on the Delhi–Mumbai Industrial Corridor (DMIC). Homes come in 1, 2 and 3 BHK layouts from about 985 to 2,500 sq ft.",
      "The township is being planned with cycle tracks, wide roads, underground utilities, optical fibre and command-and-control systems built in from the start.",
      "It sits about 1 km from the Eastern Peripheral Expressway and about 4 km from the Boraki multi-modal hub for rail, metro and bus. Yamuna Expressway and Pari Chowk are each about 10 km away, and Noida International Airport at Jewar about 40 km.",
      "The project is registered with UP-RERA under UPRERAPRJ80585/12/2026 (registered 10 December 2026), with a declared completion date of 11 October 2031; you can verify it on up-rera.in. Areas, specifications and availability are indicative and may change at the developer's discretion, so ask an advisor for the latest details before you decide.",
    ],
    unitPlans: [
      { plan: "1 BHK", area: "~985 sq ft" },
      { plan: "2 BHK", area: "~1,400–1,700 sq ft" },
      { plan: "3 BHK", area: "~2,100–2,500 sq ft" },
    ],
    planNote:
      "All areas are approximate and all images are artistic impressions. UP-RERA registration: UPRERAPRJ80585/12/2026. Details may change at the developer's discretion.",
    amenities: [
      "Dedicated cycle tracks",
      "Wide internal roads",
      "Underground utilities",
      "Optical fibre network",
      "Command and control systems",
    ],
    gallery: galleryFrom("godrej-global-business-city", [
      ["Exteriors", "towers-dusk", 1400, 700, "The towers at dusk", "Artistic impression of the towers and lit clubhouse at sunset"],
      ["Exteriors", "entrance", 1400, 781, "The entrance", "Artistic impression of the Godrej Golf Reserve entrance plaza at dusk"],
      ["Exteriors", "towers-pool", 1100, 823, "Towers and pool", "Artistic impression of the towers rising behind a landscaped pool deck"],
      ["Exteriors", "podium-pool", 1200, 630, "Poolside podium", "Artistic impression of palms and a planted podium beside the pool at dusk"],
      ["Clubhouse", "atrium", 1100, 788, "Arrival atrium", "Artistic impression of a tall glass atrium with a reception desk and indoor trees"],
      ["Clubhouse", "gym", 1200, 900, "Gym", "Artistic impression of a gym with treadmills facing a city skyline"],
      ["Residences", "living-room", 1080, 571, "Living room", "Artistic impression of a bright living room with a study counter"],
      ["Residences", "bedroom", 1200, 675, "Bedroom", "Artistic impression of a warm, wood-panelled bedroom with a balcony door"],
    ]),
  },
  {
    key: "hero-homes",
    name: "Hero Homes Leafsong Retreat",
    location: "Sector MU, Greater Noida",
    developer: "Hero Realty",
    seoTitle: "Hero Homes Leafsong Retreat, Greater Noida",
    logo: { src: "/images/hero-homes-logo.png", alt: "Hero Homes logo", w: 490, h: 193 },
    photo: "/images/hero-homes/towers-dusk.jpg",
    photoAlt: "Leafsong Retreat by Hero Realty: three G+31 towers at dusk, Sector MU, Greater Noida",
    // Highlights sheet hidden until the client sends one matching the Leafsong Retreat specs.
    facts: [
      { value: "1,656–2,289", label: "Sq. ft. 3 BHK homes" },
      { value: "3 towers", label: "G+31 · six homes a floor" },
      { value: "75%", label: "Open green area" },
      { value: "AQI-controlled", label: "Homes & clubhouse (ERV)" },
    ],
    metaDescription:
      "Leafsong Retreat by Hero Realty, Sector MU Greater Noida: 3 BHK homes of 1,656–2,289 sq ft, six per floor, 75% open green and AQI-controlled living.",
    summary:
      "Premium 3 BHK homes of 1,656 to 2,289 sq ft across three G+31 towers, with only six homes a floor, 75% open green area, a three-zone clubhouse and AQI-controlled homes and club.",
    overview: [
      "Leafsong Retreat is Hero Realty's new address in Sector MU, Greater Noida: three G+31 towers of premium 3 BHK residences, with only six apartments on each floor. Homes come in four plans from 1,656 to 2,289 sq ft, each planned around light, privacy and room to breathe.",
      "Around 75% of the site is left open and green, laid out as three connected zones. The Social Heart has a celebration court and amphitheatre lawn for gatherings and group yoga. The Active Hub has a cricket pitch, pickleball and basketball courts, a bowling alley and a chess park. The Restorative Retreat has a butterfly garden, herb and vegetable garden, lotus pond, hammock garden, reflexology path and a 100-year-old mango tree. The ground floor is kept free of vehicles; arrival and parking are handled at basement level.",
      "The clubhouse is organised by mood. Parley is for gathering, with a concierge, banquet hall, restaurant, convenience store and book nook. Pulse is for energy, with a gym, open gym, squash court, Zumba and aerobics studio, indoor games arena and pet area. Pause is for slowing down, with yoga and meditation, a spa and salon, a senior lounge, art studio, knowledge centre and kids' arena. A podium level adds a lap pool, kids' pool, Jacuzzi and a pool-deck café.",
      "Homes and the clubhouse are AQI-controlled through an ERV (energy recovery ventilation) system. The project sits near the DMIC Integrated Industrial Township, one of Greater Noida's growing employment hubs.",
    ],
    unitPlans: [
      { plan: "3 BHK + 2 toilets (A)", area: "1,656 sq ft", towers: "T3" },
      { plan: "3 BHK + 2 toilets", area: "1,674 sq ft", towers: "T1, T2, T3" },
      { plan: "3 BHK + 3 toilets", area: "1,937.52 sq ft", towers: "T1, T2, T3" },
      { plan: "3 BHK + 3 toilets + servant room", area: "2,289.34 sq ft", towers: "T1, T2" },
    ],
    planNote:
      "Every apartment has a pooja room, a dry and a wet kitchen, a 10 ft-long master bedroom and toilet, and balconies 8 ft wide.",
    specs: [
      { title: "AQI-controlled homes and club", detail: "ERV (energy recovery ventilation) system" },
      { title: "Modular kitchen", detail: "Hob, chimney, RO and geyser" },
      { title: "Engineered marble flooring" },
      { title: "All-weather split ACs", detail: "Daikin or equivalent" },
      { title: "Living room", detail: "False ceiling and lights, as per design" },
      { title: "Fully fitted master bathroom", detail: "Vanity, shower cubicle, mirror and geyser" },
      { title: "Free transfer", detail: "Once 25% is paid" },
    ],
    amenities: [
      "75% open green area",
      "Lotus pond and retreat garden",
      "No vehicles on the ground floor",
      "Three-zone clubhouse",
      "Lap pool and pool-deck café",
      "Squash, pickleball, basketball and a cricket pitch",
      "Open business area with Wi-Fi",
      "Vastu compliant",
    ],
    // Renders from the developer's Leafsong Retreat presentation (16 Oct 2026).
    gallery: galleryFrom("hero-homes", [
      ["Exteriors", "towers-dusk", 2000, 1126, "The three towers", "Leafsong Retreat's three G+31 towers at dusk, seen from the approach road"],
      ["Exteriors", "towers-sky", 2000, 1126, "G+31 towers", "Looking up at the three Leafsong Retreat towers against a clear sky"],
      ["Exteriors", "arrival", 1686, 933, "The arrival", "Leafsong Retreat entrance gate with Hero Homes signage and a car arriving"],
      ["Exteriors", "tower-entrance", 1586, 896, "Tower entrance", "A Leafsong Retreat tower rising behind its landscaped entrance garden"],
      ["Exteriors", "tower-crown", 2000, 1126, "The crown", "The sculpted crown of a Leafsong Retreat tower at twilight"],
      ["Exteriors", "basement-lobby", 1536, 1024, "Basement arrival", "Basement arrival lobby with a lit water feature and glass entrance"],
      ["Exteriors", "night-aerial", 2000, 1125, "By night", "Aerial view of the three lit towers above the trees at night"],
      ["Landscape", "celebration-court", 1536, 1024, "Celebration court", "Residents on the open lawns of the celebration court, framed by trees"],
      ["Landscape", "central-lawn", 1536, 1024, "Central lawn", "Families walking across the central lawn between the towers"],
      ["Landscape", "sports-oasis", 2000, 1126, "Sports oasis", "Aerial view of the basketball and pickleball courts among gardens"],
      ["Landscape", "cricket-pitch", 2000, 1177, "Cricket pitch", "Netted cricket practice pitch lined with palms and a green wall"],
      ["Landscape", "kids-play-area", 1536, 1024, "Kids' play area", "Children's play area with a treehouse, bridge and splash jets"],
      ["Landscape", "butterfly-garden", 1505, 847, "Butterfly garden", "Winding garden path through planting beds, with a tower behind"],
      ["Landscape", "pergola-seating", 2000, 1126, "Pergola seating", "Timber pergola seating beside a jogging track under the trees"],
      ["Clubhouse", "clubhouse", 2000, 1125, "The clubhouse", "Glass-fronted clubhouse beside a reflecting pool at dusk"],
      ["Clubhouse", "banquet-hall", 1467, 869, "Banquet hall", "Banquet hall set with round tables and floor-to-ceiling windows"],
      ["Clubhouse", "restaurant", 1505, 847, "Restaurant", "Warm, wood-panelled clubhouse restaurant with garden views"],
      ["Clubhouse", "gym", 2000, 1125, "Gym", "Gym with treadmills facing full-height windows"],
      ["Clubhouse", "indoor-arena", 1584, 993, "Indoor arena", "Indoor games arena with pool and table-tennis tables"],
      ["Clubhouse", "yoga-meditation", 1505, 847, "Yoga & meditation", "Residents practising yoga in a calm, timber-ceilinged studio"],
      ["Clubhouse", "kids-arena", 1476, 864, "Kids' arena", "Kids' arena with a climbing wall, swings and reading corner"],
      ["Pool & podium", "pool-deck", 1536, 1024, "Pool deck café", "Aerial view of the lap pool and pool-deck café seating"],
      ["Pool & podium", "lap-pool", 2000, 1126, "Lap pool", "Lap pool lined with palms at blue hour"],
      ["Pool & podium", "podium-play-area", 2000, 1177, "Podium play area", "Children playing in the podium play area between the towers"],
      ["Pool & podium", "pause-garden", 1586, 992, "Pause garden", "Shaded walking paths and benches in the podium pause garden"],
      ["Pool & podium", "stepped-seating", 1536, 1024, "Stepped seating", "Stepped seating and café tables under frangipani trees"],
      ["Residences", "living-room", 1586, 992, "Living room", "Sunlit living room opening onto a balcony with city views"],
      ["Residences", "bedroom", 2000, 1125, "Master bedroom", "Master bedroom with wood panelling and a balcony door"],
      ["Residences", "kitchen", 2000, 1124, "Modular kitchen", "Modular kitchen with marble backsplash and built-in appliances"],
      ["Residences", "balcony", 1672, 941, "Balcony", "Resident relaxing on a planted balcony overlooking the city"],
    ]),
    brochure: "/brochures/hero-homes.pdf",
    brochureBytes: 11337044,
  },
  {
    key: "gulshan",
    name: "Gulshan Empire",
    location: "Wave City, Ghaziabad",
    // From the developer's brochure.
    rera: "UPRERAPRJ166511/05/2026",
    logo: { src: "/images/gulshan-empire-logo.jpg", alt: "Gulshan Empire logo", w: 357, h: 112 },
    photo: "/images/gulshan-towers.png",
    photoAlt: "Aerial view of the Gulshan Empire towers at Wave City",
    highlights: "/images/gulshan-highlights.png",
    facts: [
      { value: "3 & 4 BHK", label: "Apartments" },
      { value: "Wave City", label: "Integrated township" },
      { value: "NH-24", label: "Direct connectivity" },
      { value: "Gulshan Group", label: "Developer" },
    ],
    metaDescription:
      "Gulshan Empire at Wave City, Ghaziabad: well-planned 3 and 4 BHK apartments on NH-24, amid planned greenery, wide roads and strong civic infrastructure.",
    summary:
      "A premium enclave by the Gulshan Group inside Wave City on NH-24 — well-laid-out 3 and 4 BHK apartments amid planned greenery, wide roads and strong civic infrastructure.",
    overview: [
      "Gulshan Wave City in Ghaziabad is a premium residential enclave by the reputed Gulshan Group, offering a refined lifestyle amid planned green surroundings and strong civic infrastructure. The project features well-laid-out 3 and 4 BHK apartments with modern comforts and thoughtful community spaces.",
      "Located within Wave City on NH-24, this integrated township is designed with ample open areas, wide roads and essential services, and enjoys convenient connectivity across the wider Delhi–NCR region.",
    ],
    film: { src: "/videos/gulshan.mp4", poster: "/images/poster-gulshan-headlines.jpg", title: "Gulshan Empire campaign film", portrait: true },
    brochure: "/brochures/gulshan-wave-city.pdf",
    brochureBytes: 39115223,
  },
  {
    key: "godrej-arden",
    name: "Godrej Arden",
    location: "Sector Sigma III, Greater Noida",
    // From the developer's brochure (registered 13 Aug 2025).
    rera: "UPRERAPRJ110163/08/2025",
    logo: { src: "/images/godrej-arden-logo.png", alt: "Godrej Arden logo", w: 563, h: 113 },
    photo: "/images/godrej-arden-living.png",
    photoAlt: "Godrej Arden sample-flat living room",
    highlights: "/images/godrej-arden-highlights.png",
    facts: [
      { value: "3 & 4 BHK", label: "Spacious layouts" },
      { value: "9.58 acres", label: "Nine towers" },
      { value: "~90", label: "Residents per acre" },
      { value: "Pari Chowk", label: "Established neighbourhood" },
    ],
    metaDescription:
      "Godrej Arden, Sigma III, Greater Noida: nine towers of 3 and 4 BHK homes near Pari Chowk, at about 90 residents per acre, with a multi-level clubhouse.",
    summary:
      "Nine towers of spacious 3 and 4 BHK homes near Pari Chowk, kept quiet and private at around 90 residents per acre, with a multi-level clubhouse for every generation.",
    overview: [
      "Situated in the established neighbourhood of Pari Chowk, this development prioritises quiet living and family well-being. The estate covers 9.58 acres with nine residential towers comprising spacious 3 and 4 BHK layouts.",
      "By maintaining a low density of just 90 residents per acre, the project offers a secure and private sanctuary for your loved ones. A dedicated multi-level clubhouse provides essential recreation for all generations.",
    ],
    film: { src: "/videos/godrej-arden.mp4", poster: "/images/poster-godrej-arden.jpg", title: "Godrej Arden sample flat" },
    brochure: "/brochures/godrej-arden.pdf",
    brochureBytes: 26950697,
  },
  {
    key: "eternia",
    name: "Eternia Residences",
    location: "Tech Zone 4, Greater Noida West",
    logo: { src: "/images/eternia.png", alt: "Eternia Residences logo", w: 333, h: 105 },
    photo: "/images/eternia-living.png",
    photoAlt: "Eternia Residences living and dining room",
    highlights: "/images/eternia-highlights.png",
    facts: [
      { value: "1–4 BHK", label: "Apartments" },
      { value: "Ultra-luxury", label: "Family community" },
      { value: "Jewar", label: "Airport corridor" },
      { value: "Metro", label: "Station nearby" },
    ],
    metaDescription:
      "Eternia Residences, Greater Noida West: 1–4 BHK luxury apartments near the Noida–Greater Noida Link Road, Yamuna Expressway and the Jewar Airport corridor.",
    summary:
      "An ultra-luxury community of 1–4 BHK apartments linked to the Noida–Greater Noida Link Road, Yamuna Expressway and the Jewar Airport corridor, with a metro station, schools and hospitals close by.",
    overview: [
      "Eternia Residences in Greater Noida West is an ultra-luxury residential community in Tech Zone 4, planned for calm, comfortable family living. The project offers thoughtfully designed 1, 2, 3 and 4 BHK apartments with contemporary amenities and everyday conveniences.",
      "The location connects smoothly to the Noida–Greater Noida Link Road, Yamuna Expressway and the upcoming Jewar Airport corridor. Daily needs are close by, with a nearby metro station, reputed schools like Lotus Valley, Fortis Hospital and Gaur City Mall all within a short drive.",
    ],
    film: { src: "/videos/eternia.mp4", poster: "/images/poster-eternia.jpg", title: "Eternia Residences lobby" },
    brochure: "/brochures/eternia.pdf",
    brochureBytes: 10532399,
  },
];


const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Launched Oct 2026" from "2026-10-14"; null when there's no usable date. */
export function launchedLabel(p: Pick<Project, "launchDate">): string | null {
  const m = p.launchDate?.match(/^(\d{4})-(\d{2})/);
  const month = m ? MONTHS[Number(m[2]) - 1] : undefined;
  return m && month ? `Launched ${month} ${m[1]}` : null;
}

/** "RERA registered 10 Dec 2026" from "2026-12-10"; null when there's no usable date. */
export function reraRegisteredLabel(p: Pick<Project, "reraDate">): string | null {
  const m = p.reraDate?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const month = m ? MONTHS[Number(m[2]) - 1] : undefined;
  return m && month ? `RERA registered ${Number(m[3])} ${month} ${m[1]}` : null;
}
