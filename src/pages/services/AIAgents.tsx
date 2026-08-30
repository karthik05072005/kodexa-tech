import ServicePage from "@/components/ServicePage";
import { services } from "@/data/serviceData";

const AIAgents = () => (
  <ServicePage service={services.find((s) => s.slug === "ai-agents-bangalore")!} />
);

export default AIAgents;
