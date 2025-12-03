import StarRating from "./StarRating";
import { useState, useEffect } from "react";
import { useAuthStore } from "../../../hooks/useAuth";
//import type { ReviewForm } from "./LeaveAReviewForm";

const LeaveAReview1 = ({
  setReviewFormData,
}: {
  setReviewFormData: (data: any) => void;
}) => {
  const isAuth = useAuthStore((state) => state.isAuth);
  const [rating, setRating] = useState<number>(0);
  const onRatingChange = (r: number) => {
    setRating(r);
  };

  useEffect(() => {
    //reviewFormData.experience = rating;
    setReviewFormData((prev: any) => ({
      ...prev,
      expertise: rating,
    }));
  }, [rating]);

  if (isAuth) {
    return (
      <fieldset className="flex flex-col gap-[30px] md:gap-[50px] ">
        <StarRating
          ratingText="Rate your experience with jamil"
          onRatingChange={onRatingChange}
        />
        <div className="flex flex-col gap-[14px]">
          <label htmlFor="reviewM" className="text-b2">
            Leave a comment about your experience
          </label>
          <textarea
            name="reviewM"
            id="reviewM"
            className="border border-border-color h-[120px] md:h-[150px] rounded-[24px] p-4 outline-primary"
            onChange={(e) => {
              setReviewFormData((prev: any) => ({
                ...prev,
                comment: e.target.value,
              }));
            }}
          ></textarea>
        </div>
      </fieldset>
    );
  } else {
    <fieldset className="flex flex-col gap-[30px] md:gap-[50px] ">
      <div className="flex flex-col gap-[14px]">
        <label htmlFor="name" className="text-b2">
          What is your name
        </label>
        <input
          type="text"
          name="name"
          id="name"
          onChange={(e) => {
            setReviewFormData((prev: any) => ({
              ...prev,
              name: e.target.value,
            }));
          }}
        />
      </div>
      <div className="flex flex-col gap-[14px]">
        <label htmlFor="email" className="text-b2">
          What is your email address
        </label>
        <input
          type="email"
          name="email"
          id="email"
          onChange={(e) => {
            setReviewFormData((prev: any) => ({
              ...prev,
              email: e.target.value,
            }));
          }}
        />
      </div>
      <StarRating
        ratingText="Rate your experience with jamil"
        onRatingChange={onRatingChange}
      />
      <div className="flex flex-col gap-[14px]">
        <label htmlFor="reviewM" className="text-b2">
          Leave a comment about your experience
        </label>
        <textarea
          name="reviewM"
          id="reviewM"
          className="border border-border-color h-[120px] md:h-[150px] rounded-[24px] p-4"
          onChange={(e) => {
            setReviewFormData((prev: any) => ({
              ...prev,
              comment: e.target.value,
            }));
          }}
        ></textarea>
      </div>
    </fieldset>;
  }
};

export default LeaveAReview1;
