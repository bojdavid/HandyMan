import { MapPin } from "lucide-react"
import verified from "../../../assets/verified.png"
import star from "../../../assets/star.png"
import { useNavigate, useLocation } from "react-router-dom"
import type { Artisan } from "../../types/artisan"


interface ArtisanCardProps {
    artisanData : Artisan
}

const ArtisanCard = ({artisanData}: ArtisanCardProps) => {
    const navigate = useNavigate()
    const currentLocation = useLocation()

const topRated = () =>{
    return(
                            <p className="bg-primary/10 border-1 border-primary px-[8px] sm:px-[14px] py-[6px] sm:py-[8px] w-fit rounded-[100px] text-[10px] sm:text-[12px]">Top Rated</p>
    )
}
  return (
        <div className="border-1 border-border-color rounded-[24px] sm:min-w-[300px] sm:max-w-[417px]   min-w-[160px] p-[14px] sm:p-[24px]">
                {/* Name image and occupation */}
                <div className="flex gap-[14px] max-sm:flex-col">
                    <div className="flex gap-[8px] items-center">
                        <div className="rounded-full w-[50px] h-[50px] bg-primary">
                            
                        </div>
                        <div className="sm:hidden">
                            {topRated()}
                        </div>
                    </div>
                    <div>
                        <div className="flex gap-[14px]">
                            <h3 className="text-b3">{artisanData.name}</h3>
                            {artisanData.isVerified && (
                                <img src={verified} alt="Verified image" className=" h-[18px] md:h-[24px] w-auto" />
                            )}
                        </div>
                        <p className="text-sub mt-[8px]">{artisanData.occupation}</p>
                    </div>
                </div>
                {/* Location, rating */}
                <div className="text-sub flex gap-[24px] mt-[14px] max-sm:flex-col max-sm:gap-[8px]">
                    <div className="flex gap-[8px]">
                        <MapPin size={21} className=" text-subtext-color"/>
                        <p >{artisanData.location}</p> 
                    </div>
                    <div className="flex gap-[8px] items-center ">
                        <img src={star} alt="star" className=" w-[14.8px] md:w-[20px] h-[14.8px] md:h-[20px]" />
                        <p>{artisanData.rating}</p>
                         </div>
                </div>
                <div className={`flex ${currentLocation.pathname == "/my-artisan-profiles" ?" md:justify-between justify-end md:mt-[24px] mt-[-23px] " : " justify-between mt-[24px]  "}  flex-wrap`}>
                    <div className=" max-sm:hidden">
                        {topRated()}
                    </div>
                    <button className="text-primary underline text-btn-text"
                            onClick={() => navigate("/artisan-profile")}
                    >
                        View Profile
                    </button>
                </div>
        </div>
  )
}

export default ArtisanCard