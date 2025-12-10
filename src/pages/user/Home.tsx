import Nav from "../../lib/components/Nav";
import Hero from "../../lib/components/home/Hero";
import ArtisansNearYou from "../../lib/components/home/body/ArtisansNearYou";
import TopRatedArtisans from "../../lib/components/home/body/TopRatedArtisans";
import KnowAnyArtisan from "../../lib/components/common/KnowAnyArtisan";
import Footer from "../../lib/components/Footer";
import SearchResults from "../../lib/components/home/body/SearchResults";
import { useState } from "react";

import type { Artisan } from "../../lib/types/artisan";

const Home = () => {
  const [isSearch, setIsSearch] = useState<boolean>(false);

  //Search Functionalities
  const [searchLoading, setsearchLLoading] = useState<boolean>(true);
  const [searchResults, setSearchResults] = useState<Artisan[]>([]);
  const [similarResults, setSimilarResults] = useState<Artisan[]>([]);
  const [error, setError] = useState<string | null>(null);

  return (
    <>
      <section className=" mx-[18px] md:mx-[70px]">
        <Nav />
        <Hero
          openSearch={() => {
            setIsSearch(true);
          }}
          setError={setError}
          setLoading={setsearchLLoading}
          setSearchResults={setSearchResults}
          setSimilarResults={setSimilarResults}
        />
        {isSearch && (
          <SearchResults
            loading={searchLoading}
            searchResults={searchResults}
            similarResults={similarResults}
            error={error}
          />
        )}
        {!isSearch && (
          <>
            <ArtisansNearYou />
            <TopRatedArtisans />
          </>
        )}
        <KnowAnyArtisan />
      </section>
      <Footer />
    </>
  );
};

export default Home;
