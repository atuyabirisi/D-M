import { Navigate, useParams } from "react-router-dom";

import DestinationHero from "../components/destinations/details/DestinationHero";
import DestinationOverview from "../components/destinations/details/DestinationOverview";
import DestinationAttractions from "../components/destinations/details/DestinationAttractions";
import DestinationItinerary from "../components/destinations/details/DestinationItinerary";
import DestinationGallery from "../components/destinations/details/DestinationGallery";
import DestinationInquiryForm from "../components/destinations/details/DestinationInquiryForm";
import DestinationClosing from "../components/destinations/details/DestinationClosing";
import DestinationInclusions from "../components/destinations/details/DestinationInclusions";

import destinations from "../data/destinations";

function DestinationDetails() {
  const { slug } = useParams();

  const destination = destinations.find((item) => item.slug === slug);

  if (!destination) {
    return <Navigate to="/destinations" replace />;
  }

  return (
    <>
      <DestinationHero destination={destination} />
      <DestinationOverview destination={destination} />
      <DestinationAttractions destination={destination} />
      <DestinationGallery destination={destination} />
      <DestinationItinerary destination={destination} />
      <DestinationInclusions destination={destination} />
      <DestinationInquiryForm destination={destination} />
      <DestinationClosing destination={destination} />
    </>
  );
}

export default DestinationDetails;
