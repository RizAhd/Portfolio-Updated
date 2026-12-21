/**
 * Detailed case studies, one page each at /projects/<slug>.
 * Screenshots live in public/projects/<slug>/. Kept free of imports so the
 * Vite config can read it to write each page's own HTML and the sitemap.
 */

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  url?: string;
  repo?: string;
  category: string;
  year: string;
  role: string;
  /** One sentence, used for the page's meta description. */
  summary: string;
  overview: string[];
  services: string[];
  features: { title: string; text: string }[];
  whatIDid: string[];
  stack: { group: string; items: string[] }[];
  architecture: {
    summary: string;
    flow: { step: string; detail: string }[];
    structure: { path: string; purpose: string; count?: number }[];
  };
  metrics: { value: string; label: string }[];
  screenshots: { file: string; kind: 'desktop' | 'mobile'; caption: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "mr-adventure",
    title: "Mr Adventure Tours",
    client: "Mr Adventure Tours & Travels",
    url: "https://mradventure.lk",
    category: "Business website",
    year: "2026",
    role: "Design, development, SEO, analytics and deployment",
    summary: "A fast static website for a Sri Lankan taxi, safari and rental business, with 49 pages and every booking sent straight to WhatsApp.",
    overview: [
      "Mr Adventure Tours & Travels is a locally run taxi and tour business based in Arugam Bay, on Sri Lanka's east coast. It runs island-wide taxi and airport transfers, wildlife safaris, and scooter, tuk-tuk and bicycle rentals.",
      "The business takes bookings over WhatsApp and quotes each trip by hand. It needed a site that ranks for searches like 'Colombo Airport to Ella taxi', explains each route and place, and turns a visit into a WhatsApp message with the trip details already filled in.",
      "The site is a Next.js static export with no backend and no database. All content lives in typed data files, and each route, destination and service gets its own page with its own copy, structured data and a pre-filled WhatsApp enquiry."
    ],
    services: [
      "Island-wide taxi and cab hire",
      "24/7 airport pickup and drop (Colombo CMB and Mattala HRI)",
      "Fixed-price private transfers between towns",
      "Kumana, lagoon and boat safaris",
      "Scooter, tuk-tuk and bicycle rental",
      "Day trips and custom multi-day tours with a driver"
    ],
    features: [
      {
        title: "Fare request in the hero",
        text: "Visitors pick a pickup, drop-off and group size. The form opens WhatsApp with a ready-to-send message asking for a fixed fare."
      },
      {
        title: "22 taxi route pages",
        text: "Each route has its own intro, a vehicle recommendation, stops worth making on the way, an FAQ and links to related routes."
      },
      {
        title: "17 destination guides",
        text: "Each place has an overview, how to get there, highlights and the taxi routes that serve it."
      },
      {
        title: "Fleet of 9 vehicles",
        text: "A carousel shows each vehicle with its passenger capacity and a WhatsApp button for that vehicle, from a Prius to a 27-seat Coaster bus."
      },
      {
        title: "Real Google reviews",
        text: "Reviews are copied word for word from the Google Business Profile, with English translations for non-English reviews and the 5.0 rating from 26 reviews."
      },
      {
        title: "Quick booking form",
        text: "The contact form collects name, service, date, guests and route, then opens WhatsApp with everything filled in. No account needed."
      },
      {
        title: "Mobile action bar",
        text: "On phones, call and WhatsApp buttons stay on screen while the visitor scrolls."
      }
    ],
    whatIDid: [
      "Designed and built the site in Next.js 16, React 19, TypeScript and Tailwind CSS v4",
      "Generated 45 detail pages (22 taxi routes, 17 destinations, 6 safaris and rentals) from typed data files",
      "Gave each of the 22 route pages its own copy, so none are near-duplicates",
      "Sent every call to action through one WhatsApp helper that builds a pre-filled message",
      "Added a GA4 'whatsapp_click' event that records the page, the source and what the visitor asked about",
      "Added JSON-LD for TravelAgency, TaxiService, Service, TouristDestination, FAQPage and BreadcrumbList, plus a sitemap, robots file and per-page canonical and Open Graph tags",
      "Built a script that pre-generates WebP width variants and a custom image loader, so images get a real srcset on static hosting",
      "Fixed hero image loading so the first slide paints with the HTML instead of waiting for JavaScript (a slow-mobile LCP fix)",
      "Set up GitHub Actions to build and deploy the static site to GitHub Pages on the custom domain",
      "Transcribed the business's real Google reviews into the site instead of sample reviews"
    ],
    stack: [
      {
        group: "Frontend",
        items: [
          "Next.js 16 (App Router)",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "Framer Motion",
          "lucide-react",
          "Space Grotesk and Manrope (next/font)"
        ]
      },
      {
        group: "Content & data",
        items: [
          "Typed TypeScript data files (routes, destinations, services, fleet, reviews, FAQs)",
          "generateStaticParams for dynamic routes",
          "WhatsApp deep links (wa.me) for bookings"
        ]
      },
      {
        group: "SEO & analytics",
        items: [
          "Next.js Metadata API",
          "JSON-LD structured data",
          "sitemap.xml and robots.txt",
          "Google Analytics 4 with a custom WhatsApp click event"
        ]
      },
      {
        group: "Hosting & deploy",
        items: [
          "Static export (output: export)",
          "GitHub Actions",
          "GitHub Pages",
          "Custom domain mradventure.lk"
        ]
      },
      {
        group: "Tooling",
        items: [
          "sharp (image conversion and resizing)",
          "Node scripts for WebP and responsive image variants",
          "puppeteer-core screenshot script",
          "ESLint"
        ]
      }
    ],
    architecture: {
      summary: "The site is a Next.js App Router project built as a fully static export. Content lives in typed data files, and dynamic routes for taxi routes, destinations and services are turned into plain HTML pages at build time. GitHub Actions builds the site on every push to main and publishes it to GitHub Pages, and bookings leave the site as pre-filled WhatsApp messages.",
      flow: [
        {
          step: "Data files",
          detail: "Routes, destinations, services, fleet, reviews and FAQs are written once in typed files under data/."
        },
        {
          step: "Image prep",
          detail: "Node scripts convert photos to WebP and pre-generate width variants that a custom next/image loader picks from."
        },
        {
          step: "Static build",
          detail: "next build with output: export renders every page, the sitemap and robots file to plain files."
        },
        {
          step: "Deploy",
          detail: "A GitHub Actions workflow builds on push to main and publishes the out/ folder to GitHub Pages on mradventure.lk."
        },
        {
          step: "Visitor",
          detail: "A traveller lands on a route, destination or service page with its own copy, FAQ and structured data."
        },
        {
          step: "WhatsApp booking",
          detail: "Every button opens WhatsApp with a pre-filled message, and GA4 logs a whatsapp_click event with the page and subject."
        }
      ],
      structure: [
        {
          path: "/",
          purpose: "Home: hero fare form, taxi, fleet, destinations, safaris, rentals, gallery, reviews, FAQ and contact",
          count: 1
        },
        {
          path: "/taxi/",
          purpose: "Hub listing all taxi and airport transfer routes",
          count: 1
        },
        {
          path: "/taxi/[route]/",
          purpose: "One page per transfer route with vehicle advice, stops and FAQ",
          count: 22
        },
        {
          path: "/destinations/",
          purpose: "Hub listing all destinations",
          count: 1
        },
        {
          path: "/destinations/[slug]/",
          purpose: "Destination guide with highlights and the routes that serve it",
          count: 17
        },
        {
          path: "/services/",
          purpose: "Hub for safaris and rentals",
          count: 1
        },
        {
          path: "/services/[slug]/",
          purpose: "Safari or rental page with what is included and practical notes",
          count: 6
        }
      ]
    },
    metrics: [
      {
        value: "49",
        label: "pages in the sitemap"
      },
      {
        value: "22",
        label: "taxi route pages"
      },
      {
        value: "17",
        label: "destination guides"
      },
      {
        value: "9",
        label: "vehicles in the fleet"
      },
      {
        value: "5.0",
        label: "Google rating from 26 reviews"
      }
    ],
    screenshots: [
      {
        file: "d01-home.webp",
        kind: "desktop",
        caption: "Home hero with the pickup, drop-off and passengers fare form"
      },
      {
        file: "d02-taxi.webp",
        kind: "desktop",
        caption: "All 22 popular taxi and airport transfer routes"
      },
      {
        file: "d03-fleet.webp",
        kind: "desktop",
        caption: "Fleet carousel with capacity and a WhatsApp button per vehicle"
      },
      {
        file: "d04-route.webp",
        kind: "desktop",
        caption: "A route page: Colombo Airport to Ella"
      },
      {
        file: "d05-destinations.webp",
        kind: "desktop",
        caption: "Destination cards linking to each place's guide"
      },
      {
        file: "d06-reviews.webp",
        kind: "desktop",
        caption: "Real Google reviews with the 5.0 rating"
      },
      {
        file: "d07-contact.webp",
        kind: "desktop",
        caption: "Quick booking form that opens WhatsApp pre-filled"
      },
      {
        file: "m01-home.webp",
        kind: "mobile",
        caption: "Mobile hero with the fare form and floating call and WhatsApp buttons"
      },
      {
        file: "m02-route.webp",
        kind: "mobile",
        caption: "Route page on a phone"
      },
      {
        file: "m03-menu.webp",
        kind: "mobile",
        caption: "Mobile menu with WhatsApp and call buttons"
      }
    ]
  },
  {
    slug: "bluemoon-engineering",
    title: "Bluemoon Engineering",
    client: "Bluemoon Engineering (Private) Limited",
    url: "https://bluemoonengineering.lk",
    repo: "https://github.com/RizAhd/Bluemoon-Private-limited-Website",
    category: "Business website",
    year: "2026",
    role: "Design, development and deployment",
    summary: "A fast, static Next.js website for a CIDA-registered construction contractor in Sri Lanka's hill country, with service and project pages, a photo gallery and online quote requests.",
    overview: [
      "Bluemoon Engineering is a CIDA-registered building and civil-engineering contractor based in Welimada, Badulla. It builds schools, public buildings, roads, drainage and sanitation units, and does renovation and finishing work for government departments and private clients across Uva Province.",
      "Its clients include provincial councils, local government and schools, so the site has to show that the company is real and registered. It shows the CIDA registration number, the grade in each of six construction fields, a table of completed contracts with values, and photos from real sites.",
      "The site has a page for each of its eight services and a case page for each featured project. Visitors can ask for a quote with a short form, send a message, or tap through to WhatsApp or a phone call from any page. It works in light and dark themes and is built for phones first."
    ],
    services: [
      "Building construction (schools, public and commercial buildings)",
      "Civil and infrastructure works (roads, culverts, small bridges)",
      "Water supply and drainage",
      "Renovation and repairs",
      "Finishing works (flooring, roofing, plaster, painting)",
      "Sanitation and toilet units",
      "Retaining walls and site works",
      "Government and institutional projects"
    ],
    features: [
      {
        title: "Quote request form",
        text: "A two-minute form asks for project type, budget range, location and start date. It checks every field in the browser and sends the lead by email through Web3Forms."
      },
      {
        title: "Service and project pages",
        text: "Eight service pages and three project case pages are generated from typed data files at build time. Each project page lists client, contract value, location, year and duration, with a photo set."
      },
      {
        title: "Filterable photo gallery",
        text: "Twenty site photos can be filtered by Education, Commercial or Renovation. A lightbox opens each photo full size and supports arrow keys and Escape."
      },
      {
        title: "Proof of registration",
        text: "The CIDA registration, grades across six fields and a table of 12 completed contracts are shown on the site. The headline totals are calculated from that record, not typed in by hand."
      },
      {
        title: "Light and dark themes",
        text: "A switch in the header, and a Light / Dark control in the phone menu, change the theme. The choice is saved, and a small script applies it before the first paint so the page never flashes."
      },
      {
        title: "Built for phones first",
        text: "Base styles target phones, with breakpoints added for tablet and desktop. A floating WhatsApp button and a call button in the hero and phone menu keep contact one tap away."
      },
      {
        title: "Local search setup",
        text: "Every page has its own title, description, canonical URL and social image. Structured data describes the company as a GeneralContractor with its address, service area, opening hours and service catalogue."
      },
      {
        title: "Light image delivery",
        text: "A Python script turns each source photo into WebP files at several widths plus a tiny blurred preview. Pages load the right size for the screen through srcset."
      }
    ],
    whatIDid: [
      "Designed the blue and white visual system, with light and dark themes driven by CSS custom properties.",
      "Built the site in Next.js 15 and React 19 with TypeScript, using the App Router and a full static export.",
      "Wrote the styling as a hand-made, mobile-first CSS design system (about 4,300 lines) instead of a UI kit.",
      "Modelled services, projects, credentials and the contract record as typed data files that drive every page.",
      "Generated the eight service pages and three project pages from that data with generateStaticParams.",
      "Built the contact, quote and enquiry forms with field checks, a honeypot spam trap and Web3Forms delivery.",
      "Built the home page sections: an intro screen, service slider, stacked project cards, counters, a FAQ and a dotted service-area map of Sri Lanka.",
      "Set up SEO: page metadata, Open Graph images, sitemap, robots file, web manifest and JSON-LD structured data.",
      "Wrote a Python and Pillow script that builds responsive WebP images and blur placeholders.",
      "Set up a GitHub Actions workflow that builds the site and publishes it to GitHub Pages on the custom domain."
    ],
    stack: [
      {
        group: "Frontend",
        items: [
          "Next.js 15 (App Router)",
          "React 19",
          "TypeScript 5",
          "Custom CSS design system",
          "next/font (Inter, Fragment Mono)"
        ]
      },
      {
        group: "Content & data",
        items: [
          "Typed TypeScript data modules",
          "JSON image manifest"
        ]
      },
      {
        group: "Forms",
        items: [
          "Web3Forms API",
          "Client-side validation",
          "Honeypot spam check",
          "WhatsApp and tap-to-call links"
        ]
      },
      {
        group: "SEO & analytics",
        items: [
          "Next.js Metadata API",
          "Generated sitemap.xml and robots.txt",
          "Web app manifest",
          "JSON-LD (GeneralContractor, WebSite, BreadcrumbList, Service)",
          "Open Graph and Twitter cards"
        ]
      },
      {
        group: "Hosting & deploy",
        items: [
          "Static export (output: export)",
          "GitHub Pages",
          "GitHub Actions",
          "Custom domain (.lk)"
        ]
      },
      {
        group: "Tooling",
        items: [
          "Python + Pillow image pipeline",
          "WebP with blur placeholders"
        ]
      }
    ],
    architecture: {
      summary: "The site is a Next.js 15 app exported to plain HTML, CSS and JavaScript at build time, so there is no server to run. All company facts, services and projects live in typed data files; the build turns them into one page per route. GitHub Actions builds every push to main and publishes the output to GitHub Pages, which serves it on bluemoonengineering.lk.",
      flow: [
        {
          step: "Content",
          detail: "Services, projects, CIDA grades and the contract record are kept in typed TypeScript files."
        },
        {
          step: "Images",
          detail: "A Python script turns source photos into WebP files at several widths and records them in a JSON manifest."
        },
        {
          step: "Build",
          detail: "next build renders every route, including the service and project pages from generateStaticParams, into static HTML."
        },
        {
          step: "Deploy",
          detail: "A GitHub Actions workflow runs npm ci and the build, then publishes the out folder to GitHub Pages."
        },
        {
          step: "Serve",
          detail: "GitHub Pages serves the files on the custom domain, with the sitemap, robots file and manifest included."
        },
        {
          step: "Leads",
          detail: "Form submissions go from the browser straight to the Web3Forms API, which emails them to the company."
        }
      ],
      structure: [
        {
          path: "/",
          purpose: "Home: hero, services slider, why-us figures, process, featured projects, FAQ and enquiry form",
          count: 1
        },
        {
          path: "/services",
          purpose: "All services, sectors served and service FAQ",
          count: 1
        },
        {
          path: "/services/[slug]",
          purpose: "One page per service with scope, related projects and an enquiry form",
          count: 8
        },
        {
          path: "/projects",
          purpose: "Featured projects and the full table of completed contracts",
          count: 1
        },
        {
          path: "/projects/[id]",
          purpose: "Project case page with key facts, overview, photos and an enquiry form",
          count: 3
        },
        {
          path: "/gallery",
          purpose: "Filterable photo grid with a lightbox",
          count: 1
        },
        {
          path: "/about",
          purpose: "Company story, values, credentials and CIDA grades",
          count: 1
        },
        {
          path: "/why-choose-us",
          purpose: "Common build problems, credentials and a six-step process",
          count: 1
        },
        {
          path: "/quote",
          purpose: "Quote request form with next steps",
          count: 1
        },
        {
          path: "/contact",
          purpose: "Contact form, map and contact FAQ",
          count: 1
        }
      ]
    },
    metrics: [
      {
        value: "19",
        label: "pages in the sitemap"
      },
      {
        value: "8",
        label: "service pages"
      },
      {
        value: "3",
        label: "project case pages"
      },
      {
        value: "20",
        label: "site photos in the gallery"
      },
      {
        value: "6",
        label: "CIDA-graded fields shown"
      }
    ],
    screenshots: [
      {
        file: "d01-home.webp",
        kind: "desktop",
        caption: "Home page hero with quote and call actions"
      },
      {
        file: "d02-services.webp",
        kind: "desktop",
        caption: "Services slider on the home page"
      },
      {
        file: "d03-featured-projects.webp",
        kind: "desktop",
        caption: "Featured projects with contract values"
      },
      {
        file: "d04-project-detail.webp",
        kind: "desktop",
        caption: "Project case page for a school building"
      },
      {
        file: "d05-gallery.webp",
        kind: "desktop",
        caption: "Photo gallery with category filters"
      },
      {
        file: "d06-quote.webp",
        kind: "desktop",
        caption: "Quote request form and next steps"
      },
      {
        file: "d07-dark-theme.webp",
        kind: "desktop",
        caption: "Why-us section in the dark theme"
      },
      {
        file: "m01-home.webp",
        kind: "mobile",
        caption: "Home page on a phone"
      },
      {
        file: "m02-project-detail.webp",
        kind: "mobile",
        caption: "Project page on a phone"
      },
      {
        file: "m03-menu.webp",
        kind: "mobile",
        caption: "Phone menu with theme switch"
      }
    ]
  },
  {
    slug: "zyflo-tech",
    title: "Zyflo Tech",
    client: "Zyflo Tech, my studio",
    url: "https://zyflo.tech",
    category: "Studio website",
    year: "2026",
    role: "Founder: design, development, SEO, testing and deployment",
    summary: "The website for my digital studio: six static pages, seven services, a WhatsApp-first enquiry flow, scroll-driven motion and build-time SEO, served from Cloudflare.",
    overview: [
      "Zyflo Tech is the digital studio I run in Sri Lanka. It builds websites, business software, mobile apps and AI automation, and it runs video, marketing and social media for small and mid-size businesses in Sri Lanka and abroad.",
      "The site has one job: get a business owner to send a message. Most visitors come from search or from a link sent on WhatsApp, often on a phone. So every page leads to WhatsApp, the contact form writes the WhatsApp message for them, and the copy says plainly how a project runs, how quotes work and what the client owns at the end.",
      "It is a Vite and React app that builds to plain static files. A custom Vite plugin writes each page as its own HTML file with its own title, meta tags and structured data, so search engines and AI assistants can read every page without running JavaScript. The site shows only real facts and real shipped work: no testimonials, ratings or invented numbers."
    ],
    services: [
      "Website Building",
      "Software Application Development",
      "Mobile Application Development",
      "AI Automation",
      "AI Video Generation",
      "Digital Marketing",
      "Social Media Management"
    ],
    features: [
      {
        title: "Moving hero headline",
        text: "A large headline cycles the last word (software, websites, apps, marketing). The second line is drawn as if by a pen, using letter outlines traced from the font at build time."
      },
      {
        title: "Scroll-driven process cards",
        text: "The four project steps (understand, design, build, hand over) arrive as photo cards while you scroll, built with GSAP ScrollTrigger."
      },
      {
        title: "WhatsApp-first enquiries",
        text: "A floating chat button sits on every page. The contact form asks for the service and budget, then opens WhatsApp with the enquiry already written, with an email fallback."
      },
      {
        title: "Real pages, app-like navigation",
        text: "Each of the six pages is its own HTML file for crawlers, shared links and refreshes. Once loaded, a small custom router moves between pages without a reload, and old /#section links redirect to the right page."
      },
      {
        title: "Built for search and AI assistants",
        text: "Titles, Open Graph tags, JSON-LD, sitemap.xml, robots.txt and llms.txt are all generated from one config file. robots.txt welcomes AI answer engines and blocks commercial SEO scrapers."
      },
      {
        title: "Capability ticker",
        text: "Twenty-one things the studio builds most often, three per service, scroll past as animated type under the hero instead of stock mockups."
      },
      {
        title: "Checked before every deploy",
        text: "Playwright tests run on each push: every page has its own title, canonical and structured data, one h1, no console errors, no sideways scroll on phone or laptop, and no serious axe accessibility issue."
      }
    ],
    whatIDid: [
      "Planned the site around one goal, a WhatsApp message, and wrote the positioning and page copy.",
      "Designed the visual system: black and white with a green accent, Bebas Neue display type and Urbanist for text, self-hosted.",
      "Built six pages in React 19, TypeScript and Tailwind CSS v4 on Vite 8, with all copy in one typed config file.",
      "Wrote a small history router so the site navigates like an app but every page still exists as a real file.",
      "Built the motion: GSAP ScrollTrigger and SplitText reveals, scroll-driven process cards, a rotating hero word and Lenis smooth scroll on desktop.",
      "Wrote a Vite plugin that traces the hero line's letter outlines at build time, so the pen animation ships a few kilobytes of SVG path data instead of a font parser.",
      "Wrote a second Vite plugin that generates per-page HTML, meta tags, JSON-LD (business, seven services, FAQ, breadcrumbs), sitemap.xml, robots.txt and llms.txt.",
      "Built the enquiry form that composes a WhatsApp message, with an email fallback.",
      "Added Playwright and axe-core checks, run by GitHub Actions before every deploy.",
      "Set up hosting on Cloudflare with security and long-cache headers, plus a GitHub Pages preview build."
    ],
    stack: [
      {
        group: "Frontend",
        items: [
          "React 19.2",
          "TypeScript 6",
          "Vite 8",
          "Tailwind CSS 4",
          "GSAP 3.15 (ScrollTrigger, SplitText)",
          "Framer Motion",
          "Lenis",
          "Lucide icons"
        ]
      },
      {
        group: "Content & data",
        items: [
          "One typed config file for all copy, pages, services and FAQs",
          "Custom history router",
          "Lazy-loaded page chunks"
        ]
      },
      {
        group: "Forms",
        items: [
          "WhatsApp prefilled message (wa.me)",
          "mailto fallback"
        ]
      },
      {
        group: "SEO & analytics",
        items: [
          "Custom zyflo-seo Vite plugin",
          "JSON-LD: ProfessionalService, Service, FAQPage, BreadcrumbList, WebSite",
          "sitemap.xml, robots.txt, llms.txt",
          "Open Graph and Twitter cards"
        ]
      },
      {
        group: "Hosting & deploy",
        items: [
          "Cloudflare",
          "GitHub Actions",
          "GitHub Pages preview",
          "_headers for security and cache rules"
        ]
      },
      {
        group: "Tooling",
        items: [
          "Playwright",
          "axe-core (WCAG 2.2 AA checks)",
          "opentype.js (build-time glyph tracing)",
          "npm"
        ]
      }
    ],
    architecture: {
      summary: "A Vite and React single-page app that builds to static files. At build time two custom Vite plugins trace the hero lettering and write a separate HTML file for every page, each with its own head tags, structured data and readable copy for crawlers. Cloudflare serves the output, and a small client-side router takes over navigation once the app loads.",
      flow: [
        {
          step: "Content",
          detail: "All copy, pages, services, projects and FAQs live in one typed config file; any value still marked TODO is hidden automatically."
        },
        {
          step: "Build",
          detail: "Vite bundles React, GSAP and the page chunks; the zyflo-pen plugin turns the hero line into SVG paths using opentype.js."
        },
        {
          step: "SEO pass",
          detail: "The zyflo-seo plugin writes one HTML file per page plus 404.html, and emits sitemap.xml, robots.txt and llms.txt."
        },
        {
          step: "Test",
          detail: "GitHub Actions runs the Playwright and axe checks against the production build; a failure stops the deploy."
        },
        {
          step: "Serve",
          detail: "Cloudflare serves the static files with security headers and year-long caching for hashed assets."
        },
        {
          step: "Browse",
          detail: "React renders the page, the custom router handles links without a reload, and enquiries go out through WhatsApp."
        }
      ],
      structure: [
        {
          path: "/",
          purpose: "Home: hero, shipped-for list, process cards, reasons, services index, work, call to action",
          count: 1
        },
        {
          path: "/services/",
          purpose: "All seven services with deliverables and tabs to jump between them",
          count: 1
        },
        {
          path: "/process/",
          purpose: "The four project steps and commitments on every project",
          count: 1
        },
        {
          path: "/work/",
          purpose: "Shipped work: a client website, a POS system and the in-house invoice tool",
          count: 1
        },
        {
          path: "/about/",
          purpose: "The studio at a glance",
          count: 1
        },
        {
          path: "/contact/",
          purpose: "Enquiry form, other ways to reach the studio, FAQ",
          count: 1
        },
        {
          path: "/sitemap.xml, /robots.txt, /llms.txt",
          purpose: "Generated at build time for search engines and AI assistants",
          count: 3
        }
      ]
    },
    metrics: [
      {
        value: "6",
        label: "pages"
      },
      {
        value: "7",
        label: "services"
      },
      {
        value: "8",
        label: "FAQ answers"
      },
      {
        value: "3",
        label: "shipped projects shown"
      }
    ],
    screenshots: [
      {
        file: "d01-home.webp",
        kind: "desktop",
        caption: "Home hero with the rotating headline"
      },
      {
        file: "d02-process.webp",
        kind: "desktop",
        caption: "How a project runs: four scroll-driven step cards"
      },
      {
        file: "d03-services-index.webp",
        kind: "desktop",
        caption: "Services index on the home page"
      },
      {
        file: "d04-service-detail.webp",
        kind: "desktop",
        caption: "Services page: Website Building and its deliverables"
      },
      {
        file: "d05-work.webp",
        kind: "desktop",
        caption: "Work page with the mradventure.lk case"
      },
      {
        file: "d06-about.webp",
        kind: "desktop",
        caption: "About: the studio at a glance"
      },
      {
        file: "d07-contact.webp",
        kind: "desktop",
        caption: "Contact form that sends the enquiry on WhatsApp"
      },
      {
        file: "m01-home.webp",
        kind: "mobile",
        caption: "Home hero on a phone"
      },
      {
        file: "m02-work.webp",
        kind: "mobile",
        caption: "Work case on a phone"
      },
      {
        file: "m03-menu.webp",
        kind: "mobile",
        caption: "Mobile menu"
      }
    ]
  },
  {
    slug: "redac",
    title: "REDAC & Associates",
    client: "REDAC & Associates",
    url: "https://rizahd.github.io/Redac-Web/",
    repo: "https://github.com/RizAhd/Redac-Web",
    category: "Company website",
    year: "2026",
    role: "Design, front-end development and GitHub Pages hosting",
    summary: "A 25-page website for a tax and accounting firm, built with React, Vite and GSAP, with eight service pages and an online booking form.",
    overview: [
      "REDAC & Associates is a firm in Derrimut, Victoria, Australia, made up of certified public accountants, tax consultants and business advisors. It works with individuals, sole traders, partnerships, trusts and companies. The site explains its eight services and gets visitors to book a first consultation.",
      "Each service has its own page with what is included, who it is for and a booking button. Visitors can also browse by client group, read the FAQ and short articles, or send an enquiry from the contact page.",
      "All content lives in one JSON file: company details, contact, team, services, FAQ, articles and photo choices. Any field that is still empty shows a small \"to be confirmed\" marker on the page, so the client can see what is missing before launch."
    ],
    services: [
      "Individual tax returns",
      "Business tax and financial reports",
      "GST and BAS services",
      "Bookkeeping and payroll",
      "Business advisory and project finance",
      "Company registration and ASIC services",
      "Corporate administration",
      "Tax compliance"
    ],
    features: [
      {
        title: "Stacked service cards",
        text: "On the home page the eight services sit in sticky cards that shrink back as the next one scrolls over them. Each card lists what is included and links to its own page."
      },
      {
        title: "Booking calendar",
        text: "The booking page has a month calendar that only allows future weekdays, six time slots per day, and the chosen slot is sent with the enquiry form. A Calendly link can replace it by setting one field."
      },
      {
        title: "Enquiry form with checks",
        text: "Name, email and service are checked in the browser with inline error messages. A hidden honeypot field stops simple spam bots."
      },
      {
        title: "Services mega menu",
        text: "On desktop the Services and About menus open panels with every service, a short line for each, and a link to compare them all."
      },
      {
        title: "Scroll animation",
        text: "Headlines rise in line by line, photos unclip as they enter, and numbers count up, using GSAP ScrollTrigger and SplitText with Lenis smooth scrolling."
      },
      {
        title: "Browse by client group",
        text: "A Who we help page splits the services into three groups: individuals, small businesses, and companies and start-ups."
      },
      {
        title: "Content from one file",
        text: "A single site.json drives every page, so new client details, team members or articles need no code changes."
      },
      {
        title: "Fast photos",
        text: "Every photo ships in 480, 960, 1440 and full widths with srcset, and the home hero photo is preloaded by a small Vite plugin."
      }
    ],
    whatIDid: [
      "Planned the page structure: 25 pages, including 8 service pages, 3 articles, legal pages and a 404.",
      "Designed the visual system in one stylesheet: royal blue, white and green, Manrope and Roboto Condensed on a fluid type scale.",
      "Built the site with React 19 and Vite 6, with a small hash router written from scratch.",
      "Put all client content in one JSON file and added \"to be confirmed\" markers for missing details.",
      "Built the booking calendar and the enquiry form with validation and a honeypot field.",
      "Added scroll animation with GSAP (ScrollTrigger, SplitText) and Lenis smooth scrolling.",
      "Made card rows loop on their own on phones, and tuned the phone layout and menu.",
      "Self-hosted the fonts and wrote a script that makes four sizes of every photo with ffmpeg.",
      "Wrote a Vite plugin that preloads the hero photo on the home page only.",
      "Deployed the static build to GitHub Pages from a gh-pages branch."
    ],
    stack: [
      {
        group: "Frontend",
        items: [
          "React 19",
          "Vite 6",
          "GSAP 3 (ScrollTrigger, SplitText)",
          "Lenis smooth scrolling",
          "Plain CSS (one stylesheet)",
          "Inline SVG icons (Phosphor)"
        ]
      },
      {
        group: "Content & data",
        items: [
          "site.json for all content",
          "photo-credits.json for stand-in photo licences",
          "Self-hosted Manrope and Roboto Condensed fonts",
          "WebP photos in four sizes",
          "Google Maps embed on the contact page"
        ]
      },
      {
        group: "Forms",
        items: [
          "Client-side validation",
          "Honeypot spam field"
        ]
      },
      {
        group: "SEO & analytics",
        items: [
          "Meta description and Open Graph tags",
          "Per-page document titles"
        ]
      },
      {
        group: "Hosting & deploy",
        items: [
          "GitHub Pages",
          "gh-pages branch with a .nojekyll file"
        ]
      },
      {
        group: "Tooling",
        items: [
          "npm scripts",
          "Node script with ffmpeg for photo sizes",
          "Custom Vite plugin for hero preload"
        ]
      }
    ],
    architecture: {
      summary: "A single-page React app built by Vite into static files. Pages are chosen by a small hash router (for example #/services/gst-and-bas), so GitHub Pages can serve every route from one index.html. All text, contact details and photo choices come from one JSON file at build time.",
      flow: [
        {
          step: "Content",
          detail: "site.json holds the company, contact, team, services, FAQ, articles and photo choices."
        },
        {
          step: "Build",
          detail: "Vite bundles React, GSAP and the CSS, and a small plugin adds a preload for the home hero photo."
        },
        {
          step: "Deploy",
          detail: "The dist folder is pushed to the gh-pages branch and served by GitHub Pages."
        },
        {
          step: "Routing",
          detail: "A hash router reads the URL hash and renders the matching page, with a 404 fallback."
        },
        {
          step: "Motion",
          detail: "Lenis drives smooth scrolling and GSAP ScrollTrigger reveals headlines, photos and counters."
        },
        {
          step: "Enquiry",
          detail: "The form checks every field in the browser and blocks spam bots with a hidden honeypot field."
        }
      ],
      structure: [
        {
          path: "Home",
          purpose: "Hero, statement, stacked service cards, client groups and steps",
          count: 1
        },
        {
          path: "Services",
          purpose: "Overview of all services, then one page per service with what is included",
          count: 9
        },
        {
          path: "About, Team, Who we help",
          purpose: "The firm, its people and the three client groups",
          count: 3
        },
        {
          path: "Book, Contact, Thank you",
          purpose: "Booking calendar, enquiry form with map, and the confirmation page",
          count: 3
        },
        {
          path: "FAQ, Insights",
          purpose: "Common questions, an articles list and 3 articles",
          count: 5
        },
        {
          path: "Privacy, Terms, Credits, 404",
          purpose: "Legal pages, photo credits and the not-found page",
          count: 4
        }
      ]
    },
    metrics: [
      {
        value: "25",
        label: "pages, including a 404"
      },
      {
        value: "8",
        label: "service pages"
      },
      {
        value: "3",
        label: "articles"
      },
      {
        value: "7",
        label: "FAQ answers"
      },
      {
        value: "20",
        label: "photos, each in 4 sizes"
      }
    ],
    screenshots: [
      {
        file: "d01-home.webp",
        kind: "desktop",
        caption: "Home hero with a tax return progress card"
      },
      {
        file: "d02-statement.webp",
        kind: "desktop",
        caption: "Statement section with linked photo tiles"
      },
      {
        file: "d03-services.webp",
        kind: "desktop",
        caption: "Stacked service cards on the home page"
      },
      {
        file: "d04-glance.webp",
        kind: "desktop",
        caption: "At a glance: services, client groups and steps"
      },
      {
        file: "d05-service.webp",
        kind: "desktop",
        caption: "A service page: GST and BAS"
      },
      {
        file: "d06-book.webp",
        kind: "desktop",
        caption: "Booking calendar with a chosen slot and the enquiry form"
      },
      {
        file: "d07-menu.webp",
        kind: "desktop",
        caption: "Services mega menu"
      },
      {
        file: "m01-home.webp",
        kind: "mobile",
        caption: "Home hero on a phone"
      },
      {
        file: "m02-service.webp",
        kind: "mobile",
        caption: "What is included on a service page"
      },
      {
        file: "m03-menu.webp",
        kind: "mobile",
        caption: "Full-screen phone menu"
      }
    ]
  }
];

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const shot = (study: CaseStudy, file: string) => `/projects/${study.slug}/${file}`;
