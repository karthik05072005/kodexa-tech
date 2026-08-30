import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title="About Kodexa Tech | Technology Company in Bangalore, India"
        description="Kodexa Tech is a technology company based in Bangalore, India, building websites, custom software, AI automation, and AI agents for businesses across India."
        keywords="about Kodexa Tech, technology company Bangalore, software company India, AI company Bangalore"
        canonicalPath="/about"
        jsonLd={[]}
      />
      <Navbar />
      <About />
      <Footer />
    </div>
  );
};

export default AboutPage;
