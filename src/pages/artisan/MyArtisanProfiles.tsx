import ArtisanCard from "../../lib/components/common/ArtisanCard"
import Tab from "../../lib/components/common/Tab"
import { getMyArtisanProfiles } from "../../lib/api/artisan"
import { useEffect, useState } from "react"
import type { Artisan } from "../../lib/types/artisan"
import LoaderR from "../../lib/components/common/LoaderR"



const MyArtisanProfiles = () => {
    const [loading, setLoading] = useState<boolean>(true);
    const [ artisanData, setArtisanData] = useState<Artisan[]>([])

    useEffect(() => {
    let cancelled = false;

        getMyArtisanProfiles()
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



  return (
        <section className=" ">
            <Tab />
                {loading?(
                    <LoaderR />
                ):(
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-[24px] max-w-[900px] mx-auto justify-center">
                        {artisanData.map((data, id) => (
                            <div key={id} className="">
                                <ArtisanCard artisanData={data} />
                            </div>
                        ))}
                    </div>          
                )}
        </section>
  )
}

export default MyArtisanProfiles