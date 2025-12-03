import LeaveAReview1 from "./LeaveAReview1";
import { X } from "lucide-react";
import { useState, type FormEvent } from "react";
//import { useAuthStore } from "../../../hooks/useAuth";
import LeaveAReview2 from "./LeaveAReview2";

export interface ReviewForm {
  name: string;
  email: string;
  experience: number;
  comment: string;
  expertise: number;
  integrity: number;
  punctuality: number;
  attention_to_detail: number;
  customerService: number;
}

const LeaveAReviewForm = ({ onClose }: { onClose: () => void }) => {
  //const isAuth = useAuthStore((state) => state.isAuth);
  const [currentStep, setCurrentStep] = useState<number>(1);

  const [reviewData, setReviewData] = useState<ReviewForm>({
    name: "",
    email: "",
    experience: 0,
    comment: "",
    expertise: 0,
    integrity: 0,
    punctuality: 0,
    attention_to_detail: 0,
    customerService: 0,
  });
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (currentStep == 1) {
      setCurrentStep(2);
    } else if (currentStep == 2) {
      console.log("submission successful");
      console.log(reviewData);
      onClose();
    }
  };

  return (
    <section className="max-w-[700px] mx-auto px-[24px] ">
      <div className="flex items-center justify-between mb-[50px] ">
        <h3 className="text-h3 ">Leave A Review</h3>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="h-[50px] w-[50px] border border-border-color rounded-full flex justify-center items-center"
        >
          <X size={24} />
        </button>
      </div>
      <form action="" onSubmit={handleSubmit}>
        {currentStep == 1 && (
          <LeaveAReview1
            //reviewFormData={reviewData}
            setReviewFormData={setReviewData}
          />
        )}
        {currentStep == 2 && <LeaveAReview2 reviewFormData={reviewData} />}
        <button
          className="bg-primary text-btn py-[15px] md:py-[20.5px] text-white rounded-[24px] w-full mt-[24px] md:mt-[50px]"
          type="submit"
        >
          {currentStep < 2 ? "Continue" : "Submit"}
        </button>
      </form>
    </section>
  );
};

export default LeaveAReviewForm;
