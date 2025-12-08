import Nav from "../../lib/components/Nav";
import Hero from "../../lib/components/home/Hero";
import ArtisansNearYou from "../../lib/components/home/ArtisansNearYou";
import TopRatedArtisans from "../../lib/components/home/TopRatedArtisans";
import KnowAnyArtisan from "../../lib/components/common/KnowAnyArtisan";
import Footer from "../../lib/components/Footer";

import OTP from "../../lib/components/auth/OTP";

const Home = () => {
  return (
    <>
      <section className=" mx-[18px] md:mx-[70px]">
        <Nav />
        <Hero />
        <ArtisansNearYou />
        <TopRatedArtisans />
        <KnowAnyArtisan />
      </section>
      <Footer />
      <OTP />
    </>
  );
};

export default Home;
