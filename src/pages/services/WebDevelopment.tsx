import ServicePage from "@/components/ServicePage";
import { services } from "@/data/serviceData";

const WebDevelopment = () => (
  <ServicePage service={services.find((s) => s.slug === "web-development-bangalore")!} />
);

export default WebDevelopment;
