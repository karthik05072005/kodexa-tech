import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title="Contact Kodexa Tech | Web Development & AI Company in Bangalore, India"
        description="Contact Kodexa Tech in Bangalore for web development, custom software, AI automation, and AI agents. WhatsApp +91 90355 21614 — free consultation, response within hours."
        keywords="contact web development company Bangalore, hire developers Bangalore India, AI company contact Bangalore"
        canonicalPath="/contact"
        jsonLd={[]}
      />
      <Navbar />
      <div className="pt-20">
        <Contact />
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
