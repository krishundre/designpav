import ServicePage from "@/components/ServicePage";
import { serviceMetadata, servicePages } from "@/lib/service-pages";

export const metadata = serviceMetadata(servicePages.productDesign);

export default function ProductDesignPage() {
  return <ServicePage service={servicePages.productDesign} />;
}
