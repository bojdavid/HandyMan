import ArtisanCard from "../common/ArtisanCard"
import type { Artisan } from "../../types/artisan"
import LoaderR from "../common/LoaderR"
import { getTopRatedArtisans } from "../../api/artisan"
import { useState, useEffect } from "react"



const TopRatedArtisans = () => {
  const  [loading, setLoading] = useState<Boolean>(true);
  
    const [topRatedArtisan, setTopRatedArtisan] = useState<Artisan[]>([])
    
        useEffect(() => {
        let cancelled = false;
    
          
        getTopRatedArtisans()
        .then((topRatedArtisan) => {
          if (!cancelled) {
            setTopRatedArtisan(topRatedArtisan);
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
        <h2 className="text-h2"> Top Rated Artisans </h2>
        {loading?(
          <LoaderR/>
        ):(

         <div className="flex justify-center ">
            <div className="mt-[14px] md:mt-[24px] grid grid-cols-1 min-[330px]:grid-cols-2 lg:grid-cols-3 gap-[8px] sm:gap-[24px] w-full">
              {topRatedArtisan.map((a, idx) => (
                <div key={idx}>
                  <ArtisanCard artisanData={a} />
                </div>
              ))}
            </div>
          </div>
        )}
        
    </section>
  )
}

export default TopRatedArtisans