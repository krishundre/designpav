import ServicePage from "@/components/ServicePage";
import { serviceMetadata, servicePages } from "@/lib/service-pages";

export const metadata = serviceMetadata(servicePages.webDesign);

export default function WebDesignPage() {
  return <ServicePage service={servicePages.webDesign} />;
}
