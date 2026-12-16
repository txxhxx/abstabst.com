import { BusinessOfferPage, offerMetadata } from "@/components/business-offer-page";

export const generateMetadata = () => offerMetadata("app-rescue");

export default function Page() {
  return <BusinessOfferPage slug="app-rescue" />;
}
