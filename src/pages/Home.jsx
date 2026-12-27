import Hero from "../components/home/Hero";
import WhyChooseUs from "../components/home/WhyChooseUs";
import QuickEnquiry from "../components/home/QuickEnquiry";
import FeaturedPackage from "../components/home/FeaturedPackage";
import GroupTravel from "../components/home/GroupTravel";
import GuestReviews from "../components/home/GuestReviews";

function Home() {
  return (
    <main>
      <Hero />
      <QuickEnquiry />
      <FeaturedPackage />
      <GroupTravel />
      <WhyChooseUs />
      <GuestReviews />
    </main>
  );
}

export default Home;
