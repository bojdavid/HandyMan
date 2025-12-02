import ArtisanCard from "../common/ArtisanCard"
import type { Artisan } from "../../types/artisan"
import { getArtisansNearYou } from "../../api/artisan"
import { useEffect, useState } from "react"
import LoaderR from "../common/LoaderR"


const ArtisansNearYou = () => {
  const  [loading, setLoading] = useState<Boolean>(true);
  
    const [artisansNearYou, setArtisansNearYou] = useState<Artisan[]>([])
    
        useEffect(() => {
        let cancelled = false;
    
          
        getArtisansNearYou()
        .then((artisansNearYou) => {
          if (!cancelled) {
            setArtisansNearYou(artisansNearYou);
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
        <h2 className="text-h2"> Artisans Near You </h2>
        {loading?(
          <LoaderR/>
        ):(

          <div className=" mt-[14px] md:mt-[24px] flex gap-[8px] sm:gap-[24px] overflow-x-scroll ">
            {artisansNearYou.map((a, id) => (
              <div key={id}>
                  <ArtisanCard artisanData={a} />
              </div>
            ))}
  
          </div>
        )}
    </section>
  )
}

export default ArtisansNearYou