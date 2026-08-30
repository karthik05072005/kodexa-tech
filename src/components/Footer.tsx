import { motion } from "framer-motion";
import { Linkedin, Instagram, MessageCircle, MapPin } from "lucide-react";

const footerLinks = {
  navigation: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Team", href: "/team" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Web Development", href: "/services/web-development-bangalore" },
    { name: "Custom Software Development", href: "/services/custom-software-development-bangalore" },
    { name: "AI Automation", href: "/services/ai-automation-bangalore" },
    { name: "AI Agents", href: "/services/ai-agents-bangalore" },
  ],
  industries: [
    { name: "Healthcare & Clinics", href: "/industries/healthcare-bangalore" },
    { name: "Real Estate", href: "/industries/real-estate-bangalore" },
    { name: "Ecommerce & D2C", href: "/industries/ecommerce-bangalore" },
    { name: "Restaurants & Cafés", href: "/industries/restaurants-bangalore" },
    { name: "Education & Coaching", href: "/industries/education-bangalore" },
    { name: "Manufacturing & MSMEs", href: "/industries/manufacturing-bangalore" },
    { name: "Finance & Fintech", href: "/industries/finance-fintech-bangalore" },
    { name: "Logistics & Retail", href: "/industries/logistics-retail-bangalore" },
  ],
  contact: [
    { name: "karthik5kashyapks@gmail.com", href: "mailto:karthik5kashyapks@gmail.com" },
    { name: "+91 90355 21614", href: "tel:+919035521614" },
    { name: "+91 63625 94342", href: "tel:+916362594342" },
  ],
};

const socialLinks = [
  { icon: MessageCircle, href: "https://wa.me/919035521614", label: "WhatsApp" },
  { icon: Instagram, href: "https://www.instagram.com/kodexa_tech/", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/karthik-kashyap-830803280", label: "LinkedIn" },
];

const Footer = () => {
  return (
    <footer className="footer-glass pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl overflow-hidden shadow-glow-sm">
                  <img
                    src="/android-chrome-192x192.png"
                    alt="Kodexa Tech logo"
                    width={40}
                    height={40}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-display font-bold text-xl text-foreground">
                  Kodexa Tech
                </span>
              </div>
              <p className="text-muted-foreground text-sm max-w-xs mb-4">
                Web development, custom software, AI automation, and AI agents
                for businesses in Bangalore and across India.
              </p>
              <p className="text-muted-foreground text-sm max-w-xs mb-6 flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                Bengaluru, Karnataka 560041, India
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-display font-semibold mb-4">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-display font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Industries Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <h4 className="font-display font-semibold mb-4">Industries</h4>
            <ul className="space-y-3">
              {footerLinks.industries.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              {footerLinks.contact.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 border-t border-border/30 text-center"
        >
          <p className="text-muted-foreground text-sm">
            © 2026 Kodexa Tech. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
