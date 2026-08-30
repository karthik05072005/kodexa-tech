import ServicePage from "@/components/ServicePage";
import { services } from "@/data/serviceData";

const SoftwareDevelopment = () => (
  <ServicePage service={services.find((s) => s.slug === "custom-software-development-bangalore")!} />
);

export default SoftwareDevelopment;
