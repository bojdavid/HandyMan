import Reviews from "../../lib/components/artisan-profile/Reviews";
import PortfolioImages from "../../lib/components/artisan-profile/PortfolioImages";
import SimilarResults from "../../lib/components/common/SimilarResults";
import ArtisanDetails from "../../lib/components/artisan-profile/ArtisanDetails";
import KnowAnyArtisan from "../../lib/components/common/KnowAnyArtisan";

import SuggestProfileEditModalDesktop from "../../lib/components/artisan-profile/suggest-profile-edit/SuggestProfileEditModalDesktop";
import SuggestProfileEditModalMobile from "../../lib/components/artisan-profile/suggest-profile-edit/SuggestProfileEditModalMobile";

import { Pencil } from "lucide-react";

import { useState, useEffect } from "react";
import type { Artisan } from "../../lib/types/artisan";
import { getSimilarResults_artisan } from "../../lib/api/artisan";

const ArtisanProfile = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [artisanData, setArtisanData] = useState<Artisan[]>([]);
  const [openSuggestProfileEdit, setOpenSuggestProfileEdit] =
    useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    getSimilarResults_artisan()
      .then((data) => {
        if (!cancelled) setArtisanData(data);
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

  if (loading) {
    return (
      <>
        <p>Loading Artisans....</p>
      </>
    );
  }
  return (
    <section className=" mt-[32px] md:mt-[120px]">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-[30px]">
        <div className=" md:col-span-3 max-w-[770px] w-full">
          <ArtisanDetails />
          <PortfolioImages />
          <button
            className=" py-[24px] border border-border-color rounded-[18px] w-full mt-[30px] text-b2 flex gap-[24px] justify-center"
            onClick={() => setOpenSuggestProfileEdit(true)}
          >
            Suggest Profile Edit <Pencil />
          </button>
        </div>
        <div className="md:col-span-2 max-w-[500px] w-full">
          <Reviews />
        </div>
      </div>
      <SimilarResults artisanData={artisanData} />
      <KnowAnyArtisan />

      {openSuggestProfileEdit && (
        <>
          <div className=" max-md:hidden">
            <SuggestProfileEditModalDesktop
              onClose={() => setOpenSuggestProfileEdit(false)}
            />
          </div>
          <div className=" md:hidden">
            <SuggestProfileEditModalMobile
              onClose={() => setOpenSuggestProfileEdit(false)}
            />
          </div>
        </>
      )}
    </section>
  );
};

export default ArtisanProfile;
