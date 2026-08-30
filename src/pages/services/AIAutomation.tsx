import ServicePage from "@/components/ServicePage";
import { services } from "@/data/serviceData";

const AIAutomation = () => (
  <ServicePage service={services.find((s) => s.slug === "ai-automation-bangalore")!} />
);

export default AIAutomation;
