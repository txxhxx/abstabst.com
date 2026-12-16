import { BusinessOfferPage, offerMetadata } from "@/components/business-offer-page";

export const generateMetadata = () => offerMetadata("websites");

export default function Page() {
  return <BusinessOfferPage slug="websites" />;
}
