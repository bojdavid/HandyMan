import ArtisanCard from "../../common/ArtisanCard";
import LoaderR from "../../common/LoaderR";
import SimilarResults from "../../common/SimilarResults";

interface SearchResultProps {
  loading: boolean;
  searchResults: any[];
  similarResults: any[];
  error: string | null;
}

const SearchResults = ({
  loading,
  searchResults,
  similarResults,
  error,
}: SearchResultProps) => {
  return (
    <div>
      <section className=" mt-[50px] md:mt-[80px]">
        <h2 className="text-h2">Search Results</h2>
        {error && <h3 className="text-red text-h3">{error}</h3>}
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
      <section className=" ">
        {/* Similar Results */}
        {loading ? (
          <LoaderR />
        ) : (
          <SimilarResults artisanData={similarResults} />
        )}
      </section>
    </div>
  );
};

export default SearchResults;
