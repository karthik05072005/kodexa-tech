export interface FAQ {
  question: string;
  answer: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
}

export interface ServiceData {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  heroTagline: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  intro: string[];
  features: ServiceFeature[];
  process: { step: string; description: string }[];
  pricing: {
    startingFrom: string;
    startingLabel: string;
    tiers: PricingTier[];
  };
  faqs: FAQ[];
}

export const services: ServiceData[] = [
  {
    slug: "web-development-bangalore",
    name: "Web Development",
    metaTitle: "Web Development Company in Bangalore, India | Kodexa Tech",
    metaDescription:
      "Top web development company in Bangalore, India. Custom websites, ecommerce stores, web apps with React, Next.js & SEO optimization. Fast delivery, affordable pricing. Get a free quote today.",
    keywords:
      "web development company in Bangalore, website development Bangalore, web development India, website design Bangalore, ecommerce website development Bangalore, React development company Bangalore, custom website development India, best web developers in Bangalore",
    heroTagline: "Web Development in Bangalore & Across India",
    heroTitle: "Web Development Company in",
    heroHighlight: "Bangalore, India",
    heroDescription:
      "Kodexa Tech builds high-performance, SEO-optimized websites, ecommerce platforms, and web applications for startups and businesses in Bangalore, Bengaluru, and across India. Modern stacks like React, Next.js, and Node.js — engineered for speed, search rankings, and conversions.",
    intro: [
      "Your website is your most important salesperson — it works 24/7, represents your brand, and converts visitors into customers. As a leading web development company in Bangalore, Kodexa Tech designs and develops websites that don't just look stunning, but rank on Google, load in under two seconds, and turn traffic into revenue.",
      "From single-page business websites to full-scale ecommerce marketplaces and SaaS platforms, our Bangalore-based team delivers custom web development services to clients across India — including Bengaluru, Mumbai, Delhi, Hyderabad, Chennai, and Pune — and internationally.",
      "Every website we build is mobile-responsive, SEO-ready, secured with SSL, and integrated with the tools your business runs on: WhatsApp, payment gateways like Razorpay and Stripe, CRMs, Google Analytics, and more.",
    ],
    features: [
      { title: "Custom Business Websites", description: "Bespoke, conversion-focused websites built with React, Next.js, or WordPress — tailored to your brand and business goals." },
      { title: "Ecommerce Development", description: "Shopify-grade online stores with payment gateways (Razorpay, Stripe, UPI), inventory sync, order tracking, GST invoicing, and COD support." },
      { title: "Web Applications & Portals", description: "Scalable web apps, customer portals, dashboards, and SaaS platforms built on modern, secure architecture." },
      { title: "SEO-First Development", description: "Technical SEO baked in: meta tags, structured data, sitemaps, Core Web Vitals optimization, and Google indexing setup." },
      { title: "Website Redesign", description: "Modernize outdated websites with fresh UI/UX, faster load times, better SEO, and updated technology." },
      { title: "Maintenance & Hosting", description: "Domain, hosting, SSL, deployment, and ongoing support — everything handled end to end." },
    ],
    process: [
      { step: "Discovery & Strategy", description: "We understand your business, audience, competitors, and goals to define the right website strategy." },
      { step: "Design & Prototype", description: "Modern UI/UX design with wireframes and prototypes you approve before a single line of code." },
      { step: "Development", description: "Clean, fast, SEO-optimized code using React, Next.js, Node.js, or WordPress — tested across all browsers and devices." },
      { step: "Launch & Optimize", description: "Deployment with SSL, analytics, Search Console indexing, and speed optimization. Then ongoing support." },
    ],
    pricing: {
      startingFrom: "₹15,000",
      startingLabel: "for a business website",
      tiers: [
        { name: "Business Website", price: "₹15,000 – ₹40,000", description: "Up to ~8 pages, mobile-responsive, SEO-ready, contact + WhatsApp integration, and an easy-to-edit CMS." },
        { name: "Ecommerce Store", price: "₹40,000 – ₹1,50,000", description: "Product catalog, Razorpay/UPI payments, order tracking, GST invoices, and inventory management." },
        { name: "Web App / SaaS", price: "Custom quote", description: "User accounts, dashboards, custom business logic, third-party integrations, and scalable cloud hosting." },
      ],
    },
    faqs: [
      { question: "How much does a website cost in Bangalore?", answer: "Website pricing depends on features, design complexity, integrations, and scalability. Basic business websites typically start from ₹15,000+, while custom platforms, portals, and advanced web apps may cost significantly more. We provide transparent, milestone-based quotes after understanding your requirements." },
      { question: "How long will the website take to build?", answer: "Simple websites may take 3–7 days, business websites 2–4 weeks, and advanced platforms or ecommerce systems several weeks to months depending on scope." },
      { question: "Will the website be mobile responsive?", answer: "Yes. All websites are optimized for mobile, tablet, and desktop devices to ensure a seamless experience across all screen sizes." },
      { question: "Can I update content myself later?", answer: "Yes. Admin panels and CMS systems can be provided so you can edit text, images, products, blogs, and other content without coding knowledge." },
      { question: "Will the website be SEO optimized?", answer: "Yes. Technical SEO such as meta tags, structured pages, schema markup, speed optimization, and mobile optimization are included in every build." },
      { question: "Will the website load fast?", answer: "Yes. Performance optimization techniques such as image optimization, caching, CDN usage, and efficient coding practices are implemented." },
      { question: "Can you redesign my old website?", answer: "Yes. Existing websites can be redesigned with modern UI/UX, improved performance, better SEO, and updated technologies." },
      { question: "Do you provide domain and hosting?", answer: "Yes. Domain registration, hosting setup, deployment, SSL, and server configuration assistance can be provided." },
      { question: "Which platform or technology do you use?", answer: "Depending on requirements, technologies such as React, Next.js, WordPress, Node.js, FastAPI, Firebase, and custom stacks are used." },
      { question: "Can you make my website similar to another website?", answer: "Yes. Inspiration-based designs can be created while ensuring originality, better branding, and improved functionality." },
      { question: "Will it work on all browsers?", answer: "Yes. Websites are tested across major browsers including Chrome, Edge, Safari, and Firefox." },
      { question: "Is SSL included?", answer: "Yes. SSL certificates are configured to ensure secure encrypted communication." },
      { question: "Will the website be secure?", answer: "Yes. Security best practices such as HTTPS, secure authentication, validation, rate limiting, and protected APIs are implemented." },
      { question: "Can you add multilingual support?", answer: "Yes. Websites can support multiple languages — including Kannada, Hindi, and English — based on business requirements." },
      { question: "Can I connect WhatsApp chat to my website?", answer: "Yes. WhatsApp chat widgets, automation systems, and API integrations can be added." },
      { question: "Can forms send leads to my email?", answer: "Yes. Form submissions can be connected to email systems, CRMs, databases, and notification systems." },
      { question: "Can the website collect customer inquiries?", answer: "Yes. Lead forms, inquiry systems, callback requests, and CRM integrations can be implemented." },
      { question: "Will Google index my website?", answer: "Yes. Websites are configured for indexing through proper SEO setup, sitemap generation, and Google Search Console submission." },
      { question: "Can you add analytics tracking?", answer: "Yes. Google Analytics, Meta Pixel, heatmaps, and custom tracking systems can be integrated." },
      { question: "Will my website rank on Google?", answer: "SEO-friendly development helps improve rankings, though long-term ranking also depends on content, competition, and marketing strategy. We build every site with the technical foundation needed to rank in Bangalore and across India." },
      { question: "What pages should a business website have?", answer: "Common pages include Home, About, Services, Portfolio, Testimonials, Contact, FAQs, Privacy Policy, and Blog." },
      { question: "Do I need a custom website or WordPress?", answer: "It depends on scalability and customization requirements. WordPress is suitable for simpler websites, while custom stacks like React and Next.js are better for advanced platforms." },
      { question: "Can you add appointment booking?", answer: "Yes. Scheduling systems, calendars, reminders, and booking workflows can be integrated." },
      { question: "Can customers make payments online?", answer: "Yes. Payment gateways such as Razorpay, Stripe, UPI, and PayPal can be integrated securely." },
      { question: "Can the website generate leads automatically?", answer: "Yes. Lead capture forms, AI chatbots, automations, and CRM integrations can help generate and organize leads." },
      { question: "Can you integrate CRM systems?", answer: "Yes. CRM platforms and custom CRM integrations can be connected seamlessly." },
      { question: "Can the website connect with social media?", answer: "Yes. Social media feeds, login systems, sharing tools, and integrations can be added." },
      { question: "Will the site support blogs?", answer: "Yes. Blog systems with SEO optimization and content management can be included." },
      { question: "Can I edit pricing and content later?", answer: "Yes. Editable dashboards and CMS panels can be provided for easy updates." },
      { question: "Do you provide content writing?", answer: "Yes. Website copy, SEO content, blogs, and marketing content assistance can be provided." },
      { question: "Can you build Shopify-like ecommerce stores?", answer: "Yes. Ecommerce platforms with advanced product management and scalable architecture can be developed." },
      { question: "Which payment gateways do you support?", answer: "Razorpay, Stripe, PayPal, UPI, Paytm, PhonePe, and custom payment integrations can be supported." },
      { question: "Can customers track orders?", answer: "Yes. Real-time order tracking systems can be integrated." },
      { question: "Can we add coupon and discount systems?", answer: "Yes. Discounts, promo codes, referral systems, and loyalty systems can be implemented." },
      { question: "Will inventory update automatically?", answer: "Yes. Inventory can sync automatically with orders, vendors, and stock systems." },
      { question: "Can you integrate shipping APIs?", answer: "Yes. Delivery and shipping providers can be integrated." },
      { question: "Will the website support Cash on Delivery (COD)?", answer: "Yes. Cash on Delivery workflows can be added." },
      { question: "Can multiple vendors sell products on my platform?", answer: "Yes. Multi-vendor marketplace systems can be developed." },
      { question: "Can customers login and signup?", answer: "Yes. Secure authentication systems can be implemented." },
      { question: "Can you add subscriptions and memberships?", answer: "Yes. Recurring subscriptions and membership systems can be integrated." },
      { question: "Can we recover abandoned carts?", answer: "Yes. Automated reminders and retargeting systems can be implemented." },
      { question: "Can you integrate GST invoices?", answer: "Yes. GST-compliant invoice systems can be integrated." },
      { question: "Can I manage products from mobile?", answer: "Yes. Admin dashboards are optimized for mobile access." },
    ],
  },
  {
    slug: "custom-software-development-bangalore",
    name: "Custom Software Development",
    metaTitle: "Custom Software Development Company in Bangalore, India | Kodexa Tech",
    metaDescription:
      "Custom software development company in Bangalore, India. Scalable business software, ERP, CRM, SaaS platforms & cloud solutions built with React, Node.js, Python & AWS. Get a free consultation.",
    keywords:
      "custom software development company in Bangalore, software development Bangalore, software company Bangalore, custom software India, SaaS development Bangalore, ERP development Bangalore, business software development India, enterprise software Bangalore",
    heroTagline: "Custom Software Development in Bangalore & India",
    heroTitle: "Custom Software Development Company in",
    heroHighlight: "Bangalore, India",
    heroDescription:
      "Kodexa Tech engineers scalable, secure, cloud-native business software — ERPs, CRMs, SaaS platforms, internal tools, and automation systems — for companies in Bangalore and across India. Built to eliminate manual work and grow with your business.",
    intro: [
      "Off-the-shelf software forces your business to adapt to its limitations. Custom software does the opposite — it's built around exactly how your business operates. As a trusted custom software development company in Bangalore, Kodexa Tech builds tailored business software that automates manual work, connects your tools, and scales as you grow.",
      "We develop everything from internal management systems and ERPs to customer-facing SaaS products, using modern technologies — React, Next.js, Node.js, Python, FastAPI, PostgreSQL, Firebase, AWS, and Docker — with security and scalability planned from day one.",
      "Whether you're a startup in Koramangala building an MVP, a manufacturer in Peenya digitizing operations, or an enterprise anywhere in India modernizing legacy systems, we deliver software that pays for itself in saved time and reduced operational cost.",
    ],
    features: [
      { title: "Business Process Software", description: "Custom ERPs, CRMs, inventory systems, and management tools built around your exact workflows." },
      { title: "SaaS Product Development", description: "Multi-tenant SaaS platforms with subscriptions, billing, dashboards, and scalable cloud architecture." },
      { title: "Cloud-Native Systems", description: "Deployed on AWS, Google Cloud, Azure, or Firebase with monitoring, backups, and disaster recovery." },
      { title: "API & System Integration", description: "Connect existing tools — accounting, CRM, WhatsApp, payment systems — into one unified workflow." },
      { title: "Legacy Migration", description: "Securely migrate old software, spreadsheets, and databases into modern, maintainable systems." },
      { title: "Enterprise Security", description: "Encryption, role-based access control, secure authentication (JWT/OAuth), rate limiting, and audit logs." },
    ],
    process: [
      { step: "Requirement Analysis", description: "Deep-dive into your operations to map workflows, pain points, and automation opportunities." },
      { step: "Architecture & Design", description: "Scalable system architecture, database design, and UI/UX prototypes — planned for future growth." },
      { step: "Agile Development", description: "Milestone-based development with weekly demos, transparent progress, and continuous testing." },
      { step: "Deploy, Train & Support", description: "Cloud deployment, team training, documentation, and long-term maintenance plans." },
    ],
    pricing: {
      startingFrom: "₹75,000",
      startingLabel: "for a focused internal tool",
      tiers: [
        { name: "Internal Tool / MVP", price: "₹75,000 – ₹2,00,000", description: "A single-workflow tool or MVP with an admin panel, role-based access, and core automations." },
        { name: "Business System (ERP / CRM)", price: "₹2,00,000+", description: "Multi-module, multi-user systems with integrations, dashboards, and reporting built around your operations." },
        { name: "SaaS Product", price: "Custom quote", description: "Multi-tenant architecture, subscription billing, and a scalable platform built for long-term growth." },
      ],
    },
    faqs: [
      { question: "Can you build custom software for my business?", answer: "Yes. Fully customized business software solutions can be developed based on your operational requirements — from internal tools to customer-facing platforms." },
      { question: "Which technologies do you use for software development?", answer: "Technologies may include React, Next.js, Node.js, FastAPI, Python, Firebase, PostgreSQL, MySQL, AWS, Docker, and AI frameworks — chosen based on your project's needs." },
      { question: "Can the software be scaled later?", answer: "Yes. Scalable architecture is planned from the beginning to support future growth in users, data, and features." },
      { question: "Will the software be cloud-based?", answer: "Yes. Cloud-native systems can be deployed on AWS, Azure, Google Cloud, or Firebase." },
      { question: "Can multiple employees use it together?", answer: "Yes. Multi-user systems with permissions and collaboration features can be implemented." },
      { question: "Is the software secure?", answer: "Yes. Security measures such as encryption, secure authentication, rate limiting, and role-based access control are implemented." },
      { question: "Will it work on mobile and desktop?", answer: "Yes. Systems can be optimized for all major devices and platforms." },
      { question: "Can it integrate with our existing tools?", answer: "Yes. APIs and third-party integrations can connect with your existing software ecosystem." },
      { question: "Can you migrate data from our old software?", answer: "Yes. Existing databases and systems can be migrated securely." },
      { question: "Can software automate our manual work?", answer: "Yes. Workflow automation can reduce repetitive manual tasks significantly — data entry, reporting, approvals, notifications, and more." },
      { question: "Will it support multiple user roles?", answer: "Yes. Admins, managers, employees, vendors, and customers can have separate permissions and dashboards." },
      { question: "Can we add features later?", answer: "Yes. Software is designed with modular architecture to support future upgrades and new modules." },
      { question: "Will we get admin dashboards?", answer: "Yes. Analytics dashboards and management panels are included." },
      { question: "Do you provide API integrations?", answer: "Yes. External APIs and custom integrations can be implemented." },
      { question: "Can the software work offline?", answer: "Offline functionality can be implemented depending on requirements." },
      { question: "Do you provide training for our team?", answer: "Yes. Documentation and onboarding sessions can be provided." },
      { question: "What if bugs occur after launch?", answer: "Support and maintenance services are available after deployment to fix issues quickly." },
      { question: "Is user data encrypted?", answer: "Yes. Sensitive data is encrypted both during transmission and storage wherever applicable." },
      { question: "Do you implement rate limiting and abuse protection?", answer: "Yes. Rate limiting and abuse protection mechanisms are implemented to prevent misuse and attacks." },
      { question: "Is there role-based access control?", answer: "Yes. Permission systems can restrict access based on user roles and privileges." },
      { question: "How do you prevent hacking?", answer: "Security practices such as authentication, encryption, validation, monitoring, and secure coding standards are followed." },
      { question: "Do you use secure authentication?", answer: "Yes. Secure authentication systems including JWT, OAuth, session protection, and password encryption can be implemented." },
      { question: "Is backup and disaster recovery included?", answer: "Backup systems and disaster recovery strategies can be configured based on project requirements." },
      { question: "Can the platform scale globally?", answer: "Yes. Cloud infrastructure and scalable architecture support global expansion." },
      { question: "What happens during server downtime?", answer: "Monitoring systems and recovery procedures help minimize downtime and restore services quickly." },
      { question: "Do you monitor performance?", answer: "Yes. Monitoring tools and analytics systems can track performance and uptime." },
      { question: "Are logs and analytics available?", answer: "Yes. Activity logs, analytics dashboards, and tracking systems can be integrated." },
      { question: "Is DDoS protection included?", answer: "Yes. Infrastructure-level protection and security configurations help reduce DDoS risks." },
      { question: "Do you follow GDPR and privacy standards?", answer: "Privacy and compliance practices can be implemented based on business requirements and target regions." },
    ],
  },
  {
    slug: "ai-automation-bangalore",
    name: "AI Automation",
    metaTitle: "AI Automation Company in Bangalore, India | Kodexa Tech",
    metaDescription:
      "AI automation services in Bangalore, India. Automate WhatsApp, customer support, lead qualification, reports & business workflows with AI. Cut costs, work 24/7. Free automation audit.",
    keywords:
      "AI automation company in Bangalore, AI automation services India, business automation Bangalore, WhatsApp automation Bangalore, workflow automation India, AI automation agency Bangalore, process automation company India, AI chatbot development Bangalore",
    heroTagline: "AI Automation in Bangalore & Across India",
    heroTitle: "AI Automation Company in",
    heroHighlight: "Bangalore, India",
    heroDescription:
      "Kodexa Tech builds AI automation systems that handle your repetitive work — customer support, WhatsApp replies, lead qualification, reporting, scheduling, and document processing — 24/7, without errors. For businesses in Bangalore, Bengaluru, and across India.",
    intro: [
      "Every hour your team spends on repetitive tasks is an hour not spent growing your business. AI automation changes that equation. As a leading AI automation company in Bangalore, Kodexa Tech designs intelligent systems that take over support chats, emails, lead handling, CRM updates, reporting, appointment booking, and document processing — automatically, around the clock.",
      "Our AI automation solutions integrate with the tools Indian businesses already use: WhatsApp Business API, Google Sheets and Excel, CRMs, ERPs, email, and your website. The result: faster responses, lower operational costs, zero missed leads, and a team free to focus on high-value work.",
      "From a clinic in Indiranagar automating appointment bookings to a D2C brand automating WhatsApp order updates across India — we build automation that delivers measurable ROI within weeks, not years.",
    ],
    features: [
      { title: "WhatsApp Automation", description: "Official WhatsApp Business API bots that answer FAQs instantly, collect leads, send invoices and follow-ups, handle orders, and escalate to humans when needed — in multiple languages." },
      { title: "Customer Support Automation", description: "AI chatbots and ticket-handling systems that resolve queries 24/7 and reduce support workload dramatically." },
      { title: "Lead Qualification & CRM Automation", description: "AI that captures, scores, and routes leads into your CRM automatically — so sales talks only to qualified prospects." },
      { title: "Reports & Data Automation", description: "Automatic report generation, Excel/spreadsheet processing, data extraction, and operational insights — delivered on schedule." },
      { title: "Email & Follow-up Automation", description: "AI-driven replies, reminders, follow-up sequences, and personalized communication at scale." },
      { title: "Workflow & Admin Automation", description: "Data entry, approvals, scheduling, notifications, and document handling — automated end to end with monitoring and alerts." },
    ],
    process: [
      { step: "Automation Audit", description: "We map your workflows and identify the highest-ROI tasks to automate first." },
      { step: "Design & Integration Plan", description: "Automation blueprint connecting your CRM, WhatsApp, email, spreadsheets, and internal tools." },
      { step: "Build & Test", description: "AI workflows built, trained on your data, and tested against real scenarios before going live." },
      { step: "Launch & Optimize", description: "Continuous monitoring and optimization — accuracy improves over time as the system learns." },
    ],
    pricing: {
      startingFrom: "₹25,000",
      startingLabel: "for a focused automation",
      tiers: [
        { name: "WhatsApp / Support Bot", price: "₹25,000 – ₹75,000", description: "Official WhatsApp Business API bot that answers FAQs, captures leads, and pushes them into your CRM." },
        { name: "Workflow Automation", price: "₹50,000+", description: "Multi-step automations connecting CRM, email, spreadsheets, and reporting to remove repetitive manual work." },
        { name: "Custom AI System", price: "Custom quote", description: "Bespoke automation trained on your data, with monitoring, human escalation, and continuous optimization." },
      ],
    },
    faqs: [
      { question: "Can AI automate my business tasks?", answer: "Yes. AI can automate repetitive workflows such as customer support, reporting, lead handling, scheduling, document processing, and operational tasks." },
      { question: "Which tasks can AI automate?", answer: "AI can automate support chats, emails, lead qualification, CRM updates, reporting, appointment booking, notifications, data extraction, and workflow approvals." },
      { question: "How much human work can AI reduce?", answer: "Depending on the workflow, AI automation can significantly reduce manual effort and improve operational efficiency — many businesses automate 40–70% of repetitive tasks." },
      { question: "Will AI replace my employees?", answer: "AI is primarily used to enhance productivity by handling repetitive tasks while employees focus on strategic work." },
      { question: "Can AI work 24/7?", answer: "Yes. AI systems can operate continuously without downtime — answering customers at midnight, on weekends, and during holidays." },
      { question: "How accurate is AI automation?", answer: "Accuracy depends on data quality, workflow design, and AI models used. Continuous optimization improves performance over time." },
      { question: "Can AI connect with my existing systems?", answer: "Yes. AI systems can integrate with CRMs, ERPs, websites, APIs, spreadsheets, and communication platforms." },
      { question: "Will AI automation save operational costs?", answer: "Yes. Automation reduces repetitive labor costs and improves workflow efficiency — most clients see ROI within the first few months." },
      { question: "Can AI automate WhatsApp replies?", answer: "Yes. AI-powered WhatsApp automation systems can handle support, lead qualification, and customer engagement instantly." },
      { question: "Can AI automate emails?", answer: "Yes. AI can send automated replies, follow-ups, reminders, and personalized communication." },
      { question: "Can AI generate reports automatically?", answer: "Yes. AI systems can create summaries, analytics reports, and operational insights automatically." },
      { question: "Can AI schedule meetings and appointments?", answer: "Yes. AI can automate appointment scheduling and calendar coordination." },
      { question: "Can AI automate customer support?", answer: "Yes. AI chatbots and agents can provide instant support and ticket handling." },
      { question: "Can AI automate lead qualification?", answer: "Yes. AI can analyze leads, filter qualified prospects, and prioritize sales opportunities." },
      { question: "Can AI process Excel files automatically?", answer: "Yes. AI workflows can analyze, clean, organize, and process spreadsheet data." },
      { question: "Can AI monitor workflows?", answer: "Yes. AI can track workflows, detect bottlenecks, and generate alerts." },
      { question: "Can AI automate repetitive admin tasks?", answer: "Yes. Administrative tasks such as data entry, reporting, notifications, and document handling can be automated." },
      { question: "How secure is AI automation?", answer: "Security measures such as encrypted storage, authentication, and protected APIs are implemented." },
      { question: "Can AI automation scale with business growth?", answer: "Yes. AI systems are designed to scale with increasing workload and user growth." },
      { question: "Can AI reply to WhatsApp messages automatically?", answer: "Yes. AI-powered systems can respond instantly to customer messages on WhatsApp." },
      { question: "Can AI answer FAQs instantly?", answer: "Yes. AI chatbots can answer frequently asked questions in real time." },
      { question: "Can WhatsApp bots collect leads?", answer: "Yes. Bots can collect customer details and push them into CRM systems automatically." },
      { question: "Can AI send follow-up messages?", answer: "Yes. Automated follow-up workflows can be configured." },
      { question: "Can bots support multiple languages?", answer: "Yes. Multi-language conversational support can be implemented — including English, Hindi, Kannada, and more." },
      { question: "Can AI escalate chats to humans?", answer: "Yes. Human takeover workflows can be integrated seamlessly." },
      { question: "Can AI send invoices or PDFs on WhatsApp?", answer: "Yes. AI systems can generate and send documents automatically." },
      { question: "Can WhatsApp bots handle orders?", answer: "Yes. Bots can support ordering, booking, and transactional workflows." },
      { question: "Can bots work with CRM systems?", answer: "Yes. WhatsApp systems can integrate with CRMs and databases." },
      { question: "Do you use the official WhatsApp Business API?", answer: "Yes. Official WhatsApp Business API integrations can be implemented." },
    ],
  },
  {
    slug: "ai-agents-bangalore",
    name: "AI Agents",
    metaTitle: "AI Agent Development Company in Bangalore, India | Kodexa Tech",
    metaDescription:
      "AI agent development in Bangalore, India. Autonomous AI agents for customer support, sales, voice calls & workflows. RAG, OpenAI, Claude, Gemini. Train AI on your business data. Free consultation.",
    keywords:
      "AI agent development company Bangalore, AI agents India, custom AI agent development, RAG development Bangalore, LLM development company India, AI voice agents Bangalore, autonomous AI agents India, AI agent development services Bangalore",
    heroTagline: "AI Agent Development in Bangalore & India",
    heroTitle: "AI Agent Development Company in",
    heroHighlight: "Bangalore, India",
    heroDescription:
      "Kodexa Tech builds autonomous AI agents that don't just chat — they act. Agents that handle support, qualify leads, book appointments, make voice calls, analyze data, and execute multi-step workflows, trained on your business data. Serving Bangalore and all of India.",
    intro: [
      "Chatbots answer questions. AI agents get work done. An AI agent understands a task, makes decisions, uses tools — your CRM, calendar, database, WhatsApp, email — and completes multi-step workflows autonomously. As a specialist AI agent development company in Bangalore, Kodexa Tech builds production-grade agents powered by leading LLMs like Claude, OpenAI GPT, and Gemini.",
      "Our agents are trained on your business data — documents, PDFs, websites, and databases — using Retrieval-Augmented Generation (RAG) with vector databases like Pinecone, ChromaDB, and FAISS, so they answer accurately about your business and stay grounded in facts, not hallucinations.",
      "From AI voice agents that handle inbound calls, to sales agents that qualify and follow up with leads, to operations agents that monitor workflows and generate reports — we build agents that work 24/7 for businesses in Bangalore, Bengaluru, and across India.",
    ],
    features: [
      { title: "Custom AI Agents", description: "Autonomous agents that understand tasks, make decisions, use tools, and execute multi-step workflows — built around your business processes." },
      { title: "RAG Knowledge Agents", description: "Agents trained on your PDFs, documents, websites, and databases using Retrieval-Augmented Generation for accurate, grounded answers." },
      { title: "AI Voice Agents", description: "Natural voice AI for inbound and outbound calls — appointment booking, support, lead follow-up, and surveys." },
      { title: "Sales & Lead Agents", description: "Agents that identify, qualify, score, and follow up with leads automatically — integrated with your CRM and WhatsApp." },
      { title: "Support Agents", description: "24/7 customer service agents with conversation memory, multi-language support, and human escalation." },
      { title: "Operations & HR Agents", description: "Agents that automate reports, monitor operations, handle HR workflows, onboarding, and internal queries." },
    ],
    process: [
      { step: "Use-Case Definition", description: "Identify the highest-impact agent use case — support, sales, voice, or operations." },
      { step: "Knowledge & Tooling", description: "Train the agent on your data (RAG) and connect the tools it needs: CRM, calendar, WhatsApp, APIs." },
      { step: "Build & Guardrails", description: "Agent development with validation layers, prompt engineering, and workflow restrictions to prevent hallucinations." },
      { step: "Deploy & Monitor", description: "Production deployment with continuous monitoring, memory, analytics, and improvement cycles." },
    ],
    pricing: {
      startingFrom: "₹50,000",
      startingLabel: "for a focused AI agent",
      tiers: [
        { name: "Support / FAQ Agent (RAG)", price: "₹50,000 – ₹1,25,000", description: "Agent trained on your documents and website, with multi-language support and human escalation." },
        { name: "Sales / Lead Agent", price: "₹75,000+", description: "Qualifies, scores, and follows up with leads automatically — integrated with your CRM and WhatsApp." },
        { name: "Voice / Custom Agent", price: "Custom quote", description: "Inbound/outbound voice agents and multi-step autonomous workflows that use your tools and data." },
      ],
    },
    faqs: [
      { question: "What is an AI agent?", answer: "An AI agent is an intelligent system capable of understanding tasks, making decisions, and performing actions autonomously — using tools like CRMs, calendars, databases, and APIs to complete work." },
      { question: "How is an AI agent different from a chatbot?", answer: "Chatbots mainly respond to conversations, while AI agents can execute tasks, use tools, access systems, and automate multi-step workflows autonomously." },
      { question: "Can AI agents make decisions autonomously?", answer: "Yes. AI agents can make rule-based or AI-driven decisions within defined workflows." },
      { question: "Can AI agents remember conversations?", answer: "Yes. Memory systems can maintain conversational context and historical interactions across sessions." },
      { question: "Can AI agents use external tools?", answer: "Yes. Agents can connect with APIs, CRMs, databases, and third-party platforms." },
      { question: "Can AI agents browse the internet?", answer: "Yes. Internet-enabled agents can retrieve real-time information if required." },
      { question: "Can AI agents execute workflows?", answer: "Yes. AI agents can automate multi-step workflows autonomously." },
      { question: "Can AI agents work with company data?", answer: "Yes. Agents can securely access and analyze internal business data." },
      { question: "Can AI agents be trained on our documents?", answer: "Yes. AI systems can be trained using PDFs, websites, databases, and internal documents." },
      { question: "Can AI agents support voice conversations?", answer: "Yes. Voice AI systems can support natural voice interactions for inbound and outbound calls." },
      { question: "Can AI agents handle customer support?", answer: "Yes. AI agents can provide automated customer service and ticket handling 24/7." },
      { question: "Can AI agents generate leads?", answer: "Yes. AI agents can identify, qualify, and organize leads automatically." },
      { question: "Can AI agents book appointments?", answer: "Yes. Scheduling workflows can be fully automated." },
      { question: "Can AI agents qualify sales leads?", answer: "Yes. AI can evaluate lead quality based on predefined criteria and behavior." },
      { question: "Can AI agents create reports?", answer: "Yes. AI-generated summaries, insights, and dashboards can be automated." },
      { question: "Can AI agents automate HR tasks?", answer: "Yes. Recruitment workflows, onboarding, attendance handling, and HR support can be automated." },
      { question: "Can AI agents analyze business data?", answer: "Yes. AI systems can identify patterns, generate insights, and support decision-making." },
      { question: "Can AI agents monitor operations?", answer: "Yes. Agents can track activities and generate alerts for anomalies or issues." },
      { question: "Can AI agents replace support teams?", answer: "AI agents can reduce support workload significantly while human teams handle complex situations." },
      { question: "Can AI agents work in multiple languages?", answer: "Yes. Multi-language support can be implemented — English, Hindi, Kannada, and more." },
      { question: "Can AI agents send emails automatically?", answer: "Yes. AI systems can automate communication workflows." },
      { question: "Can AI agents handle phone calls?", answer: "Yes. Voice AI systems can automate inbound and outbound calls." },
      { question: "Can AI agents integrate with WhatsApp?", answer: "Yes. WhatsApp AI integrations are fully supported." },
      { question: "Can AI agents connect to CRMs?", answer: "Yes. CRM integration allows agents to access and update customer data." },
      { question: "Can AI agents operate continuously?", answer: "Yes. AI agents can run continuously with monitoring systems." },
      { question: "Which LLMs do you use?", answer: "Depending on project requirements, models such as OpenAI GPT, Claude, Gemini, and open-source LLMs can be used." },
      { question: "OpenAI, Claude, or Gemini — which is best?", answer: "Model selection depends on performance, cost, capabilities, and project requirements. We benchmark models against your specific use case." },
      { question: "Do you use RAG architecture?", answer: "Yes. Retrieval-Augmented Generation (RAG) can be implemented for accurate knowledge retrieval from your business data." },
      { question: "Which vector database do you use?", answer: "Pinecone, Weaviate, ChromaDB, FAISS, and other vector databases may be used depending on scalability requirements." },
      { question: "Is conversation memory supported?", answer: "Yes. Conversational memory systems can maintain context across sessions." },
      { question: "How do you prevent AI hallucinations?", answer: "RAG systems, validation layers, prompt engineering, and workflow restrictions help reduce hallucinations and keep agents grounded in your real business data." },
    ],
  },
];

// Brand, location and pricing questions for the homepage — written to match how
// people (and AI answer engines) ask about a local company: "what / where / how much".
export const homeFaqs: FAQ[] = [
  { question: "What does Kodexa Tech do?", answer: "Kodexa Tech is a Bangalore-based technology company that builds websites, custom software, AI automation systems, and autonomous AI agents for startups and businesses across India." },
  { question: "Where is Kodexa Tech located?", answer: "Kodexa Tech is based in Bengaluru (Bangalore), Karnataka 560041, India, and serves clients across Bangalore, all of India, and remotely worldwide." },
  { question: "How do I contact Kodexa Tech?", answer: "You can WhatsApp or call +91 90355 21614, or email karthik5kashyapks@gmail.com. We offer a free consultation and usually respond within a few hours." },
  { question: "How much does a website cost in Bangalore?", answer: "Basic business websites typically start from around ₹15,000, while ecommerce stores, web apps, and custom software are quoted based on scope. We provide a transparent, milestone-based quote after a free requirements discussion." },
  { question: "Does Kodexa Tech work with clients outside Bangalore?", answer: "Yes. While we are headquartered in Bangalore, we deliver web development, software, and AI projects to clients across India — including Mumbai, Delhi, Hyderabad, Chennai, and Pune — and internationally, working fully remotely." },
  { question: "What services does Kodexa Tech offer?", answer: "Four core services: web and ecommerce development, custom software development (ERP, CRM, SaaS), AI automation (including WhatsApp automation), and AI agent development trained on your business data." },
  { question: "Is the first consultation free?", answer: "Yes. The initial consultation and project quote are completely free. Share your requirements over WhatsApp, call, or the contact form and we'll respond with a plan and pricing." },
  { question: "How quickly can Kodexa Tech start my project?", answer: "Timelines depend on current availability and scope. Simple websites can begin within days; larger software and AI projects start after a short scoping discussion. Contact us for current availability." },
];

export const generalFaqs: FAQ[] = [
  { question: "Do you provide AMC and support plans?", answer: "Yes. Ongoing maintenance and support plans can be provided after deployment." },
  { question: "What happens after project completion?", answer: "Post-launch support, monitoring, updates, and maintenance services are available." },
  { question: "How many revisions are included?", answer: "Revision limits depend on the project agreement and selected package." },
  { question: "Do you provide dedicated developers?", answer: "Yes. Dedicated developers or teams can be assigned for projects." },
  { question: "Will there be a project manager?", answer: "Yes. Project coordination and communication support can be provided." },
  { question: "Can work start immediately?", answer: "Project timelines depend on current availability and project scope — contact us for current availability." },
  { question: "Do you work with startups?", answer: "Yes. Startup MVPs, SaaS platforms, and scalable systems are supported." },
  { question: "Can you sign an NDA?", answer: "Yes. Non-disclosure agreements can be signed before project discussions." },
  { question: "What payment structure do you follow?", answer: "Payments are usually milestone-based depending on project phases and deliverables." },
  { question: "Do you offer milestone-based payments?", answer: "Yes. Projects are commonly divided into milestones for transparency and progress tracking." },
  { question: "Do you offer refunds?", answer: "Refund policies depend on project stage, work completed, and agreement terms." },
  { question: "Can we see progress weekly?", answer: "Yes. Regular updates, demos, and progress reports can be shared." },
  { question: "Do you provide documentation?", answer: "Yes. Technical and operational documentation can be provided." },
  { question: "Can you maintain the project long-term?", answer: "Yes. Long-term support and feature enhancement services are available." },
  { question: "Can you provide a dedicated team later?", answer: "Team expansion and dedicated resource support can be arranged based on requirements." },
  { question: "Why should we choose Kodexa Tech?", answer: "The focus is on scalable architecture, modern technologies, transparent communication, and long-term business value." },
  { question: "What makes your solutions different?", answer: "Solutions are customized, scalable, AI-ready, performance-focused, and built around business goals rather than generic templates." },
  { question: "Have you worked in our industry before?", answer: "Industry-specific experience varies by project, and solutions are adapted based on operational requirements." },
  { question: "What ROI can we expect?", answer: "ROI depends on automation level, operational efficiency improvements, lead generation, and business growth impact." },
  { question: "How fast can we launch?", answer: "MVPs and rapid deployment models can help launch projects faster depending on complexity." },
  { question: "Can you reduce our operational costs?", answer: "Automation and optimized workflows can significantly reduce repetitive operational expenses." },
  { question: "Will this increase our sales?", answer: "Improved user experience, automation, faster support, and better lead handling can contribute to higher conversions and sales." },
  { question: "How future-proof is your architecture?", answer: "Modern scalable architecture ensures flexibility for future upgrades and integrations." },
  { question: "Can the platform evolve with AI trends?", answer: "Yes. AI-ready architecture allows future AI integrations and upgrades." },
  { question: "How quickly can features be added?", answer: "Modular architecture enables efficient feature expansion." },
  { question: "Why are your prices higher or lower than others?", answer: "Pricing depends on project quality, scalability, architecture, security, and long-term support provided." },
  { question: "What happens if the project scope changes?", answer: "Scope changes are handled transparently through revised timelines and agreements." },
  { question: "How transparent is development?", answer: "Regular communication, milestone tracking, demos, and progress reporting ensure transparency throughout development." },
];
