// Saara content ek hi jagah — yahin badlo, poori website update ho jayegi.

export const COMPANY = {
  name: "BIMFROX",
  tagline: "Digital studio from Surat",
  phones: ["+91 8401809966", "+91 8401801069"],
  email: "bimfrox@gmail.com",
  whatsapp: "https://wa.me/918401809966",
  address: "UG 144, 1st Floor, Four Point, Vesu, Surat, Gujarat 395007",
  mapUrl: "https://maps.google.com/maps?q=UG%20144%2C%20Four%20Point%2C%20Vesu%2C%20Surat%2C%20Gujarat%20395007&z=16&output=embed",
  mainSite: "https://www.bimfrox.com",
  googleReviews: "https://www.google.com/maps/place/Bimfrox/@21.121859,72.8399224,17z",
  socials: {
    linkedin: "https://linkedin.com/company/bimfrox",
    instagram: "https://instagram.com/bimfrox",
  },
};

// Contact form isi backend par jaata hai (bimfrox.com wala). Naye domain ko backend ke ORIGIN mein add karna zaroori hai.
export const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://bimfrox.vercel.app/api";

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
];

export const STATS = [
  { value: 100, suffix: "+", label: "Projects delivered" },
  { value: 20, suffix: "+", label: "Industries served" },
  { value: 4.9, suffix: "/5", label: "Google rating", decimals: 1 },
  { value: 24, suffix: "h", label: "Support response" },
];

export const SERVICES = [
  { icon: "globe", title: "Web Development", text: "Fast, SEO-ready business websites, web apps and portals with admin panels — built on React, Next.js and Node.", tags: ["React", "Next.js", "Node.js"], span: "lg:col-span-2" },
  { icon: "phone", title: "Mobile Apps", text: "Android & iOS apps with a single codebase — smooth, secure and ready for the Play Store and App Store.", tags: ["Flutter", "React Native", "Kotlin"] },
  { icon: "cloud", title: "SaaS Products", text: "Multi-tenant platforms, dashboards and subscription products — from MVP to scale.", tags: ["MERN", "AWS", "Firebase"] },
  { icon: "monitor", title: "Desktop Applications", text: "Billing, inventory and management software that runs reliably on Windows, even offline.", tags: ["Electron", "Windows"] },
  { icon: "pen", title: "UI / UX Design", text: "Research-led interfaces, design systems and prototypes that users understand in seconds.", tags: ["Figma", "Prototyping"] },
  { icon: "trend", title: "SEO & Digital Marketing", text: "Rank on Google, run ads that convert and track every lead with analytics.", tags: ["SEO", "Ads", "Analytics"], span: "sm:col-span-2 lg:col-span-3" },
];

export const CATEGORIES = ["All", "Web Development", "Mobile App", "UI/UX Design"];

export const PROJECTS = [
  { name: "Fuffy", label: "Dog social & dating platform", text: "A social discovery experience for dogs and pet parents — profiles, matching, playdates and community in one place.", cats: ["Web Development", "Mobile App"], image: "/projects/Fuffy.webp", url: "https://fuffy.io/", tags: ["Website", "iOS + Android"], featured: true },
  { name: "TyreShifter", label: "Garage & mechanic platform", text: "Garage workflows, vehicle servicing and mechanic bookings on a single, easy-to-use platform.", cats: ["Web Development", "Mobile App"], image: "/projects/TyreShifter.webp", url: "", tags: ["Website", "App"] },
  { name: "Xi-Juan", label: "Dating & social matching", text: "A modern dating and social matching product with smart discovery and real-time chat.", cats: ["Web Development", "Mobile App"], image: "/projects/xi-juan.webp", url: "", tags: ["Website", "App"] },
  { name: "Transport Me", label: "Transport booking platform", text: "An efficient transport service booking platform for seamless vehicle management and tracking.", cats: ["Web Development", "Mobile App"], image: "/projects/transport-me.webp", url: "", tags: ["Web app", "App"] },
  { name: "PSHIRES", label: "Manpower & staffing services", text: "A corporate website for workforce and staffing solutions with clear service journeys and lead capture.", cats: ["Web Development"], image: "/projects/PSHIRES.webp", url: "https://www.pshires.com/", tags: ["Corporate site"] },
  { name: "CORE Computer & CCTV", label: "Computer repair & security", text: "A service-led website for computer repair, PC builds and CCTV security solutions.", cats: ["Web Development"], image: "/projects/core-computer.webp", url: "https://www.corecomputercctv.in/", tags: ["Business site"] },
  { name: "Samrudh Infrastructure", label: "Engineering & construction", text: "A professional digital presence for engineering and construction services.", cats: ["Web Development"], image: "/projects/Samrudh.webp", url: "https://www.samrudhinfrastructure.com/", tags: ["Corporate site"] },
  { name: "Shankh Finance", label: "Loan consultancy & EMI calculator", text: "A finance website with loan information, enquiry forms and a built-in EMI calculator.", cats: ["Web Development"], image: "/projects/shankh-finance.webp", url: "https://www.shankhfinance.com/", tags: ["Website", "Calculator"] },
  { name: "SS Surveillance", label: "CCTV installation & monitoring", text: "A responsive website for CCTV installation, surveillance and monitoring services.", cats: ["Web Development"], image: "/projects/ss-surveillance.webp", url: "https://www.sssurveillance.com/", tags: ["Business site"] },
  { name: "Valley Pani", label: "Premium bottled water brand", text: "A premium bottled water brand website that blends modern design with brand storytelling.", cats: ["Web Development", "UI/UX Design"], image: "/projects/valley-pani.webp", url: "https://www.valleypani.com/", tags: ["Brand site", "UI/UX"] },
  { name: "Salom Pizza", label: "Online pizza ordering", text: "A modern, responsive pizza ordering website with smooth animations and effortless checkout.", cats: ["Web Development", "UI/UX Design"], image: "/projects/salom-pizza.webp", url: "https://goodguyrahuls.github.io/pizza.hub/", tags: ["Ordering", "UI/UX"] },
  { name: "Namo Bharat", label: "National initiatives portal", text: "A dedicated site highlighting national initiatives, projects and events with a clean, accessible interface.", cats: ["Web Development"], image: "/projects/namo-bharat.webp", url: "https://goodguyrahuls.github.io/Namobharat/index.html", tags: ["Portal"] },
  { name: "ME", label: "Personal portfolio website", text: "A personal portfolio website showcasing creative design, skills and professional work.", cats: ["Web Development", "UI/UX Design"], image: "/projects/me.webp", url: "https://me-78nx.onrender.com", tags: ["Portfolio", "UI/UX"] },
];

export const PROCESS = [
  { n: "01", title: "Discover", text: "We learn your business, users and goals, then agree on scope, timeline and a clear quote." },
  { n: "02", title: "Design", text: "Wireframes and polished UI on your brand — you review and approve before we write code." },
  { n: "03", title: "Build", text: "Clean, scalable development with regular demos so you always see real progress." },
  { n: "04", title: "Test", text: "Cross-device, performance and security checks so launch day has no surprises." },
  { n: "05", title: "Launch & Support", text: "Deployment, store publishing and ongoing support to keep you growing." },
];

export const TECH = [
  { name: "React", icon: "react" }, { name: "Next.js", icon: "nextjs" }, { name: "Node.js", icon: "node" },
  { name: "Express", icon: "express" }, { name: "MongoDB", icon: "mongodb" }, { name: "MySQL", icon: "mysql" },
  { name: "Tailwind", icon: "tailwind" }, { name: "JavaScript", icon: "javascript" }, { name: "HTML5", icon: "html5" },
  { name: "CSS3", icon: "css3" }, { name: "Bootstrap", icon: "bootstrap" }, { name: "Flutter", icon: "flutter" },
  { name: "Kotlin", icon: "kotlin" }, { name: "Swift", icon: "swift" }, { name: "Firebase", icon: "firebase" }, { name: "AWS", icon: "aws" },
];

export const CLIENTS = [
  "kabira-group", "kanha-dairy", "pshires", "cellvibe", "core-computer", "daksh", "eye-vision", "maa-bhawani",
  "pia-kids-dream", "purvanchal", "shankh-finance", "ss-surveillance", "valley-pani", "yardair", "purv-sarpanch",
];

export const FOUNDERS = [
  {
    name: "Rahul Chaurasiya",
    role: "Founder & CEO",
    linkedin: "https://www.linkedin.com/in/rahul-chaursiya/",
    instagram: "https://www.instagram.com/rahul._officials",
  },
  {
    name: "Rishabh",
    role: "Co-Founder",
  },
];

export const FOUNDER_TEXT =
  "BIMFROX was founded by Rahul Chaurasiya — a passionate innovator from a small town — with a mission to empower Tier 2 & Tier 3 businesses with growth-focused digital solutions. Today Rahul and co-founder Rishabh lead the team together, bringing local talent and businesses into the digital spotlight.";

export const WHY = [
  "Transparent pricing — a clear quote before we start",
  "Senior developers on every project, no hand-offs",
  "Regular demos and direct WhatsApp access to the team",
  "Mobile-first, SEO-ready and secure by default",
  "Post-launch support so you're never on your own",
];

// Google reviews (asli reviewer ke naam ke saath)
export const REVIEWS = [
  { name: "Mehul Enterprise", when: "a year ago", text: "BIMFROX did an outstanding job designing our website! The design is modern, professional, and perfectly matches our brand. Their service is top-notch, very responsive, and they truly understand client needs. Highly recommended for anyone looking for high-quality web development services" },
  { name: "Valley Pani", when: "a year ago", text: "Working with BIMFROX was an excellent experience. They understood our needs well, delivered on time, and maintained smooth communication. Their professional design and development services truly supported our business growth. I highly recommend their team" },
  { name: "A.M FINANCE", when: "a year ago", text: "Absolutely love our new website made by BIMFROX! Looks amazing, works perfectly, and the whole process was smooth. The team is super friendly and helpful. Totally worth it" },
  { name: "samrudh Infrastructure", when: "10 months ago", text: "Their website service is very good and I also enjoyed working with them and I also found their service very good so thank you Bimfrox" },
  { name: "Bhai Bhai", when: "a year ago", text: "This company's website seems to be much better bimfrox" },
  { name: "Purvasarpanch", when: "7 months ago", text: "Bimfrox besr websites provide and good services" },
];

export const PLANS = [
  {
    name: "Starter Web + App", price: "₹50,000", note: "+ 18% GST • one-time", tag: "Website + Android app",
    features: ["Responsive business website", "Android app", "Enquiry form with admin panel", "WhatsApp & call integration", "Basic SEO setup", "Hosting & deployment setup", "Play Store publishing support", "1 month post-launch support"],
  },
  {
    name: "Growth Web + App", price: "₹1,00,000", note: "+ 18% GST • one-time", tag: "Website + Android & iOS app", popular: true,
    features: ["Dynamic website with admin panel", "Android + iOS app", "User login, registration & profiles", "Push notifications", "Payment gateway (UPI / Cards)", "Admin dashboard with reports", "Advanced SEO + Google Analytics", "3 months post-launch support"],
  },
  {
    name: "Custom", price: "Let's talk", note: "Priced as per your requirements", tag: "Built around your business",
    features: ["Marketplace / multi-vendor platforms", "SaaS & subscription products", "Custom backend & API integrations", "Desktop applications", "Dedicated team & roadmap"],
  },
];

export const FAQS = [
  { q: "How much does a website or app cost?", a: "Websites start from ₹8,999 and Web + App packages start from ₹50,000 + 18% GST. Final pricing depends on your requirements — we share a clear quote before any work starts." },
  { q: "How long does a project take?", a: "A business website typically takes 1–3 weeks. Mobile apps and SaaS products take 6–12 weeks depending on features. We agree on a timeline up front." },
  { q: "Will I own the source code?", a: "Yes. On final payment you receive the full source code, admin access and all design files." },
  { q: "Do you provide support after launch?", a: "Yes — every package includes post-launch support, and we offer maintenance plans for ongoing updates, security and hosting." },
  { q: "Do you work with clients outside Surat or India?", a: "Absolutely. We work remotely with clients across India and abroad (for example our USA project, Fuffy) using video calls, WhatsApp and shared project boards." },
  { q: "Can you redesign or fix my existing website?", a: "Yes. We audit your current site, then redesign, speed it up or add features without starting from scratch where possible." },
];

export const SERVICE_OPTIONS = ["Website", "Mobile App", "SaaS Product", "Desktop Application", "UI/UX Design", "SEO / Digital Marketing", "Not sure yet"];
