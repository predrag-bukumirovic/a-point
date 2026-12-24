import { dictionary } from ".";
import * as media from "./media";
import { getProject } from "./projects";
import type { Img } from "./site";

/*
 * Usluge studija. Odavde se prave pregled na strani Services, kartice na
 * početnoj strani, spisak u meniju i strana svake usluge (/services/[slug]).
 * `projects` - projekti prikazani na strani usluge (slug iz projects.ts), tim redom;
 * prazan spisak sakriva sekciju. Opšte natpise strane usluge daje en.ts (servicePage).
 */

type Step = { title: string; text: string };

type Service = {
  slug: string;
  title: string;
  /** Datum poslednje značajne izmene strane usluge (GGGG-MM-DD), za sitemap. */
  updated: string;
  meta: { title: string; description: string };
  /** Naslov na vrhu strane usluge, red po red. */
  lines: string[];
  /** Kratak opis: pregled usluga i vrh strane usluge. */
  text: string;
  /** Opis na kartici (početna strana, ostale usluge). */
  summary: string;
  /** Portretna slika kartice. */
  card: Img;
  /** Slika u pregledu usluga i u meniju. */
  image: Img;
  /** Slika na vrhu strane usluge. */
  hero: Img;
  intro: { lead: string; paragraphs: string[] };
  /** Za koga je usluga i uz koje druge usluge ide (podaci ispod uvoda). */
  clients: string;
  pairs: string;
  scope: { text: string; image: Img };
  includes: string[];
  process: { lines: string[]; steps: Step[] };
  projects: string[];
  faq: { q: string; a: string }[];
};

const services: Service[] = [
  {
    slug: "architecture",
    title: "Architecture",
    updated: "2026-12-23",
    meta: {
      title: "Architecture for Villas & Residences in Dubai",
      description:
        "Villa and residence architecture in Dubai and the UAE - site analysis, concept, plans, facades and design development, planned together with the interiors.",
    },
    lines: ["Architecture"],
    text: "Private villas and residences shaped by the site, the climate and the way you live.",
    summary:
      "Private villas and residences shaped by the site, the climate and the way you live.",
    card: {
      src: media.serviceArchitecture,
      alt: "Living room of Ajman Villa in stone and pale timber",
    },
    image: {
      src: media.servicesArchitecture,
      alt: "Lounge with garden views and a stone feature wall, Ajman Villa",
    },
    hero: {
      src: media.architectureHero,
      alt: "Living room of Ajman Villa opening onto the garden courtyard and pool",
    },
    intro: {
      lead: "We design villas and residences from the site outwards - how the house sits on its plot, how it meets the sun and the heat, and how its rooms follow the way a family lives.",
      paragraphs: [
        "In the Gulf, good architecture starts with the climate. Orientation, shade, deep openings and courtyards decide how comfortable a house will be long before a material is chosen, so we resolve them first, in plan and in section.",
        "Because the same studio designs the interiors, the architecture is planned with them from the first sketch. Ceiling heights, openings, structure and services are placed where the furniture, the light and the joinery will need them, so nothing has to be forced in later.",
      ],
    },
    clients: "Private villas · Residences",
    pairs: "Interior design · Visualisation",
    scope: {
      text: "Each stage builds on the one before it, and each is presented and agreed with you before we move on.",
      image: {
        src: media.architectureScope,
        alt: "Double-height atrium with a floating staircase, Private Villa",
      },
    },
    includes: [
      "Site and brief analysis",
      "Massing and concept design",
      "Planning and spatial layouts",
      "Facades and materials",
      "Plans, sections and elevations",
      "Design development",
    ],
    process: {
      lines: ["How a house", "takes shape"],
      steps: [
        {
          title: "Site & brief",
          text: "We study the plot, its views, its orientation and its regulations, and listen to how you want to live.",
        },
        {
          title: "Massing & concept",
          text: "Volumes and layouts are tested against the sun, the views and privacy until one clear idea remains.",
        },
        {
          title: "Plans & facades",
          text: "The concept is developed into plans, sections and elevations, with the interiors planned alongside.",
        },
        {
          title: "Visualisation",
          text: "Photorealistic renders show the house in its setting - its light, its materials and its scale.",
        },
        {
          title: "Design development",
          text: "Materials, details and finishes are resolved and drawn, ready to be taken forward with engineers and contractors.",
        },
        {
          title: "Delivery",
          text: "We stay involved with contractors and suppliers so the house is built as designed.",
        },
      ],
    },
    projects: [],
    faq: [
      {
        q: "Do you design new villas from the ground up?",
        a: "Yes. We design private villas and residences from the first site study and concept through plans, facades and design development, with the interiors planned at the same time.",
      },
      {
        q: "Can you design the interiors as well?",
        a: "Yes, and that is how we prefer to work. When the architecture and the interiors come from one studio, the spaces, the light and the details are planned as one idea.",
      },
      {
        q: "Will I see the house before it is built?",
        a: "Yes. The design is presented with photorealistic 3D visualisations, so you can see the house, its materials and its light at every key stage.",
      },
      {
        q: "Where do you work?",
        a: "From our studios in Dubai, Belgrade and Limassol we work on projects across the UAE and the wider region, and take on selected projects worldwide.",
      },
    ],
  },
  {
    slug: "interior-design",
    title: "Interior design",
    updated: "2026-12-23",
    meta: {
      title: "Interior Design for Villas & Residences in Dubai",
      description:
        "Interior design for private villas, residences and workplaces in Dubai and the UAE - space planning, materials, lighting, bespoke joinery, furniture and art.",
    },
    lines: ["Interior", "design"],
    text: "Complete interior concepts for villas, residences and workplaces.",
    summary:
      "Complete interior concepts - space planning, materials, lighting, furniture and art.",
    card: {
      src: media.serviceInterior,
      alt: "Dining area of Khalid Villa with a sculptural chandelier",
    },
    image: {
      src: media.servicesInterior,
      alt: "Dining room with a sculptural brass chandelier, Khalid Villa",
    },
    hero: {
      src: media.interiorHero,
      alt: "Lounge with curved timber columns and a linear fireplace, Al Gurum Villa",
    },
    intro: {
      lead: "We design interiors as complete environments - the plan, the light, the materials and the furniture conceived together, so every room feels calm, considered and made for the people who use it.",
      paragraphs: [
        "Every interior starts with the plan. We study how you move through the house, where you gather and where you retreat, and arrange the rooms, routes and storage around it before a single finish is chosen.",
        "From there we build a restrained palette of stone, timber, metal and fabric, with layered light and bespoke joinery. Furniture, art and accessories are selected or designed for each space, so the home reads as one coherent whole rather than a collection of rooms.",
      ],
    },
    clients: "Private villas · Residences · Workplaces",
    pairs: "Architecture · Visualisation",
    scope: {
      text: "Everything that makes up the interior is designed and specified by one team, from the first layout to the last accessory.",
      image: {
        src: media.interiorScope,
        alt: "Dining room and kitchen beneath linear pendant lights, MAK Villa",
      },
    },
    includes: [
      "Space planning",
      "Materials and finishes",
      "Lighting design",
      "Joinery and bespoke furniture",
      "Furniture, art and accessories",
      "Drawings and specifications",
    ],
    process: {
      lines: ["How an interior", "comes together"],
      steps: [
        {
          title: "Brief",
          text: "We get to know you, your home and your habits, your budget and your timing.",
        },
        {
          title: "Space planning",
          text: "Layouts, routes and storage are tested until the plan works for everyday life and for entertaining.",
        },
        {
          title: "Concept",
          text: "A mood, a material palette and a lighting idea, presented with references and material boards.",
        },
        {
          title: "Visualisation",
          text: "Photorealistic renders of the key spaces show the light, materials and furniture before anything is ordered.",
        },
        {
          title: "Detailing",
          text: "Joinery, ceilings, lighting and finishes are drawn and specified for contractors and suppliers.",
        },
        {
          title: "Delivery",
          text: "We stay involved through the works, the furniture and the final accessories, so the interior is built as designed.",
        },
      ],
    },
    projects: ["khalid-villa", "port-rashid", "wsa-office"],
    faq: [
      {
        q: "Which interiors do you design?",
        a: "Private villas, apartments and residences, interiors for residential developments, and selected workplaces.",
      },
      {
        q: "Do you select furniture, art and accessories?",
        a: "Yes. Furniture, lighting, art and accessories are selected or designed as part of the interior concept, so everything is planned together.",
      },
      {
        q: "Can you work with our architect?",
        a: "Yes. We can join at the interior stage and work alongside the project architect - as on Central Park Plaza in Dubai, with architecture by DEWAN.",
      },
      {
        q: "Will I see the interiors before they are built?",
        a: "Yes. Every project is presented with photorealistic 3D visualisations, so you can see the spaces, materials and light before anything is ordered or built.",
      },
    ],
  },
  {
    slug: "visualisation",
    title: "Visualisation & detailing",
    updated: "2026-12-23",
    meta: {
      title: "3D Visualisation & Design Detailing in Dubai",
      description:
        "Photorealistic 3D visualisation, material boards, technical drawings and specifications - so every design decision is made before construction begins.",
    },
    lines: ["Visualisation", "& detailing"],
    text: "Photorealistic 3D visualisation and precise detailing, so every decision is made before construction begins.",
    summary:
      "Photorealistic 3D visualisation and precise detailing, so every decision is made before construction begins.",
    card: {
      src: media.serviceDetailing,
      alt: "Bathroom with a green wall and a freestanding tub",
    },
    image: {
      src: media.servicesDetailing,
      alt: "Bathroom with a living green wall, Khalid Villa",
    },
    hero: {
      src: media.visualisationHero,
      alt: "Sculptural staircase clad in white marble, Private Villa",
    },
    intro: {
      lead: "We show a space exactly as it will be built, and draw it precisely enough to be built that way - so decisions are made on screen and on paper, not on site.",
      paragraphs: [
        "Our visualisations are part of the design process, not an afterthought. Light, materials, furniture and scale are rendered photorealistically at each key stage, so you can compare options and agree on them with confidence.",
        "Detailing turns those images into instructions. Joints, edges, transitions, ceilings and joinery are resolved in technical drawings and specifications that contractors and suppliers can price and build from.",
      ],
    },
    clients: "Private clients · Developers",
    pairs: "Architecture · Interior design",
    scope: {
      text: "Images to decide with and drawings to build from, prepared by the same team that designs the project.",
      image: {
        src: media.visualisationScope,
        alt: "Dressing room with a skylight and a central island, MAK Villa",
      },
    },
    includes: [
      "Photorealistic 3D renders",
      "Material and finish boards",
      "Technical drawings and details",
      "Joinery and lighting details",
      "Specifications",
    ],
    process: {
      lines: ["From image", "to drawing"],
      steps: [
        {
          title: "Model",
          text: "The design is built as an accurate 3D model, with real dimensions, materials and furniture.",
        },
        {
          title: "Renders",
          text: "Photorealistic views of the key spaces show how the design will look and feel - its light, materials and scale.",
        },
        {
          title: "Review",
          text: "We go through the images with you, compare options and refine the design until every choice is agreed.",
        },
        {
          title: "Details",
          text: "Joints, edges, ceilings and joinery are drawn at large scale, so nothing is left to be decided on site.",
        },
        {
          title: "Specifications",
          text: "Materials, finishes, fittings and lighting are specified for pricing, ordering and construction.",
        },
        {
          title: "On site",
          text: "The images and drawings remain the reference during the works, so the result matches what was agreed.",
        },
      ],
    },
    projects: ["mak-villa", "private-villa", "al-gurum-villa"],
    faq: [
      {
        q: "What are the visualisations for?",
        a: "To see and agree on the design before it is built. They show the spaces, light, materials and furniture as they will be, and help you compare options with confidence.",
      },
      {
        q: "Is visualisation part of every project?",
        a: "Yes. Every architecture and interior project we design is presented with photorealistic 3D visualisations.",
      },
      {
        q: "What does detailing include?",
        a: "Technical drawings of joints, edges, ceilings, joinery and lighting, together with specifications of materials, finishes and fittings that contractors and suppliers can price and build from.",
      },
    ],
  },
  {
    slug: "residential-developments",
    title: "Residential developments",
    updated: "2026-12-23",
    meta: {
      title: "Interior Design for Residential Developments in Dubai",
      description:
        "Interior design for developers in Dubai and the UAE - arrival lobbies, amenities, show apartments, unit layouts and finishes, and visuals for sales and marketing.",
    },
    lines: ["Residential", "developments"],
    text: "Interior design for developers - from arrival lobbies and amenities to show apartments.",
    summary:
      "Lobbies, amenities and show apartments for high-end residential developments.",
    card: {
      src: media.serviceDevelopments,
      alt: "Lobby of Central Park Plaza with a tree and a sculptural staircase",
    },
    image: {
      src: media.servicesDevelopments,
      alt: "Lobby of Central Park Plaza with a tree and a sculptural staircase",
    },
    hero: {
      src: media.developmentsHero,
      alt: "Floating staircase with pendant lights and stone walls, Central Park Plaza",
    },
    intro: {
      lead: "We help developers make the most of every building - with lobbies, amenities and residences that share one clear identity and present the experience long before handover.",
      paragraphs: [
        "The shared spaces are where a development makes its first impression. We design arrival lobbies, lounges and amenities with natural materials, daylight and sculptural forms, so residents and buyers recognise the building from the moment they walk in.",
        "Inside the units, layouts and finishes are planned for the way people live and for delivery at scale - specifications that can be priced, repeated and built consistently on every floor.",
      ],
    },
    clients: "Property developers",
    pairs: "Interior design · Visualisation",
    scope: {
      text: "We can design the interiors of a whole development, or join as interior design consultant alongside the project architect.",
      image: {
        src: media.developmentsScope,
        alt: "Gym with views across the city, Port Rashid",
      },
    },
    includes: [
      "Arrival lobbies and lounges",
      "Amenity spaces",
      "Show apartments",
      "Unit layouts and finishes",
      "Specifications",
      "Visuals for sales and marketing",
    ],
    process: {
      lines: ["How we work", "with developers"],
      steps: [
        {
          title: "Brief",
          text: "We start from the building, the buyer and the market - what the development should feel like and how it will be sold.",
        },
        {
          title: "Concept",
          text: "One identity for lobbies, amenities and units: materials, light and atmosphere, presented with references and sketches.",
        },
        {
          title: "Shared spaces",
          text: "Arrival lobbies, lounges and amenities are designed in detail and coordinated with the architect.",
        },
        {
          title: "Units",
          text: "Layouts and finishes for each unit type, and a show apartment that presents them at their best.",
        },
        {
          title: "Visualisation",
          text: "Photorealistic renders for design approval, and for sales and marketing.",
        },
        {
          title: "Delivery",
          text: "Drawings and specifications that can be priced and built consistently, and our involvement during the works.",
        },
      ],
    },
    projects: ["central-park-plaza"],
    faq: [
      {
        q: "What do you design for developers?",
        a: "Arrival lobbies, lounges and amenity spaces, show apartments, unit layouts and finishes, and visuals for sales and marketing.",
      },
      {
        q: "Can you work alongside our architect?",
        a: "Yes. We can join as interior design consultant and work with the project architect - as on Central Park Plaza in Dubai, a development by DHRE with architecture by DEWAN.",
      },
      {
        q: "Can the visuals be used for marketing?",
        a: "Yes. Photorealistic renders of lobbies, amenities and apartments are part of the design, and can be used for sales and marketing before the building is complete.",
      },
      {
        q: "Do you work outside Dubai?",
        a: "Yes. From our studios in Dubai, Belgrade and Limassol we work across the UAE and the wider region, and take on selected projects worldwide.",
      },
    ],
  },
];

export type { Service };

export const SERVICE_SLUGS = services.map((s) => s.slug);

export const getServices = () => services;

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);

/** Putanja strane usluge. */
export const serviceHref = (slug: string) => `/services/${slug}`;

/** Projekti sa strane usluge; pogrešan slug zaustavlja build, da greška ne prođe neprimećeno. */
export const getServiceProjects = (s: Service) =>
  s.projects.map((slug) => {
    const project = getProject(slug);
    if (!project) throw new Error(`Service "${s.slug}": unknown project "${slug}"`);
    return project;
  });

/** Pitanja na strani usluge: njena, pa zajedničko „kako počinjemo“. */
export const serviceFaq = (s: Service) => [...s.faq, dictionary.servicePage.start];

/** Kartica usluge (početna strana i ostale usluge na strani usluge). */
export const serviceCard = (s: Service) => ({
  href: serviceHref(s.slug),
  title: s.title,
  text: s.summary,
  image: s.card,
});
