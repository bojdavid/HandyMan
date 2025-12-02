import star from "../../../assets/star.png"
import { MapPin, Upload } from "lucide-react"

const ArtisanDetails = () => {
  const ratingData = [{field:"Expertise/ Skill", rating:4},{field:"Intergrity/ Trustworthiness", rating:4},{field:"Punctuality/ Timeline", rating:4},{field:"Attention to detail", rating:4},{field:"Customer Service", rating:4}]
  return (
    <section className="flex flex-col gap-[30px]">
      <div className="flex flex-col md:flex-row  justify-between p-[30px] rounded-[18px] border border-border-color" >
        <div className="flex flex-row gap-[24px] ">
          {/* Artisan Details */}
          <div className=" h-[80px] md:h-[130px] w-[80px] md:w-[130px] bg-primary rounded-full"></div>
          <div>
            <h3 className="text-h3">
              Jamil Wasiu
            </h3>
            <div className="flex gap-[20px] text-b2 ">
              <p>Carpenter</p>
              <div className="flex items-center gap-[8px]">
                <img src={star} alt="star" className=" w-[14.8px] md:w-[20px] h-[14.8px] md:h-[20px]" />
                4.5
              </div>
            </div>
            <div className="flex gap-[8px]">
                          <MapPin size={21} className=" text-primary"/>
                          <p >ketu ,lagos</p> 
                      </div>
          </div>
        </div>
        <div className="flex flex-row md:flex-col justify-between md:items-end items-center">
          <div>
           <p className="bg-primary/10 border-1 border-primary px-[8px] sm:px-[14px] py-[6px] sm:py-[8px] w-auto rounded-[100px] text-[10px] sm:text-[12px] text-center ">Top Rated</p>
          </div>
           <button className="rounded-full flex justify-center items-center border border-border-color p-[20px] w-[60px] h-[60px]">
              <Upload />
           </button>
        </div>

      </div>
      {/* Rating */}
      <div className="border-1 border-border-color rounded-[18px] flex flex-wrap gap-[28px] px-[14px] py-[24px] justify-center max-md:hidden ">
          {ratingData.map((data,idx) =>(
            <div key={idx} className="flex flex-col gap-[24px] w-[120px] ">
                <h5 className="text-sub text-subtext-color h-[32px] md:h-[42px] text-center ">
                  {data.field}
                </h5>
                <div className="flex gap-[8px] justify-center text-b3">
                  <img src={star} alt="star" className=" w-[20px] md:w-[24px] h-[20px] md:h-[24px]" />
                  {data.rating}
                </div>
            </div>
          ))}
      </div>
      {/* Contact Information */}
      <div className="">
        <p className="text-subtext-color text-b3 mb-[14px]">Contact Information</p>
        <button className="text-primary underline text-b2 text-center py-[24px] w-full rounded-[18px] border-1 border-border-color"> Show Contact Information</button>
      </div>
    </section>
  )
}

export default ArtisanDetails