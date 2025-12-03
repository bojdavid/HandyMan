import { Info, MessageCircleMore } from "lucide-react";
import star from "../../../assets/star.png";
import { useState } from "react";
import LeaveAReviewModalMobile from "./leave-a-review/LeaveAReviewModalMobile";
import LeaveAReviewModalDesktop from "./leave-a-review/LeaveAReviewModalDesktop";

export interface Review {
  rating: number; // 1-5
  profilePicture: string; // avatar URL
  username: string; // display name
  review: string;
  date: string; // ISO 8601
  isVerified: boolean;
  id: string; // unique id
}

export const reviews: Review[] = [
  {
    rating: 5,
    profilePicture: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    username: "Lola Ade",
    review:
      "Excellent carpenter! He built my wardrobe perfectly and finished ahead of schedule. Highly recommend.",
    date: "2024-05-15T10:30:00Z",
    isVerified: true,
    id: "rev_001",
  },
  {
    rating: 4,
    profilePicture: "https://i.pravatar.cc/150?u=a042581f4e29026704e",
    username: "Chinedu Obi",
    review:
      "Good electrician, fixed my sockets quickly. Only minor delay in arrival but overall satisfied.",
    date: "2024-05-12T14:20:00Z",
    isVerified: true,
    id: "rev_002",
  },
  {
    rating: 5,
    profilePicture: "",
    username: "Aminat Bello",
    review:
      "Outstanding plumber. Fixed my kitchen sink in under 30 minutes. Clean, professional and fair price.",
    date: "2024-05-10T09:15:00Z",
    isVerified: true,
    id: "rev_003",
  },
  {
    rating: 3,
    profilePicture: "https://i.pravatar.cc/150?u=a042581f4e29026704f",
    username: "Tunde Adebayo",
    review:
      "Average service. The tiler did an okay job but left some mess behind. Could be better.",
    date: "2024-05-08T16:45:00Z",
    isVerified: false,
    id: "rev_004",
  },
  {
    rating: 5,
    profilePicture: "https://i.pravatar.cc/150?u=a042581f4e290267050",
    username: "Nkem Okoye",
    review:
      "Superb painter! My living room looks brand new. Fast, clean and very professional.",
    date: "2024-05-06T11:00:00Z",
    isVerified: true,
    id: "rev_005",
  },
  {
    rating: 4,
    profilePicture: "",
    username: "Rukayat Mohammed",
    review:
      "Very good HVAC technician. He installed my AC unit perfectly. Only small issue with scheduling but resolved quickly.",
    date: "2024-05-04T13:30:00Z",
    isVerified: true,
    id: "rev_006",
  },
  {
    rating: 5,
    profilePicture: "https://i.pravatar.cc/150?u=a042581f4e290267051",
    username: "Amarachi Eze",
    review:
      "Excellent makeup artist! She did my bridal makeup flawlessly. Received so many compliments. Highly recommend!",
    date: "2024-05-02T15:20:00Z",
    isVerified: true,
    id: "rev_007",
  },
  {
    rating: 2,
    profilePicture: "https://i.pravatar.cc/150?u=a042581f4e290267052",
    username: "Segun Afolabi",
    review:
      "Disappointing service. The mason arrived late and the work quality was below average. Would not recommend.",
    date: "2024-04-30T12:10:00Z",
    isVerified: false,
    id: "rev_008",
  },
  {
    rating: 4,
    profilePicture: "",
    username: "Funke Oladapo",
    review:
      "Good interior decorator. She understood my style perfectly and transformed my space beautifully. Minor delay but overall great job.",
    date: "2024-04-28T14:00:00Z",
    isVerified: true,
    id: "rev_009",
  },
  {
    rating: 5,
    profilePicture: "https://i.pravatar.cc/150?u=a042581f4e290267053",
    username: "Ibrahim Sule",
    review:
      "Outstanding welder! He fixed my gate perfectly and even gave me maintenance tips. Very professional and skilled.",
    date: "2024-04-26T10:45:00Z",
    isVerified: true,
    id: "rev_010",
  },
];
const Reviews = () => {
  const hasReviews = true;
  const [openAddReviewModal, setopenAddReviewModal] = useState<Boolean>(false); // state for opening and closing review modal
  return (
    <section className=" p-[24px]  border border-border-color rounded-[18px] relative">
      <h3 className="text-h3">Reviews</h3>

      <div className="border border-border-color bg-[#F5F5F5] text-subtext-color  flex gap-[24px] p-[24px] rounded-[18px] mt-[24px] ">
        <div className=" text-[14px] md:text-[18px]">
          <Info className=" " />
        </div>
        <p className="text-sub2">
          Please come back and support Jamil with a review if you work with
          them. Your feedback helps them attract more clients and build trust on
          the platform.
        </p>
      </div>

      <div>
        {!hasReviews && (
          <div className="text-subtext-color flex flex-col items-center justify-center py-[50px] md:py-[100px]">
            <div className="border border-border-color rounded-full w-[60px] h-[60px] flex items-center justify-center text-[28px] ">
              <MessageCircleMore />
            </div>
            <p className="text-b2">No Reviews Yet</p>
          </div>
        )}
      </div>

      <button
        type="button"
        className="border border-border-color  text-subtext-color text-b3 w-full px-[40px] py-[27px] rounded-[1000px]  mt-[50px] "
        onClick={() => setopenAddReviewModal(true)}
      >
        Leave a review
      </button>
      {hasReviews && (
        <div className="flex flex-col gap-[50px] mt-[50px]">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="flex flex-col gap-[24px] border-b border-border-color pb-[50px]"
            >
              <div className="flex gap-[8px]">
                <img src={star} alt="star" className="w-[24px] h-[24px] " />
                <img src={star} alt="star" className="w-[24px] h-[24px] " />
                <img src={star} alt="star" className="w-[24px] h-[24px] " />
                <img src={star} alt="star" className="w-[24px] h-[24px] " />
                <img src={star} alt="star" className="w-[24px] h-[24px] " />
              </div>
              <div className="flex gap-[14px]">
                {review.profilePicture == "" ? (
                  <div className=" w-[30px] h-[30px] rounded-full bg-border-color"></div>
                ) : (
                  <img
                    src={review.profilePicture}
                    alt={review.username}
                    className=" w-[30px] h-[30px] rounded-full"
                  />
                )}
                <p className="text-b3">{review.username}</p>
              </div>
              <p className="text-sub">{review.review}</p>
              <p className=" text-subtext-color text-sub">{review.date}</p>
            </div>
          ))}
        </div>
      )}
      {openAddReviewModal && (
        <>
          <div className=" max-md:hidden">
            <LeaveAReviewModalDesktop
              onClose={() => setopenAddReviewModal(false)}
            />
          </div>
          <div className=" md:hidden">
            <LeaveAReviewModalMobile
              onClose={() => setopenAddReviewModal(false)}
            />
          </div>
        </>
      )}
    </section>
  );
};

export default Reviews;
