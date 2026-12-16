import { BusinessOfferPage, offerMetadata } from "@/components/business-offer-page";

export const generateMetadata = () => offerMetadata("ai-setup");

export default function Page() {
  return <BusinessOfferPage slug="ai-setup" />;
}
