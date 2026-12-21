import type { Project } from "@/data/projects";

import walkthroughImg from "@/assets/Concepts/walkthrough.jpg";
import walkthroughVid from "@/assets/Concepts/walkthrough.mp4";
import ovenmereImg from "@/assets/Concepts/ovenmere.jpg";
import ovenmereVid from "@/assets/Concepts/ovenmere.mp4";
import oldKestrelImg from "@/assets/Concepts/old-kestrel.jpg";
import oldKestrelVid from "@/assets/Concepts/old-kestrel.mp4";
import lacquerbloomImg from "@/assets/Concepts/lacquerbloom.jpg";
import lacquerbloomVid from "@/assets/Concepts/lacquerbloom.mp4";
import gearvaneImg from "@/assets/Concepts/gearvane.jpg";
import gearvaneVid from "@/assets/Concepts/gearvane.mp4";
import plaitoraImg from "@/assets/Concepts/plaitora.jpg";
import plaitoraVid from "@/assets/Concepts/plaitora.mp4";
import drainsteadImg from "@/assets/Concepts/drainstead.jpg";
import drainsteadVid from "@/assets/Concepts/drainstead.mp4";
import voltaroImg from "@/assets/Concepts/voltaro.jpg";
import voltaroVid from "@/assets/Concepts/voltaro.mp4";
import lashloftImg from "@/assets/Concepts/lashloft.jpg";
import lashloftVid from "@/assets/Concepts/lashloft.mp4";
import keelstoneImg from "@/assets/Concepts/keelstone.jpg";
import keelstoneVid from "@/assets/Concepts/keelstone.mp4";
import copperlineImg from "@/assets/Concepts/copperline.jpg";
import copperlineVid from "@/assets/Concepts/copperline.mp4";
import fynbloomImg from "@/assets/Concepts/fynbloom.jpg";
import fynbloomVid from "@/assets/Concepts/fynbloom.mp4";
import tradewindImg from "@/assets/Concepts/tradewind.jpg";
import tradewindVid from "@/assets/Concepts/tradewind.mp4";

const tech = ["HTML", "CSS", "JavaScript", "Firebase"];

interface ConceptInput {
  slug: string;
  name: string;
  category: string;
  url: string;
  image: string;
  video: string;
  summary: string;
  challenge: string;
  solution: string;
  features: string[];
}

function concept(c: ConceptInput): Project {
  return {
    slug: c.slug,
    name: c.name,
    category: c.category,
    filter: "BUSINESS",
    status: ["CONCEPT"],
    summary: c.summary,
    description: `${c.summary} A concept website for a fictional business, built to show what a local ${c.category.split(" / ").pop()?.toLowerCase()} can have online within a week.`,
    challenge: c.challenge,
    solution: c.solution,
    features: c.features,
    technologies: tech,
    image: c.image,
    video: c.video,
    gallery: [c.image],
    imageAlt: `${c.name} concept website homepage`,
    liveUrl: c.url,
  };
}

export const conceptProjects: Project[] = [
  concept({
    slug: "mopane-ridge",
    name: "Halden & Co. · Mopane Ridge House",
    category: "Real Estate / Estate Agent",
    url: "https://sitesbykamo-walkthrough.web.app",
    image: walkthroughImg,
    video: walkthroughVid,
    summary: "A single-property website that walks buyers through a home room by room before they book a viewing.",
    challenge: "Property portals show every listing the same way, so a special home looks like every other one in the feed.",
    solution: "One page per house: a cinematic hero, a scroll-driven walkthrough, key details and a book-a-viewing button that stays in reach.",
    features: ["Room-by-room walkthrough", "Property details and features", "Book a viewing", "Mobile-first layout"],
  }),
  concept({
    slug: "gearvane",
    name: "Gearvane Auto Clinic",
    category: "Automotive / Mechanic",
    url: "https://gearvane-concept.web.app",
    image: gearvaneImg,
    video: gearvaneVid,
    summary: "A bold website for a workshop that puts services, prices and booking up front.",
    challenge: "Most workshops rely on a Facebook page, so new customers can't see what's offered or what it costs before they call.",
    solution: "Clear service cards with starting prices, client reviews and a book-a-service button that opens WhatsApp.",
    features: ["Services with starting prices", "WhatsApp booking", "Client reviews", "Opening hours and directions"],
  }),
  concept({
    slug: "lacquerbloom",
    name: "Lacquerbloom Nail Studio",
    category: "Beauty / Nail Studio",
    url: "https://lacquerbloom-concept.web.app",
    image: lacquerbloomImg,
    video: lacquerbloomVid,
    summary: "A playful nail studio website with the full treatments menu and booking in a few taps.",
    challenge: "Clients have to message several times just to find out prices and availability.",
    solution: "A complete treatment menu with prices, a gallery of sets and a booking button on every screen.",
    features: ["Treatment menu with prices", "Nail art gallery", "Booking focused design", "WhatsApp integration"],
  }),
  concept({
    slug: "copperline",
    name: "Copperline Grill & Oyster Bar",
    category: "Hospitality / Restaurant",
    url: "https://copperline-concept.web.app",
    image: copperlineImg,
    video: copperlineVid,
    summary: "A dark, moody restaurant website with the menu, music nights and table reservations.",
    challenge: "Diners want the menu, hours and a way to book, and usually find only an out-of-date social page.",
    solution: "An atmospheric site with the full menu, events, private dining and a reserve-a-table flow.",
    features: ["Full menu", "Events and music nights", "Private dining enquiries", "Reserve a table"],
  }),
  concept({
    slug: "plaitora",
    name: "Plaitora Hair Studio",
    category: "Hair / Braid Salon",
    url: "https://plaitora-concept.web.app",
    image: plaitoraImg,
    video: plaitoraVid,
    summary: "A warm, elegant braid salon website with every style and its price in one place.",
    challenge: "Clients scroll through months of posts to find a style and then still have to ask the price.",
    solution: "Every style listed with its price and duration, a gallery and booking that goes straight to WhatsApp.",
    features: ["Styles with prices", "Gallery", "Booking focused layout", "WhatsApp integration"],
  }),
  concept({
    slug: "old-kestrel",
    name: "Old Kestrel Barbers",
    category: "Grooming / Barbershop",
    url: "https://old-kestrel-concept.web.app",
    image: oldKestrelImg,
    video: oldKestrelVid,
    summary: "A classic, old-school barbershop website with the price list and chairs up front.",
    challenge: "Walk-in shops lose clients who would rather know the wait and the price before they leave home.",
    solution: "A clear price list, the barbers' work and a book-your-chair button that opens WhatsApp.",
    features: ["Price list", "Cuts gallery", "Book a chair", "Hours and directions"],
  }),
  concept({
    slug: "keelstone",
    name: "Keelstone Auto Body",
    category: "Automotive / Panel Beater",
    url: "https://keelstone-concept.web.app",
    image: keelstoneImg,
    video: keelstoneVid,
    summary: "A clean, trustworthy panel beater website that explains insurance claims step by step.",
    challenge: "After an accident people choose the shop that looks most professional, and most panel beaters have no site.",
    solution: "A four-step repair process, before-and-after work, reviews and a request-a-quote button.",
    features: ["Step-by-step claim process", "Before and after gallery", "Request a quote", "Client reviews"],
  }),
  concept({
    slug: "fynbloom",
    name: "Fynbloom Garden Spa",
    category: "Wellness / Day Spa",
    url: "https://fynbloom-concept.web.app",
    image: fynbloomImg,
    video: fynbloomVid,
    summary: "A calm, natural day spa website with treatments, packages and gift vouchers.",
    challenge: "Clients want to browse treatments quietly, not phone the spa to ask what's available.",
    solution: "Treatments and packages laid out clearly, a gallery of the garden and a book-a-visit button.",
    features: ["Treatments and packages", "Gift vouchers", "Garden gallery", "Book a visit"],
  }),
  concept({
    slug: "lashloft",
    name: "Lashloft Beauty Bar",
    category: "Beauty / Lash and Brow",
    url: "https://lashloft-concept.web.app",
    image: lashloftImg,
    video: lashloftVid,
    summary: "A soft, elegant lash and brow website that works as the one link in a bio.",
    challenge: "Lash techs answer the same price questions in their DMs every day.",
    solution: "Every set and treatment with its price, client reviews and booking in a few taps.",
    features: ["Sets with prices", "Client reviews", "Book a look", "Link-in-bio ready"],
  }),
  concept({
    slug: "ovenmere",
    name: "Ovenmere Bakehouse",
    category: "Food / Bakery",
    url: "https://ovenmere-concept.web.app",
    image: ovenmereImg,
    video: ovenmereVid,
    summary: "A warm bakery website with the daily menu, cake orders and order-ahead on WhatsApp.",
    challenge: "Customers don't know what's baked today or how to order a cake without calling.",
    solution: "A daily menu, a cake order section and an order-ahead button that opens WhatsApp.",
    features: ["Daily menu", "Cake orders", "Order ahead on WhatsApp", "Hours and directions"],
  }),
  concept({
    slug: "drainstead",
    name: "Drainstead Plumbing",
    category: "Trades / Plumber",
    url: "https://drainstead-concept.web.app",
    image: drainsteadImg,
    video: drainsteadVid,
    summary: "A clean plumbing website with areas covered, call-out info and a one-tap request.",
    challenge: "When a geyser bursts, people call whoever they can find first.",
    solution: "Services, areas covered and call-out details up front, with request-a-plumber in one tap.",
    features: ["Areas covered", "Call-out information", "Request a plumber", "Mobile-first layout"],
  }),
  concept({
    slug: "voltaro",
    name: "Voltaro Electrical",
    category: "Trades / Electrician",
    url: "https://voltaro-concept.web.app",
    image: voltaroImg,
    video: voltaroVid,
    summary: "A fresh electrician website that explains solar, backup power and COCs properly.",
    challenge: "Customers comparing quotes for solar and backup power need clear information to trust a contractor.",
    solution: "Plain-language service explanations, past work and a get-a-quote flow.",
    features: ["Solar and backup power", "Compliance certificates", "Get a quote", "Past work"],
  }),
  concept({
    slug: "tradewind-dogs",
    name: "Tradewind Dogs",
    category: "Food / Street Food",
    url: "https://tradewind-dogs-concept.web.app",
    image: tradewindImg,
    video: tradewindVid,
    summary: "A loud, fun street food website with the menu, specials and order-ahead.",
    challenge: "Food spots live on Instagram, where the menu and hours are hard to find.",
    solution: "A bright menu, music nights, live open-or-closed status and an order-now button.",
    features: ["Menu and specials", "Open or closed status", "Order ahead", "Music nights"],
  }),
];
