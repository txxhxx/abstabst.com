import { BusinessOfferPage, offerMetadata } from "@/components/business-offer-page";

export const generateMetadata = () => offerMetadata("web-services");

export default function Page() {
  return <BusinessOfferPage slug="web-services" />;
}
