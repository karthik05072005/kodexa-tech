import { FAQ } from "./serviceData";

export interface IndustryData {
  slug: string;
  industry: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  heroTagline: string;
  h1: string;
  heroHighlight: string;
  heroDescription: string;
  intro: string[];
  challenges: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  outcomes: string[];
  faqs: FAQ[];
  relatedServiceSlugs: string[];
}

export const industries: IndustryData[] = [
  {
    slug: "healthcare-bangalore",
    industry: "Healthcare & Clinics",
    metaTitle: "Software & AI for Healthcare & Clinics in Bangalore | Kodexa Tech",
    metaDescription:
      "Appointment booking systems, WhatsApp automation, and clinic management software for hospitals, clinics, and doctors in Bangalore. Reduce no-shows and front-desk load. Free consultation.",
    keywords:
      "clinic management software Bangalore, hospital appointment booking system India, healthcare automation Bangalore, doctor website development Bangalore, WhatsApp appointment booking clinic, patient management software India",
    heroTagline: "Healthcare & Clinics — Bangalore & India",
    h1: "Software & AI for Healthcare & Clinics in",
    heroHighlight: "Bangalore",
    heroDescription:
      "Kodexa Tech helps clinics, hospitals, diagnostic labs, and individual doctors in Bangalore cut no-shows, automate appointment booking on WhatsApp, and free up their front desk — so staff spend time on patients, not paperwork.",
    intro: [
      "Healthcare practices in Bangalore lose hours every day to missed calls, manual appointment books, and patients asking the same questions over and over. Every unanswered call after hours is a patient who books with another clinic.",
      "We build appointment booking systems, patient WhatsApp automation, and clinic management software that handle the repetitive work around the clock — while keeping patient data secure and your team focused on care.",
    ],
    challenges: [
      { title: "Missed & after-hours calls", description: "Patients call to book when your front desk is busy or closed — and book elsewhere when no one answers." },
      { title: "High no-show rates", description: "Manual reminder calls are inconsistent, so patients forget appointments and slots go empty." },
      { title: "Front-desk overload", description: "Staff spend the day answering the same questions about timings, location, fees, and reports." },
      { title: "Scattered patient records", description: "Appointments, histories, and billing live across registers, WhatsApp, and spreadsheets." },
    ],
    solutions: [
      { title: "WhatsApp Appointment Booking", description: "Patients book, reschedule, and confirm appointments on WhatsApp 24/7 using the official WhatsApp Business API — no app to download." },
      { title: "Automated Reminders", description: "Automatic appointment reminders and follow-ups that measurably cut no-shows and fill empty slots." },
      { title: "Clinic Management Software", description: "A single system for patient records, appointments, billing, and reports — accessible securely from desktop and mobile." },
      { title: "AI Front-Desk Agent", description: "An AI assistant that answers timings, location, services, and fee questions instantly in English, Hindi, and Kannada — and escalates to your team when needed." },
      { title: "Reports & Prescriptions on WhatsApp", description: "Send lab reports, prescriptions, and invoices automatically to patients on WhatsApp." },
      { title: "Doctor & Clinic Websites", description: "Fast, SEO-optimized websites with doctor profiles, services, and booking — so patients find you on Google." },
    ],
    outcomes: [
      "Fewer no-shows and more filled appointment slots",
      "A front desk that's no longer buried in repetitive calls",
      "24/7 booking and answers, even after closing time",
      "Patient data organized, secure, and easy to access",
    ],
    faqs: [
      { question: "Can patients book appointments without downloading an app?", answer: "Yes. Patients book directly on WhatsApp or your website — no app required. This dramatically increases booking completion compared to apps." },
      { question: "Will it reduce patient no-shows?", answer: "Yes. Automated reminders and easy rescheduling on WhatsApp consistently reduce no-shows compared to manual reminder calls, which are often skipped when staff are busy." },
      { question: "Is patient data kept secure and private?", answer: "Yes. We implement encryption, secure authentication, role-based access, and access logs so only authorized staff can view patient information." },
      { question: "Can it support Kannada and Hindi?", answer: "Yes. WhatsApp automation and AI assistants can respond in English, Hindi, Kannada, and other languages based on your patients' preferences." },
      { question: "Can it work alongside our existing clinic software?", answer: "Yes. We can integrate with many existing systems via APIs, or build a tailored system if your current tools are limiting you." },
      { question: "How much does clinic software or automation cost in Bangalore?", answer: "It depends on scope — a focused WhatsApp booking automation costs far less than a full clinic management system. We provide a transparent, milestone-based quote after a free consultation." },
    ],
    relatedServiceSlugs: ["ai-automation-bangalore", "custom-software-development-bangalore", "ai-agents-bangalore"],
  },
  {
    slug: "real-estate-bangalore",
    industry: "Real Estate",
    metaTitle: "Software & AI for Real Estate in Bangalore | Kodexa Tech",
    metaDescription:
      "Property websites, AI lead-qualification agents, and CRM automation for real estate businesses and builders in Bangalore. Respond to every lead in seconds, 24/7. Free consultation.",
    keywords:
      "real estate website development Bangalore, real estate CRM automation India, AI lead qualification real estate, property listing website Bangalore, real estate chatbot India, builder website Bangalore",
    heroTagline: "Real Estate — Bangalore & India",
    h1: "Software & AI for Real Estate in",
    heroHighlight: "Bangalore",
    heroDescription:
      "Kodexa Tech builds property websites, AI lead-qualification agents, and CRM automation that respond to every enquiry in seconds — so Bangalore real estate businesses and builders stop losing hot leads to slow follow-up.",
    intro: [
      "In real estate, the first business to respond usually wins the deal. But enquiries arrive at all hours from portals, ads, and WhatsApp — and by the time an agent follows up, the buyer has already spoken to three competitors.",
      "We build systems that capture every lead, qualify it instantly with AI, and follow up automatically — so your sales team spends time only on serious, ready-to-visit buyers.",
    ],
    challenges: [
      { title: "Leads go cold fast", description: "Enquiries come in at night and on weekends, and a delayed reply means the buyer has moved on." },
      { title: "Time wasted on unqualified leads", description: "Agents spend hours on enquiries with the wrong budget, location, or timeline." },
      { title: "Scattered listings & enquiries", description: "Leads live across portals, spreadsheets, and phones with no single source of truth." },
      { title: "Inconsistent follow-up", description: "Manual follow-up is forgotten, so warm leads slip through the cracks." },
    ],
    solutions: [
      { title: "AI Lead-Qualification Agent", description: "An AI agent that replies to every enquiry within seconds, 24/7 — asking about budget, location, and timeline, then routing qualified buyers to your team." },
      { title: "Property Listing Websites", description: "Fast, SEO-optimized websites with property search, filters, photo galleries, and enquiry forms that rank on Google." },
      { title: "WhatsApp Follow-up Automation", description: "Automatic, personalized follow-up sequences on WhatsApp that keep leads warm until they're ready to visit." },
      { title: "CRM Automation", description: "Every lead captured, scored, and organized automatically — with reminders so nothing is forgotten." },
      { title: "Site-Visit Scheduling", description: "Automated booking and reminders for site visits, reducing missed appointments." },
    ],
    outcomes: [
      "Every lead answered in seconds, day or night",
      "Sales agents focused only on qualified buyers",
      "No more leads lost to slow or forgotten follow-up",
      "A clear pipeline of where every buyer stands",
    ],
    faqs: [
      { question: "Can the system respond to leads instantly?", answer: "Yes. An AI agent replies to enquiries from your website, ads, and WhatsApp within seconds, 24/7 — qualifying the lead before a human ever picks up the phone." },
      { question: "Can it qualify leads by budget and location?", answer: "Yes. The AI agent asks the right questions and scores leads on budget, preferred location, and timeline, so your team only follows up with serious buyers." },
      { question: "Can it integrate with property portals and our CRM?", answer: "Yes. We can connect leads from portals and ad campaigns into a unified CRM, and integrate with many existing tools via APIs." },
      { question: "Can it follow up automatically on WhatsApp?", answer: "Yes. Personalized WhatsApp follow-up sequences keep leads engaged until they're ready for a site visit, without manual effort." },
      { question: "How much does a real estate website or automation cost?", answer: "It depends on whether you need a listing website, a lead agent, CRM automation, or all three. We provide a transparent, milestone-based quote after a free consultation." },
    ],
    relatedServiceSlugs: ["ai-agents-bangalore", "web-development-bangalore", "ai-automation-bangalore"],
  },
  {
    slug: "ecommerce-bangalore",
    industry: "Ecommerce & D2C",
    metaTitle: "Ecommerce & D2C Website Development in Bangalore | Kodexa Tech",
    metaDescription:
      "High-converting ecommerce stores with Razorpay/UPI/COD, WhatsApp order automation, and abandoned-cart recovery for D2C brands in Bangalore and India. Free consultation.",
    keywords:
      "ecommerce website development Bangalore, D2C website development India, online store development Bangalore, WhatsApp order automation ecommerce, abandoned cart recovery India, Shopify alternative custom store Bangalore",
    heroTagline: "Ecommerce & D2C — Bangalore & India",
    h1: "Ecommerce & D2C Stores Built to Convert in",
    heroHighlight: "Bangalore",
    heroDescription:
      "Kodexa Tech builds fast, high-converting ecommerce stores with Razorpay, UPI, and COD, plus WhatsApp order automation and abandoned-cart recovery — so Bangalore D2C brands turn more visitors into paying customers.",
    intro: [
      "For a D2C brand, every slow-loading page and every clunky checkout is lost revenue. And once an order is placed, customers expect instant updates — not silence until delivery.",
      "We build ecommerce stores engineered for speed and conversion, then automate the work around them: order updates on WhatsApp, abandoned-cart recovery, and support — so you sell more and spend less time on operations.",
    ],
    challenges: [
      { title: "Cart abandonment", description: "Most shoppers add to cart and leave — without recovery, that revenue is gone for good." },
      { title: "Slow stores lose sales", description: "Every extra second of load time drops conversions, especially on mobile." },
      { title: "Manual order updates", description: "Customers flood your inbox asking 'where is my order?' when updates aren't automated." },
      { title: "COD & returns overhead", description: "Cash on delivery and returns create operational chaos without the right systems." },
    ],
    solutions: [
      { title: "High-Converting Stores", description: "Fast, mobile-first ecommerce stores with Razorpay, UPI, COD, GST invoicing, and a smooth one-page checkout." },
      { title: "WhatsApp Order Automation", description: "Automatic order confirmations, shipping updates, and delivery notifications on WhatsApp — fewer support queries, happier customers." },
      { title: "Abandoned-Cart Recovery", description: "Automated reminders that bring back shoppers who left items in their cart, recovering lost revenue." },
      { title: "AI Support Bot", description: "An AI bot that answers product, order, and return questions 24/7 and reduces your support workload." },
      { title: "Inventory & Order Sync", description: "Real-time inventory, order management, and integrations with shipping providers." },
    ],
    outcomes: [
      "More visitors converted into paying customers",
      "Recovered revenue from abandoned carts",
      "Far fewer 'where is my order?' messages",
      "Operations that scale without more manual work",
    ],
    faqs: [
      { question: "Should I use Shopify or a custom store?", answer: "Shopify suits simpler stores; a custom store gives you full control over checkout, performance, integrations, and cost at scale. We help you choose based on your catalog size and growth plans, and can build either." },
      { question: "Which payment options can you add?", answer: "Razorpay, UPI, cards, wallets, Paytm, PhonePe, and Cash on Delivery (COD), with GST-compliant invoicing." },
      { question: "Can you send order updates on WhatsApp?", answer: "Yes. Order confirmations, shipping, and delivery updates are sent automatically on WhatsApp using the official Business API, which cuts support queries significantly." },
      { question: "Can you recover abandoned carts?", answer: "Yes. Automated WhatsApp and email reminders bring back shoppers who didn't complete checkout, recovering revenue that would otherwise be lost." },
      { question: "How much does an ecommerce store cost in Bangalore?", answer: "Business stores start from around ₹40,000 depending on features, with marketplaces and custom platforms quoted on scope. We provide a transparent quote after a free consultation." },
    ],
    relatedServiceSlugs: ["web-development-bangalore", "ai-automation-bangalore"],
  },
  {
    slug: "restaurants-bangalore",
    industry: "Restaurants & Cafés",
    metaTitle: "Websites & WhatsApp Ordering for Restaurants in Bangalore | Kodexa Tech",
    metaDescription:
      "Own-branded ordering websites, WhatsApp ordering bots, and table-booking systems for restaurants and cafés in Bangalore. Cut aggregator commissions and own your customers. Free consultation.",
    keywords:
      "restaurant website development Bangalore, WhatsApp ordering system restaurant, online food ordering website Bangalore, table booking system India, restaurant automation Bangalore, reduce Swiggy Zomato commission",
    heroTagline: "Restaurants & Cafés — Bangalore & India",
    h1: "Websites & WhatsApp Ordering for Restaurants in",
    heroHighlight: "Bangalore",
    heroDescription:
      "Kodexa Tech builds own-branded ordering websites, WhatsApp ordering bots, and table-booking systems for Bangalore restaurants and cafés — so you take direct orders, cut aggregator commissions, and actually own your customer relationships.",
    intro: [
      "Swiggy and Zomato bring orders, but they also take hefty commissions and keep your customer data. Every order through an aggregator is a customer you can't directly reach again.",
      "We help restaurants and cafés in Bangalore set up their own ordering channels — website and WhatsApp — so repeat customers order directly, you keep more margin, and you build a database you actually own.",
    ],
    challenges: [
      { title: "High aggregator commissions", description: "Swiggy and Zomato can take 20–30% per order, eating into already-thin margins." },
      { title: "No direct customer relationship", description: "Aggregators own your customer data, so you can't bring repeat customers back yourself." },
      { title: "Manual phone orders & bookings", description: "Phone orders and table bookings during rush hour are chaotic and error-prone." },
      { title: "Weak online presence", description: "Without a proper website, customers can't find your menu, timings, or location on Google." },
    ],
    solutions: [
      { title: "Own-Branded Ordering Website", description: "A fast website where customers browse your menu and order directly with online payment — no aggregator commission." },
      { title: "WhatsApp Ordering Bot", description: "Customers place orders and get confirmations on WhatsApp automatically, with orders routed straight to your kitchen." },
      { title: "Table Reservation System", description: "Online table booking with automatic confirmations and reminders that reduce no-shows." },
      { title: "Digital Menu & QR", description: "QR-code digital menus that are instantly updatable — no reprinting when prices change." },
      { title: "Loyalty & Repeat Marketing", description: "Build a customer database and send offers on WhatsApp to bring diners back." },
    ],
    outcomes: [
      "More direct orders and higher margin per order",
      "A customer database you own and can market to",
      "Smooth orders and bookings, even during rush hour",
      "A strong presence when customers search on Google",
    ],
    faqs: [
      { question: "Can I take orders without paying Swiggy/Zomato commission?", answer: "Yes. We set up your own ordering website and WhatsApp ordering so repeat customers order directly from you, with no per-order aggregator commission — you keep far more of each sale." },
      { question: "Can customers order through WhatsApp?", answer: "Yes. A WhatsApp ordering bot lets customers browse your menu, place orders, and get confirmations automatically, with orders sent straight to your team." },
      { question: "Can you add online table booking?", answer: "Yes. Customers book tables online and receive automatic confirmations and reminders, reducing no-shows." },
      { question: "Can the menu be updated easily?", answer: "Yes. Digital and QR menus update instantly from a dashboard — no reprinting when items or prices change." },
      { question: "How much does a restaurant website cost in Bangalore?", answer: "A menu and ordering website starts from a modest, transparent price depending on features like payments and WhatsApp ordering. We quote after a free consultation." },
    ],
    relatedServiceSlugs: ["web-development-bangalore", "ai-automation-bangalore"],
  },
  {
    slug: "education-bangalore",
    industry: "Education & Coaching",
    metaTitle: "Software & Websites for Education & Coaching in Bangalore | Kodexa Tech",
    metaDescription:
      "Course platforms, admission portals, student enquiry AI agents, and fee-reminder automation for schools, colleges, and coaching institutes in Bangalore. Free consultation.",
    keywords:
      "education website development Bangalore, coaching institute software India, admission management system Bangalore, student enquiry chatbot, LMS development Bangalore, course portal development India",
    heroTagline: "Education & Coaching — Bangalore & India",
    h1: "Software & Websites for Education & Coaching in",
    heroHighlight: "Bangalore",
    heroDescription:
      "Kodexa Tech builds course platforms, admission portals, and student enquiry AI agents for schools, colleges, and coaching institutes in Bangalore — so no admission enquiry goes unanswered and fee follow-ups run themselves.",
    intro: [
      "For coaching institutes and schools, admissions season is won by whoever answers parents and students fastest. But enquiries pile up over phone, WhatsApp, and forms — and many never get a reply.",
      "We build systems that capture and answer every enquiry, automate fee reminders, and give students a smooth online experience — so your team focuses on teaching, not chasing.",
    ],
    challenges: [
      { title: "Unanswered admission enquiries", description: "Enquiries arrive faster than staff can respond, and prospective students enroll elsewhere." },
      { title: "Manual fee follow-ups", description: "Chasing pending fees by phone is time-consuming and inconsistent." },
      { title: "Scattered student communication", description: "Notices and updates spread across WhatsApp groups, calls, and notice boards." },
      { title: "Weak online presence", description: "Without a proper website and course pages, institutes are invisible on Google." },
    ],
    solutions: [
      { title: "Admission & Course Websites", description: "SEO-optimized websites with course pages, faculty, results, and enquiry forms that rank and convert." },
      { title: "Student Enquiry AI Agent", description: "An AI agent that answers course, fee, and admission questions instantly, 24/7, and captures enquiry details automatically." },
      { title: "Fee Reminder Automation", description: "Automatic fee reminders and receipts on WhatsApp that reduce pending dues without manual chasing." },
      { title: "Course / Learning Portals", description: "Student portals and LMS platforms for content, assignments, schedules, and progress tracking." },
      { title: "WhatsApp Broadcasts", description: "Send announcements, schedules, and results to students and parents instantly." },
    ],
    outcomes: [
      "Every admission enquiry captured and answered",
      "Fees collected faster with automated reminders",
      "Clear, instant communication with students and parents",
      "Higher visibility when students search courses online",
    ],
    faqs: [
      { question: "Can it answer admission enquiries automatically?", answer: "Yes. An AI agent answers course, fee, and admission questions 24/7 and captures every enquiry's details so your counsellors can follow up with warm leads." },
      { question: "Can you automate fee reminders?", answer: "Yes. Automatic fee reminders and digital receipts on WhatsApp reduce pending dues and save staff from manual follow-up calls." },
      { question: "Can you build an online course or student portal?", answer: "Yes. We build learning portals and LMS platforms for content, assignments, schedules, attendance, and progress tracking." },
      { question: "Can you send updates to parents and students?", answer: "Yes. WhatsApp broadcasts deliver announcements, schedules, and results instantly to students and parents." },
      { question: "How much does education software cost in Bangalore?", answer: "It ranges from a focused website or enquiry bot to a full student portal. We provide a transparent, milestone-based quote after a free consultation." },
    ],
    relatedServiceSlugs: ["web-development-bangalore", "custom-software-development-bangalore", "ai-agents-bangalore"],
  },
  {
    slug: "manufacturing-bangalore",
    industry: "Manufacturing & MSMEs",
    metaTitle: "Custom ERP & Software for Manufacturing & MSMEs in Bangalore | Kodexa Tech",
    metaDescription:
      "Custom ERP, inventory, production tracking, and GST invoicing software for manufacturers and MSMEs in Bangalore and Peenya. Move off spreadsheets. Free consultation.",
    keywords:
      "manufacturing ERP software Bangalore, custom ERP development India, inventory management software Bangalore, production tracking software, MSME software Bangalore, GST invoicing software India",
    heroTagline: "Manufacturing & MSMEs — Bangalore & India",
    h1: "Custom ERP & Software for Manufacturing in",
    heroHighlight: "Bangalore",
    heroDescription:
      "Kodexa Tech builds custom ERP, inventory, and production-tracking software for manufacturers and MSMEs in Bangalore, Peenya, and across India — so you move off scattered spreadsheets and get real visibility into operations.",
    intro: [
      "Most growing manufacturers and MSMEs run on a patchwork of spreadsheets, registers, and disconnected tools. The result is no real-time visibility into stock, production, or orders — and costly errors that only surface too late.",
      "We build custom software shaped around how your factory actually operates: inventory, production, orders, and invoicing in one place, accessible from the shop floor and the office.",
    ],
    challenges: [
      { title: "Spreadsheet sprawl", description: "Critical data lives in disconnected Excel files that don't talk to each other and break as you grow." },
      { title: "No inventory visibility", description: "Stock-outs and overstocking happen because there's no real-time view of materials and finished goods." },
      { title: "Manual production tracking", description: "Production status is tracked on paper, so delays and bottlenecks are hard to spot." },
      { title: "Manual GST invoicing", description: "Invoicing and compliance done by hand is slow and error-prone." },
    ],
    solutions: [
      { title: "Custom ERP Systems", description: "An ERP built around your workflows — inventory, production, orders, purchasing, and reporting in one connected system." },
      { title: "Inventory & Stock Management", description: "Real-time stock tracking across materials and finished goods, with low-stock alerts and reorder workflows." },
      { title: "Production Tracking", description: "Track jobs and production stages so bottlenecks and delays are visible before they cost you." },
      { title: "GST Invoicing & Billing", description: "GST-compliant invoicing, billing, and reporting generated automatically." },
      { title: "Vendor & Order Management", description: "Manage suppliers, purchase orders, and customer orders in one place with clear dashboards." },
    ],
    outcomes: [
      "Real-time visibility into stock and production",
      "Fewer costly errors and stock-outs",
      "Faster, GST-compliant invoicing",
      "One connected system instead of scattered spreadsheets",
    ],
    faqs: [
      { question: "Can you move us off spreadsheets and Tally?", answer: "Yes. We migrate your existing data from spreadsheets and tools into a connected custom system, and can integrate with accounting software where useful." },
      { question: "Can the software track inventory in real time?", answer: "Yes. Stock levels for raw materials and finished goods update in real time, with low-stock alerts and reorder workflows to prevent stock-outs." },
      { question: "Can it handle GST invoicing?", answer: "Yes. GST-compliant invoices, billing, and reports are generated automatically, reducing manual effort and errors." },
      { question: "Can it support multiple locations or units?", answer: "Yes. Multi-location inventory, production, and user roles can be built in as you scale." },
      { question: "How much does custom ERP software cost in Bangalore?", answer: "Custom software typically starts from around ₹75,000 for a focused tool, with full ERPs quoted on scope. We provide a transparent, milestone-based quote after a free consultation." },
    ],
    relatedServiceSlugs: ["custom-software-development-bangalore", "ai-automation-bangalore"],
  },
  {
    slug: "finance-fintech-bangalore",
    industry: "Finance & Fintech",
    metaTitle: "Software & AI for Finance & Fintech in Bangalore | Kodexa Tech",
    metaDescription:
      "Secure SaaS platforms, customer onboarding automation, and AI agents for fintech, lending, and accounting businesses in Bangalore and India. Free consultation.",
    keywords:
      "fintech software development Bangalore, finance SaaS development India, customer onboarding automation, lending software Bangalore, accounting software development India, secure financial platform Bangalore",
    heroTagline: "Finance & Fintech — Bangalore & India",
    h1: "Software & AI for Finance & Fintech in",
    heroHighlight: "Bangalore",
    heroDescription:
      "Kodexa Tech builds secure SaaS platforms, customer onboarding automation, and AI support agents for fintech, lending, and accounting businesses in Bangalore — engineered with security and compliance in mind from day one.",
    intro: [
      "In finance, trust is the product. Customers expect fast, secure onboarding and instant answers — while you're under pressure to control fraud, stay compliant, and keep costs down.",
      "We build secure platforms and automations that streamline onboarding, support, and reporting, with encryption, access control, and audit logs built in from the start.",
    ],
    challenges: [
      { title: "Slow manual onboarding", description: "Manual KYC and onboarding steps frustrate customers and cause drop-offs." },
      { title: "Data security pressure", description: "Financial data demands strong security, encryption, and access control — getting it wrong is costly." },
      { title: "High support volume", description: "Repetitive customer questions about balances, status, and processes overload support teams." },
      { title: "Manual reporting", description: "Compiling reports and reconciliations by hand is slow and error-prone." },
    ],
    solutions: [
      { title: "Secure SaaS Platforms", description: "Cloud-native financial platforms built with encryption, role-based access, secure authentication, and audit logs." },
      { title: "Customer Onboarding Automation", description: "Streamlined onboarding and document collection workflows that reduce drop-offs and manual effort." },
      { title: "AI Support Agents", description: "AI agents that answer account, status, and process questions 24/7 and escalate sensitive cases to your team." },
      { title: "Dashboards & Reporting", description: "Automated dashboards and reports for operations, compliance, and decision-making." },
      { title: "Lending & Accounting Tools", description: "Custom tools for lending workflows, accounting, reconciliation, and customer management." },
    ],
    outcomes: [
      "Faster onboarding with fewer drop-offs",
      "Security and access control built in from day one",
      "Lower support load through AI assistance",
      "Reports and reconciliation generated automatically",
    ],
    faqs: [
      { question: "How do you keep financial data secure?", answer: "We implement encryption in transit and at rest, secure authentication (JWT/OAuth), role-based access control, rate limiting, and audit logs, following secure-coding best practices throughout." },
      { question: "Can you automate customer onboarding and KYC steps?", answer: "Yes. We build streamlined onboarding and document-collection workflows that reduce manual effort and drop-offs, integrating with verification services where required." },
      { question: "Can AI agents handle finance customer support safely?", answer: "Yes. AI agents handle routine questions 24/7 and are configured with guardrails to escalate sensitive or complex cases to your team." },
      { question: "Can it integrate with our existing systems?", answer: "Yes. We integrate with existing platforms, payment systems, and data sources via secure APIs." },
      { question: "How much does fintech software cost in Bangalore?", answer: "It depends on scope and security requirements. We provide a transparent, milestone-based quote after a free consultation and scoping discussion." },
    ],
    relatedServiceSlugs: ["custom-software-development-bangalore", "ai-agents-bangalore", "ai-automation-bangalore"],
  },
  {
    slug: "logistics-retail-bangalore",
    industry: "Logistics & Retail",
    metaTitle: "Software & Automation for Logistics & Retail in Bangalore | Kodexa Tech",
    metaDescription:
      "Order and delivery management software, delivery tracking, WhatsApp updates, and multi-location inventory for logistics and retail businesses in Bangalore. Free consultation.",
    keywords:
      "logistics software development Bangalore, retail management software India, order management system Bangalore, delivery tracking software, inventory management retail India, WhatsApp delivery updates",
    heroTagline: "Logistics & Retail — Bangalore & India",
    h1: "Software & Automation for Logistics & Retail in",
    heroHighlight: "Bangalore",
    heroDescription:
      "Kodexa Tech builds order and delivery management software, delivery tracking, and inventory systems for logistics and retail businesses in Bangalore — so orders, stock, and deliveries stay accurate and customers stay informed.",
    intro: [
      "Logistics and retail run on accuracy and speed. But manual order tracking, stock errors, and constant 'where is my order?' calls drain time and erode customer trust.",
      "We build systems that keep orders, inventory, and deliveries in sync, and automate customer updates — so your operations scale without the chaos.",
    ],
    challenges: [
      { title: "Manual order & delivery tracking", description: "Tracking orders and deliveries on paper or spreadsheets leads to errors and delays." },
      { title: "Stock inaccuracies", description: "Inventory drifts out of sync across locations, causing stock-outs and lost sales." },
      { title: "'Where is my order?' calls", description: "Customers flood support with status questions when updates aren't automated." },
      { title: "Disconnected channels", description: "Online, in-store, and phone orders live in separate systems with no single view." },
    ],
    solutions: [
      { title: "Order Management Software", description: "A single system to capture, track, and fulfill orders across channels with clear status at every step." },
      { title: "Delivery Tracking", description: "Real-time delivery tracking and proof of delivery, with integrations to shipping and courier providers." },
      { title: "WhatsApp Status Updates", description: "Automatic order and delivery updates on WhatsApp that cut 'where is my order?' queries." },
      { title: "Multi-Location Inventory", description: "Real-time stock across stores and warehouses, with alerts and reorder workflows." },
      { title: "POS & Channel Integration", description: "Connect online, in-store, and phone orders into one unified, accurate system." },
    ],
    outcomes: [
      "Accurate orders, stock, and deliveries in one system",
      "Far fewer status calls thanks to automated updates",
      "Real-time inventory across every location",
      "Operations that scale without added chaos",
    ],
    faqs: [
      { question: "Can customers track their deliveries?", answer: "Yes. We build real-time delivery tracking with automatic WhatsApp updates, so customers always know their order status without calling support." },
      { question: "Can it manage inventory across multiple locations?", answer: "Yes. Stock is tracked in real time across stores and warehouses, with low-stock alerts and reorder workflows to prevent stock-outs." },
      { question: "Can it send order updates on WhatsApp?", answer: "Yes. Order confirmations and delivery updates are sent automatically on WhatsApp, significantly reducing status enquiries." },
      { question: "Can it connect our online and in-store orders?", answer: "Yes. We unify online, in-store, and phone orders into one system, and integrate with POS and courier providers via APIs." },
      { question: "How much does logistics or retail software cost in Bangalore?", answer: "It depends on scope — from a focused order tracker to a full management system. We provide a transparent, milestone-based quote after a free consultation." },
    ],
    relatedServiceSlugs: ["custom-software-development-bangalore", "ai-automation-bangalore"],
  },
];

export const getIndustry = (slug: string): IndustryData | undefined =>
  industries.find((i) => i.slug === slug);
