import { searchArtisans } from "../../api/artisan";
import type { Artisan } from "../../types/artisan";
import { useEffect, useState } from "react";
import ArtisanCard from "../common/ArtisanCard";
import LoaderR from "../common/LoaderR";

const SearchResults = () => {
  const [loading, setLoading] = useState<Boolean>(true);

  const [searchResults, setSearchResults] = useState<Artisan[]>([]);

  useEffect(() => {
    let cancelled = false;

    searchArtisans()
      .then((artisans) => {
        if (!cancelled) {
          setSearchResults(artisans);
        }
      })
      .catch((err) => {
        if (!cancelled) console.error(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);
  return (
    <section className=" mt-[50px] md:mt-[80px]">
      {loading ? (
        <LoaderR />
      ) : (
        <div className="flex justify-center ">
          <div className="mt-[14px] md:mt-[24px] grid grid-cols-1 min-[330px]:grid-cols-2 lg:grid-cols-3 gap-[8px] sm:gap-[24px] w-full">
            {searchResults.map((a, idx) => (
              <div key={idx}>
                <ArtisanCard artisanData={a} />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default SearchResults;
