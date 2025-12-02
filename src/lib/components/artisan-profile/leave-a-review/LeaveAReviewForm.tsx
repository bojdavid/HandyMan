import LeaveAReview_Auth from "./LeaveAReview_Auth"
import { X } from "lucide-react"


const LeaveAReviewForm = ({onClose}:{onClose:()=> void}) => {
  return (
    <section className="max-w-[700px] mx-auto px-[24px]">
         <div className="flex items-center justify-between mb-[50px] ">
            <h3 className='text-h3 '>Leave A Review</h3>
                    <button onClick={onClose} aria-label="Close menu" className="h-[50px] w-[50px] border border-border-color rounded-full flex justify-center items-center">
                        <X size={24} />
                    </button>
         </div>
        <LeaveAReview_Auth />
    </section>
  )
}

export default LeaveAReviewForm