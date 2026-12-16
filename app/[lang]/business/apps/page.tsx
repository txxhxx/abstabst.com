import { BusinessOfferPage, offerMetadata } from "@/components/business-offer-page";

export const generateMetadata = () => offerMetadata("apps");

export default function Page() {
  return <BusinessOfferPage slug="apps" />;
}
