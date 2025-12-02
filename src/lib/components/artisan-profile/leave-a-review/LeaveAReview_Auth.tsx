import StarRating from './StarRating';
import { useState, useEffect } from 'react';


const LeaveAReview_Auth = () => {
    const [rating, setRating] = useState<number>(0);
    const onRatingChange = (r:number) =>{
            setRating(r);
    }

    useEffect(() => {
  console.log('current rating', rating); // ← new value
}, [rating]);
  return (
   <fieldset className='flex flex-col gap-[30px] md:gap-[50px] '>
    <StarRating ratingText='Rate your experience with jamil' onRatingChange={onRatingChange} />
    <div className='flex flex-col gap-[14px]'>
        <label htmlFor="reviewM" className='text-b2'>Leave a comment about your experience</label>
        <textarea name="reviewM" id="reviewM" className='border border-border-color h-[120px] md:h-[150px] rounded-[24px]'>
        </textarea>
    </div>
        <button className='bg-primary text-btn py-[15px] md:py-[20.5px] text-white rounded-[24px]'> continue</button>
   </fieldset>
  )
}

export default LeaveAReview_Auth