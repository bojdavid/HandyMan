import { CameraOff } from "lucide-react"

const PortfolioImages = () => {
  const hasImages = false;
  return (
    <section className="mt-[30px]">
      <h3 className="text-b3 text-subtext-color mb-[14px]">Portfolio Images</h3>
      {hasImages && (
        <div>
          has images
        </div>
      )}
      {!hasImages && (
          <div className="h-[288px] w-full text-b3 text-subtext-color flex flex-col justify-center items-center gap-[24px] border border-border-color rounded-[24px] ">
                <div className="h-[50px] w-[50px] rounded-full border border-border-color flex justify-center items-center">
                  <CameraOff />
                </div>
                <p>No portfolio images added yet</p>
          </div>
      )}
    </section>
  )
}

export default PortfolioImages