import { motion } from "framer-motion";
import { useState } from "react";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { trackContact } from "@/lib/track";

const projectTypes = [
  "Web Development",
  "Ecommerce Website",
  "Custom Software",
  "AI Automation / WhatsApp Automation",
  "AI Agents / Chatbots",
  "Other",
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    projectType: "",
    description: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (errors[e.target.id]) {
      setErrors({ ...errors, [e.target.id]: "" });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name";
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number";
    } else if (!/^[+\d\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (!formData.projectType) newErrors.projectType = "Please select what you need";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message =
      `Hello Kodexa Tech,%0A%0A` +
      `Name: ${encodeURIComponent(formData.name)}%0A` +
      `Phone: ${encodeURIComponent(formData.phone)}%0A` +
      `Looking for: ${encodeURIComponent(formData.projectType)}%0A` +
      (formData.description
        ? `Details: ${encodeURIComponent(formData.description)}`
        : "");

    trackContact("form", "contact-page");
    window.open(`https://wa.me/919035521614?text=${message}`, "_blank");
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/8 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Get a Free <span className="gradient-text">Consultation</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Tell us what you need in 30 seconds — we'll reach out within a few hours with a
            clear plan and quote.
          </p>
        </motion.div>

        {/* Quick contact options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-12"
        >
          <a
            href="https://wa.me/919035521614?text=Hi%20Kodexa%20Tech%2C%20I%27m%20interested%20in%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContact("whatsapp", "contact-page")}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] font-medium hover:bg-[#25D366]/20 transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Directly
          </a>
          <a
            href="tel:+919035521614"
            onClick={() => trackContact("phone", "contact-page")}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg glass-card border border-white/10 text-foreground font-medium hover:border-purple-500/50 transition-all duration-300"
          >
            <Phone className="w-4 h-4 text-purple-400" /> Call +91 90355 21614
          </a>
          <a
            href="mailto:karthik5kashyapks@gmail.com"
            onClick={() => trackContact("email", "contact-page")}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg glass-card border border-white/10 text-foreground font-medium hover:border-purple-500/50 transition-all duration-300"
          >
            <Mail className="w-4 h-4 text-purple-400" /> Email Us
          </a>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="contact-card max-w-3xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                Your Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleInputChange}
                autoComplete="name"
                className={`w-full px-4 py-3 rounded-lg border bg-white/5 text-white focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all ${
                  errors.name ? "border-red-400" : "border-white/10"
                }`}
              />
              {errors.name && <p className="mt-1.5 text-sm text-red-400">{errors.name}</p>}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
                Phone / WhatsApp Number <span className="text-red-400">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={handleInputChange}
                autoComplete="tel"
                placeholder="+91"
                className={`w-full px-4 py-3 rounded-lg border bg-white/5 text-white focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all ${
                  errors.phone ? "border-red-400" : "border-white/10"
                }`}
              />
              {errors.phone && <p className="mt-1.5 text-sm text-red-400">{errors.phone}</p>}
            </div>
          </div>

          {/* Project Type */}
          <div className="mt-6">
            <label htmlFor="projectType" className="block text-sm font-medium text-white mb-2">
              What do you need? <span className="text-red-400">*</span>
            </label>
            <select
              id="projectType"
              value={formData.projectType}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 rounded-lg border bg-gray-900/90 text-white focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all ${
                errors.projectType ? "border-red-400" : "border-white/10"
              }`}
              style={{ backgroundColor: "rgba(20, 20, 35, 0.9)" }}
            >
              <option value="" style={{ backgroundColor: "#111118", color: "white" }}>
                Select a service
              </option>
              {projectTypes.map((type) => (
                <option key={type} value={type} style={{ backgroundColor: "#111118", color: "white" }}>
                  {type}
                </option>
              ))}
            </select>
            {errors.projectType && (
              <p className="mt-1.5 text-sm text-red-400">{errors.projectType}</p>
            )}
          </div>

          {/* Optional details */}
          <div className="mt-6">
            <label htmlFor="description" className="block text-sm font-medium text-white mb-2">
              Anything else? <span className="text-muted-foreground text-xs">(optional)</span>
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              placeholder="e.g. I need a website for my clinic in Bangalore"
              className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/20 transition-all resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="mt-8 text-center">
            <button
              type="submit"
              className="whatsapp-btn inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-full hover:from-purple-700 hover:to-purple-600 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <MessageCircle className="w-5 h-5" /> Send via WhatsApp →
            </button>

            <p className="mt-4 text-sm text-muted-foreground">
              Opens WhatsApp with your details pre-filled. No WhatsApp? Use the call or email
              buttons above. We respond within a few hours on business days.
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
