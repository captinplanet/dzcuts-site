import type { Metadata } from "next";
import Image from "next/image";
import Header from "./components/Header";
import BrandLogo from "./components/BrandLogo";
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Star,
  Scissors,
  Trees,
  Ruler,
  Leaf,
  Layers,
  Building2,
  ShieldCheck,
  Clock,
  CreditCard,
  ArrowRight,
  Check,
} from "lucide-react";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dzcutslawncare.com"),
  title: "DZ Cuts Lawn Care | Residential & Commercial Lawn Care in Orlando",
  description:
    "Professional residential and commercial mowing, trimming, edging, cleanups, and mulching in Orlando and Southchase. Operated by David & Dustin Remp. Call or text (321) 469-0131.",
  alternates: {
    canonical: "/",
  },
};

const serviceAreas = [
  "Orlando",
  "Southchase",
  "SoDo District",
  "Conway",
  "Lake Nona",
  "Belle Isle",
  "Hunter’s Creek",
  "International Drive",
  "Millenia",
];

const coreServices = [
  {
    title: "Mowing",
    description:
      "Consistent weekly or bi-weekly cuts with commercial-grade equipment and sharp, even lawn striping.",
    icon: Trees,
  },
  {
    title: "Trimming",
    description:
      "Detailed string trimming around fences, trees, and fixtures plus clean shrub and hedge shaping.",
    icon: Scissors,
  },
  {
    title: "Edging",
    description:
      "Razor-sharp vertical edges along driveways, sidewalks, patios, and curbs for unmistakable curb appeal.",
    icon: Ruler,
  },
  {
    title: "Cleanups",
    description:
      "Thorough seasonal yard cleanups, leaf clearing, storm debris haul-away, and overgrown property resets.",
    icon: Leaf,
  },
  {
    title: "Mulching",
    description:
      "Fresh mulch installation that locks in moisture, suppresses weeds, and frames your landscape beds.",
    icon: Layers,
  },
];

const galleryItems = [
  {
    src: "/work1.png",
    alt: "Crisp residential lawn stripes in Orlando",
    label: "Precision Striping",
  },
  {
    src: "/work2.png",
    alt: "Sharp concrete driveway and walkway edging",
    label: "Crisp Edging",
  },
  {
    src: "/work3.png",
    alt: "Freshly mulched landscape garden beds",
    label: "Bed Mulching",
  },
  {
    src: "/work4.png",
    alt: "Full backyard mowing and detailed trim",
    label: "Backyard Maintenance",
  },
  {
    src: "/work5.png",
    alt: "Professional commercial-grade lawn care equipment",
    label: "Pro-Grade Equipment",
  },
  {
    src: "/work6.png",
    alt: "Clean finished driveway and front yard view",
    label: "Clean Finish",
  },
];

const reviews = [
  {
    quote:
      "David is the only guy who actually shows up when he says he will. My lawn has never looked better. Highly recommend for anyone in South Orlando.",
    author: "Russ K.",
    location: "South Orlando",
  },
  {
    quote:
      "Great prices and they never leave a mess behind. David even trimmed the hedges near the porch without me asking.",
    author: "Mike T.",
    location: "Southchase",
  },
  {
    quote:
      "Finally found a reliable lawn care team. Setup was easy and I can just text whenever I need an extra cut or cleanup.",
    author: "Amanda R.",
    location: "Orlando",
  },
];

const faqs = [
  {
    question: "How do I pay?",
    answer:
      "We accept Cash, Zelle, and Venmo after the job is completed — simple, transparent, and hassle-free.",
  },
  {
    question: "Do I have to be home?",
    answer:
      "No. Just leave the gate unlocked on your service day and we will mow, edge, blow off all hardscapes, and latch the gate behind us.",
  },
  {
    question: "Is there a contract?",
    answer:
      "No long-term contracts required. We earn your business with dependable results on every single visit.",
  },
  {
    question: "What about Florida rain?",
    answer:
      "We monitor Orlando weather closely and automatically reschedule your cut for the next dry window while keeping you updated by text.",
  },
];

export default function Home() {
  const areaServedSchema = serviceAreas.map((area) => ({
    "@type": "Place",
    name: area,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "DZ Cuts Lawn Care",
    url: "https://www.dzcutslawncare.com",
    image: "https://www.dzcutslawncare.com/work1.png",
    description:
      "Residential and commercial lawn care including mowing, trimming, edging, cleanups, and mulching in Orlando, FL.",
    areaServed: areaServedSchema,
    telephone: "+1-321-469-0131",
    email: "dzcuts407@gmail.com",
    priceRange: "$$",
    founder: [
      { "@type": "Person", name: "David Remp", jobTitle: "Owner / Operator" },
      { "@type": "Person", name: "Dustin Remp", jobTitle: "Owner / Operator" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Orlando",
      addressRegion: "FL",
      addressCountry: "US",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-brand-offwhite text-brand-black font-body">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* --- HEADER --- */}
      <Header />

      <main>
        {/* --- HERO SECTION --- */}
        <section
          className="relative bg-brand-midnight text-white overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(125deg, rgba(2, 20, 1, 0.92) 0%, rgba(2, 49, 6, 0.78) 55%, rgba(2, 20, 1, 0.88) 100%), url('/hero-bg.avif')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Subtle diagonal grass-stripe sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-55deg, rgba(171, 218, 53, 0.14) 0px, rgba(171, 218, 53, 0.14) 36px, transparent 36px, transparent 72px)",
            }}
          />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 md:pt-28 md:pb-24">
            <div className="max-w-3xl">
              <p className="font-subheading font-extrabold italic uppercase tracking-[0.18em] text-brand-primary text-xs sm:text-sm mb-4">
                Residential &amp; Commercial &bull; Orlando &amp; Southchase
              </p>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] leading-[1.03] tracking-tight text-white mb-6">
                Sharp Cuts. Best Lawn Care in Orlando.
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-brand-offwhite/90 leading-relaxed max-w-2xl mb-8">
                Dependable mowing, trimming, edging, cleanups, and mulching for
                residential yards and commercial properties. Reliable local care
                you never have to chase down.
              </p>

              {/* DIRECT CALL & TEXT BAR */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
                <a
                  href="tel:3214690131"
                  id="hero-cta-call"
                  className="btn-primary text-base sm:text-lg"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span>Call or Text:</span>
                  <span className="font-body font-bold not-italic tracking-normal">
                    (321) 469-0131
                  </span>
                </a>

                <a
                  href="mailto:dzcuts407@gmail.com"
                  id="hero-cta-email"
                  className="btn-outline-light text-base"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Get a Free Quote</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-brand-offwhite/85">
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-1.5 font-subheading font-bold italic uppercase tracking-wider text-brand-primary hover:text-white transition-colors"
                >
                  <span>See Our Recent Work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <span className="hidden sm:inline text-white/30">|</span>
                <a
                  href="mailto:dzcuts407@gmail.com"
                  className="font-body font-bold not-italic text-white/90 hover:text-brand-primary transition-colors"
                >
                  dzcuts407@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* BOTTOM VALUE BAR */}
          <div className="relative z-10 bg-brand-forest/90 border-t border-brand-secondary/30">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center gap-2.5 text-sm text-white">
                <Building2
                  className="w-4 h-4 text-brand-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-medium">Residential &amp; Commercial</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white">
                <ShieldCheck
                  className="w-4 h-4 text-brand-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-medium">No Contracts Required</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white">
                <CreditCard
                  className="w-4 h-4 text-brand-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-medium">Cash, Zelle &amp; Venmo</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white">
                <Clock
                  className="w-4 h-4 text-brand-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-medium">Mon – Fri: 8am – 6pm</span>
              </div>
            </div>
          </div>
        </section>

        {/* --- SERVICES SECTION --- */}
        <section
          id="services"
          className="py-20 px-4 sm:px-6 bg-brand-offwhite scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="font-subheading font-extrabold italic uppercase tracking-[0.16em] text-brand-accent text-xs sm:text-sm mb-2">
                Full-Service Turf &amp; Property Care
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-brand-forest tracking-tight mb-4">
                Our Services
              </h2>
              <div className="h-1 w-20 mx-auto -skew-x-12 bg-brand-primary mb-5" />
              <p className="font-body font-bold italic text-brand-black/80 text-base sm:text-lg">
                Mowing, Trimming, Edging, Cleanups &amp; Mulching
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreServices.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className="group bg-white rounded-[4px] p-7 border border-brand-forest/10 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col border-t-4 border-t-brand-secondary hover:border-t-brand-primary"
                  >
                    <div className="w-12 h-12 rounded-[4px] bg-brand-forest text-brand-primary flex items-center justify-center mb-5 group-hover:bg-brand-primary group-hover:text-brand-midnight transition-colors">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl uppercase tracking-wide text-brand-forest mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-brand-black/80 leading-relaxed text-[15px]">
                      {service.description}
                    </p>
                  </article>
                );
              })}

              {/* RESIDENTIAL & COMMERCIAL FEATURE CARD */}
              <article className="bg-brand-dark-striped text-white rounded-[4px] p-7 border-t-4 border-t-brand-primary shadow-md flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-[4px] bg-brand-primary text-brand-midnight flex items-center justify-center mb-5">
                    <Building2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl uppercase tracking-wide text-white mb-2.5">
                    Residential &amp; Commercial
                  </h3>
                  <p className="text-brand-offwhite/85 leading-relaxed text-[15px] mb-6">
                    From neighborhood lawns to commercial grounds, we build
                    dependable schedules tailored to your property.
                  </p>
                </div>
                <a
                  href="tel:3214690131"
                  id="services-cta-quote"
                  className="btn-primary w-full text-sm py-3"
                >
                  <span>Request Free Estimate</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* --- ABOUT & OWNERS SECTION --- */}
        <section
          id="about"
          className="py-20 px-4 sm:px-6 bg-brand-dark-striped text-white scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="font-subheading font-extrabold italic uppercase tracking-[0.16em] text-brand-primary text-xs sm:text-sm mb-3">
                Orlando Family-Owned &amp; Operated
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-5">
                Local. Reliable. Family Owned.
              </h2>
              <div className="h-1 w-20 -skew-x-12 bg-brand-primary mb-6" />
              <p className="text-brand-offwhite/90 text-base sm:text-lg leading-relaxed mb-5">
                DZ Cuts Lawn Care is family-owned and operated right here in
                Orlando. David has been part of this community his whole life
                and has spent over a decade coaching local kids in baseball and
                soccer.
              </p>
              <p className="text-brand-offwhite/85 text-base sm:text-lg leading-relaxed mb-8">
                Together, David and Dustin bring that same pride, teamwork, and
                accountability to every property we service. When you hire DZ
                Cuts, you aren&apos;t just hiring a crew — you&apos;re hiring
                neighbors who care about how the neighborhood looks.
              </p>

              <ul className="grid sm:grid-cols-2 gap-3 text-sm text-brand-offwhite">
                <li className="flex items-center gap-2.5">
                  <Check
                    className="w-4 h-4 text-brand-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Direct communication with the owners</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check
                    className="w-4 h-4 text-brand-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Clean gates, walkways &amp; driveways every visit</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check
                    className="w-4 h-4 text-brand-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Reliable weekly &amp; bi-weekly routes</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check
                    className="w-4 h-4 text-brand-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>Residential homes &amp; commercial sites</span>
                </li>
              </ul>
            </div>

            {/* OWNER / OPERATOR BUSINESS CARD BLOCK */}
            <div className="lg:col-span-5">
              <div className="bg-brand-forest/90 border border-brand-secondary/35 rounded-[4px] p-7 sm:p-8 shadow-xl">
                <p className="font-subheading font-extrabold italic uppercase tracking-[0.16em] text-brand-primary text-xs mb-6">
                  Meet the Owners
                </p>

                <div className="space-y-5 pb-6 border-b border-white/15">
                  <div className="flex items-center justify-between gap-4 border-l-4 border-brand-primary pl-4">
                    <div>
                      <p className="font-body font-bold italic text-xl text-white">
                        David Remp
                      </p>
                      <p className="font-body font-normal italic text-sm text-brand-primary">
                        Owner / Operator
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-l-4 border-brand-secondary pl-4">
                    <div>
                      <p className="font-body font-bold italic text-xl text-white">
                        Dustin Remp
                      </p>
                      <p className="font-body font-normal italic text-sm text-brand-primary">
                        Owner / Operator
                      </p>
                    </div>
                  </div>
                </div>

                {/* DIRECT CONTACT DETAILS (ROBOTO BOLD 700, NOT ITALIC) */}
                <div className="pt-6 space-y-3">
                  <a
                    href="tel:3214690131"
                    className="flex items-center gap-3 text-white hover:text-brand-primary transition-colors"
                  >
                    <span className="w-9 h-9 rounded-[4px] bg-brand-midnight flex items-center justify-center text-brand-primary shrink-0">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-body font-bold not-italic text-lg">
                      (321) 469-0131
                    </span>
                  </a>

                  <a
                    href="mailto:dzcuts407@gmail.com"
                    className="flex items-center gap-3 text-white hover:text-brand-primary transition-colors"
                  >
                    <span className="w-9 h-9 rounded-[4px] bg-brand-midnight flex items-center justify-center text-brand-primary shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-body font-bold not-italic text-base break-all">
                      dzcuts407@gmail.com
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- GALLERY / RECENT WORK --- */}
        <section
          id="gallery"
          className="py-20 px-4 sm:px-6 bg-white scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="font-subheading font-extrabold italic uppercase tracking-[0.16em] text-brand-accent text-xs sm:text-sm mb-2">
                  Real Orlando Properties
                </p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl text-brand-forest tracking-tight">
                  Recent Work
                </h2>
              </div>
              <p className="text-brand-black/75 max-w-md text-sm sm:text-base">
                Clean lines, crisp edges, and spotless finishes across South
                Orlando, Southchase, and surrounding neighborhoods.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              {galleryItems.map((item) => (
                <figure
                  key={item.src}
                  className="group relative aspect-square rounded-[4px] overflow-hidden bg-brand-midnight shadow-sm"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-midnight/90 via-brand-forest/55 to-transparent px-4 pt-10 pb-3">
                    <span className="font-subheading font-extrabold italic uppercase tracking-wider text-xs sm:text-sm text-white group-hover:text-brand-primary transition-colors">
                      {item.label}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* --- TESTIMONIALS --- */}
        <section
          id="reviews"
          className="py-20 px-4 sm:px-6 bg-brand-offwhite scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="font-subheading font-extrabold italic uppercase tracking-[0.16em] text-brand-accent text-xs sm:text-sm mb-2">
                5-Star Local Reputation
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-brand-forest tracking-tight mb-4">
                What Our Neighbors Say
              </h2>
              <div className="h-1 w-20 mx-auto -skew-x-12 bg-brand-primary" />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <article
                  key={review.author}
                  className="bg-white rounded-[4px] p-7 shadow-sm border border-brand-forest/10 border-t-4 border-t-brand-primary flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 mb-4 text-brand-secondary"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-brand-secondary text-brand-secondary"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="text-brand-black/85 leading-relaxed mb-6 text-[15px]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-4 border-t border-brand-forest/10 flex items-baseline justify-between">
                    <span className="font-subheading font-extrabold italic uppercase text-sm text-brand-forest">
                      {review.author}
                    </span>
                    <span className="text-xs font-medium text-brand-black/60">
                      {review.location}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* --- FAQ SECTION --- */}
        <section
          id="faq"
          className="py-20 px-4 sm:px-6 bg-white scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="font-subheading font-extrabold italic uppercase tracking-[0.16em] text-brand-accent text-xs sm:text-sm mb-2">
                Straightforward Service
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-brand-forest tracking-tight mb-4">
                Common Questions
              </h2>
              <div className="h-1 w-20 mx-auto -skew-x-12 bg-brand-primary" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-brand-offwhite rounded-[4px] p-6 border-l-4 border-brand-secondary"
                >
                  <h3 className="text-lg uppercase tracking-wide text-brand-forest mb-2.5">
                    {faq.question}
                  </h3>
                  <p className="text-brand-black/80 leading-relaxed text-[15px]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- SERVICE AREA SECTION --- */}
        <section
          id="areas"
          className="py-16 px-4 sm:px-6 bg-brand-offwhite border-t border-brand-forest/10"
        >
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-brand-forest tracking-tight mb-4">
              Serving Our Community
            </h2>
            <p className="text-brand-black/75 text-base sm:text-lg max-w-2xl mx-auto mb-8">
              We proudly serve residential homeowners and commercial properties
              across Greater Orlando:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 bg-white text-brand-forest font-semibold px-4 py-2 rounded-[4px] text-sm border border-brand-forest/15 shadow-xs"
                >
                  <MapPin
                    className="w-3.5 h-3.5 text-brand-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* --- FINAL HIGH-CONTRAST CTA BAND --- */}
        <section
          id="contact"
          className="py-16 px-4 sm:px-6 bg-brand-dark-striped border-t-4 border-brand-primary text-white"
        >
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-subheading font-extrabold italic uppercase tracking-[0.18em] text-brand-primary text-xs sm:text-sm mb-3">
              Fast, No-Obligation Quotes
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
              Ready for a Cleaner Cut?
            </h2>
            <p className="text-brand-offwhite/85 text-base sm:text-lg max-w-2xl mx-auto mb-8">
              Call or text David &amp; Dustin today to schedule weekly mowing,
              edging, trimming, cleanups, or mulching for your home or
              commercial property.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="tel:3214690131"
                id="footer-cta-call"
                className="btn-primary text-base"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call</span>
                <span className="font-body font-bold not-italic">
                  (321) 469-0131
                </span>
              </a>
              <a
                href="sms:3214690131"
                id="footer-cta-text"
                className="btn-outline-light text-base"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Text Us Now</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-brand-forest text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-3 gap-10">
          {/* Brand Column */}
          <div>
            <BrandLogo size="md" />
            <p className="mt-4 font-subheading font-extrabold italic uppercase tracking-wider text-xs text-brand-primary">
              Residential &amp; Commercial
            </p>
            <p className="mt-2 font-body font-bold italic text-sm text-brand-offwhite/85">
              Mowing, Trimming, Edging, Cleanups &amp; Mulching
            </p>
            <p className="mt-3 text-sm text-brand-offwhite/70">
              Mon – Fri: 8am – 6pm &bull; Cash, Zelle &amp; Venmo accepted
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-sm uppercase tracking-widest text-brand-primary mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-offwhite/85">
              <li>
                <a
                  href="#services"
                  className="hover:text-brand-primary transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-brand-primary transition-colors"
                >
                  About David &amp; Dustin
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="hover:text-brand-primary transition-colors"
                >
                  Recent Work
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="hover:text-brand-primary transition-colors"
                >
                  Customer Reviews
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-brand-primary transition-colors"
                >
                  Common Questions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm uppercase tracking-widest text-brand-primary mb-4">
              Contact Us
            </h3>
            <div className="space-y-2 text-sm mb-4">
              <p>
                <span className="font-body font-bold italic text-white">
                  David Remp
                </span>{" "}
                <span className="font-body font-normal italic text-brand-offwhite/75">
                  — Owner / Operator
                </span>
              </p>
              <p>
                <span className="font-body font-bold italic text-white">
                  Dustin Remp
                </span>{" "}
                <span className="font-body font-normal italic text-brand-offwhite/75">
                  — Owner / Operator
                </span>
              </p>
            </div>
            <div className="space-y-2">
              <p>
                <a
                  href="tel:3214690131"
                  className="inline-flex items-center gap-2 font-body font-bold not-italic text-white hover:text-brand-primary transition-colors"
                >
                  <Phone
                    className="w-4 h-4 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>(321) 469-0131</span>
                </a>
              </p>
              <p>
                <a
                  href="mailto:dzcuts407@gmail.com"
                  className="inline-flex items-center gap-2 font-body font-bold not-italic text-white hover:text-brand-primary transition-colors"
                >
                  <Mail
                    className="w-4 h-4 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>dzcuts407@gmail.com</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-brand-midnight border-t border-white/10 py-5 px-4 text-center text-xs text-brand-offwhite/60">
          &copy; {new Date().getFullYear()} DZ Cuts Lawn Care LLC. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}