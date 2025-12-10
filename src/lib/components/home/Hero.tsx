import { Search, MapPin } from "lucide-react";
import type { FormEvent } from "react";
import ModalDesktop_ from "../common/modals/ModalDesktop_";
import SearchModalMobileContent from "./SearchModalMobileContent";
import {
  searchArtisans,
  getSimilarResultsSearch_artisan,
} from "../../api/artisan";
import { useState } from "react";

interface HeroProps {
  openSearch: () => void;
  setLoading: (a: any) => void;
  setSearchResults: (a: any) => void;
  setSimilarResults: (a: any) => void;
  setError: (a: any) => void;
}

const Hero = ({
  openSearch,
  setError,
  setLoading,
  setSearchResults,
  setSimilarResults,
}: HeroProps) => {
  const fieldset_Style = " flex flex-col max-w-[200px] w-full";
  const label_style = " text-[14px] mb-[10px]";
  const input_style = "py-[4px] outline-none";

  //Search Mobile Modal
  const [openSearchModalMobile, setOpenSearchModalMobile] =
    useState<boolean>(false);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();

    let cancelled = false;
    setLoading(true);

    const fetchAllData = async () => {
      try {
        // 1. Use Promise.all to execute both API calls concurrently
        const [artisans, similar] = await Promise.all([
          searchArtisans(),
          getSimilarResultsSearch_artisan(),
        ]);

        // 2. Check the cleanup flag before setting state
        if (!cancelled) {
          setSearchResults(artisans);
          setSimilarResults(similar);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Error fetching concurrent data:", err);
          setError("Failed to load all data. Please check network connection.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchAllData();
    openSearch();

    return () => {
      cancelled = true;
    };
  };

  return (
    <section className="mt-[50px] md:mt-[130px]">
      <h1 className="text-h1 text-center max-w-[733px] w-full mx-auto">
        Find Trusted Artisans Near You For Free
      </h1>
      {/* Search Bar for Desktop */}
      <form
        action=""
        className="flex flex-row justify-between mt-[80px] shadow-lg rounded-[1000px] max-w-[1102px] mx-auto py-[23px] px-[50px] max-sm:hidden"
        onSubmit={handleSearch}
      >
        <fieldset className={fieldset_Style}>
          <label htmlFor="name" className={label_style}>
            Name
          </label>
          <input
            type="text"
            placeholder="Search artisan name"
            name="name"
            required
            className={`${input_style}`}
          />
        </fieldset>
        <fieldset className={fieldset_Style}>
          <label htmlFor="proffession" className={label_style}>
            Profession
          </label>
          <input
            type="text"
            placeholder="Search artisan name"
            name="profession"
            required
            className={`${input_style}`}
          />
        </fieldset>
        <fieldset className={fieldset_Style}>
          <label htmlFor="location" className={label_style}>
            Location
          </label>
          <input
            type="text"
            placeholder="Search artisan name"
            name="location"
            required
            className={`${input_style}`}
          />
        </fieldset>
        <button
          className="bg-primary text-btn-text text-white rounded-[100px] py-[21px] px-[20px] flex gap-[8px]"
          type="submit"
        >
          Search <Search size={20} />
        </button>
      </form>

      {/* Search Bar For Mobile */}
      <button
        className="sm:hidden text-[16px] flex flex-row justify-between items-center mt-[50px] border-1 border-border-color rounded-[1000px] p-[20px] w-full"
        onClick={() => setOpenSearchModalMobile(true)}
      >
        <p className="text-subtext-color text-sub">Search</p>
        <div className="bg-primary text-btn-text text-white rounded-full py-[11px] px-[14px] flex gap-[8px] ">
          <Search size={14} />
        </div>
      </button>

      <button className="text-primary border-1 border-border-color px-[24px] py-[17px] mx-auto flex items-center gap-[14px] mt-[24px] rounded-[1000px] shadow-xl max-sm:hidden ">
        <MapPin size={20} /> use your current location
      </button>

      {openSearchModalMobile && (
        <ModalDesktop_
          Content={SearchModalMobileContent}
          onClose={() => setOpenSearchModalMobile(false)}
          bgTransparent={true}
          contentProps={{ handleSearch: handleSearch }}
        />
      )}
    </section>
  );
};

export default Hero;
