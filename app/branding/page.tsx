import ServicePage from "@/components/ServicePage";
import { serviceMetadata, servicePages } from "@/lib/service-pages";

export const metadata = serviceMetadata(servicePages.branding);

export default function BrandingPage() {
  return <ServicePage service={servicePages.branding} />;
}
