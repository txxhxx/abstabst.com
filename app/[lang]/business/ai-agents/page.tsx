import { BusinessOfferPage, offerMetadata } from "@/components/business-offer-page";

export const generateMetadata = () => offerMetadata("ai-agents");

export default function Page() {
  return <BusinessOfferPage slug="ai-agents" />;
}
