import type { ReviewForm } from "./LeaveAReviewForm";
import StarRating from "./StarRating";
import { useEffect, useState } from "react";

const LeaveAReview2 = ({ reviewFormData }: { reviewFormData: ReviewForm }) => {
  const [expertiseRating, setExpertiseRating] = useState<number>(0);
  const [intergrityRating, setIntergrityRating] = useState<number>(0);
  const [punctualityeRating, setPunctualityRating] = useState<number>(0);
  const [atdRating, setAtdeRating] = useState<number>(0); //attention to detail
  const [customerServiceRating, setCustomerServiceRating] = useState<number>(0);

  const onExpertiseRatingChange = (r: number) => {
    setExpertiseRating(r);
  };

  const onIntegrityRatingChange = (r: number) => {
    setIntergrityRating(r);
  };
  const onPunctualityRatingChange = (r: number) => {
    setPunctualityRating(r);
  };
  const onAtdRatingChange = (r: number) => {
    setAtdeRating(r);
  };
  const onCustomerServiceRatingChange = (r: number) => {
    setCustomerServiceRating(r);
  };

  useEffect(() => {
    reviewFormData.experience = expertiseRating;
  }, [expertiseRating]);
  useEffect(() => {
    reviewFormData.integrity = intergrityRating;
  }, [intergrityRating]);
  useEffect(() => {
    reviewFormData.punctuality = punctualityeRating;
  }, [punctualityeRating]);
  useEffect(() => {
    reviewFormData.attention_to_detail = atdRating;
  }, [atdRating]);
  useEffect(() => {
    reviewFormData.customerService = customerServiceRating;
  }, [customerServiceRating]);

  return (
    <fieldset className="flex flex-col gap-[14px] md:gap-[50px] overflow-y-scroll">
      <StarRating
        ratingText="Expertise/Skill "
        onRatingChange={onExpertiseRatingChange}
      />
      <StarRating
        ratingText="Intergrity/TrustWorthiness"
        onRatingChange={onIntegrityRatingChange}
      />
      <StarRating
        ratingText="Puntualist/Timeliness"
        onRatingChange={onPunctualityRatingChange}
      />
      <StarRating
        ratingText="Attention To Detail"
        onRatingChange={onAtdRatingChange}
      />
      <StarRating
        ratingText="Customer Service"
        onRatingChange={onCustomerServiceRatingChange}
      />
    </fieldset>
  );
};

export default LeaveAReview2;
