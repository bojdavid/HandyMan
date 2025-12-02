import ArtisanCard from "./ArtisanCard"
import type { Artisan } from "../../types/artisan"

interface SimilarResultsProps{
  artisanData : Artisan[]

}

const SimilarResults = ({artisanData} : SimilarResultsProps) => {
  return (
    <section className=" flex flex-col mt-[50px] md:mt-[100px] ">
      <h2 className="text-h2">
        Similar Results
      </h2>
      <div className=" overflow-x-scroll mt-[14px] md:mt-[24px] flex gap-[8px] sm:gap-[24px] ">
        {artisanData.map((data, id) => (
              <div key={id}>
                  <ArtisanCard artisanData={data} />
              </div>
            ))}
      </div>
    </section>
  )
}

export default SimilarResults