import Navbar from "@/components/Navbar";
import Team from "@/components/Team";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const TeamPage = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title="Our Team | Kodexa Tech — Web Development & AI Experts in Bangalore"
        description="Meet the Kodexa Tech leadership team — engineers and builders delivering web development, custom software, and AI solutions from Bangalore, India."
        keywords="Kodexa Tech team, web developers Bangalore, AI engineers Bangalore"
        canonicalPath="/team"
        jsonLd={[]}
      />
      <Navbar />
      <Team />
      <Footer />
    </div>
  );
};

export default TeamPage;
