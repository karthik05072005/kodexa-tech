import { useParams } from "react-router-dom";
import IndustryPage from "@/components/IndustryPage";
import NotFound from "@/pages/NotFound";
import { getIndustry } from "@/data/industryData";

const IndustryRoute = () => {
  const { slug } = useParams<{ slug: string }>();
  const industry = slug ? getIndustry(slug) : undefined;

  if (!industry) return <NotFound />;
  return <IndustryPage industry={industry} />;
};

export default IndustryRoute;
