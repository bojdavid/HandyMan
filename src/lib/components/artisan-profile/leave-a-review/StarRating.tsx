import { useState } from 'react';



interface RatingComponentProps {
  ratingText: string;
  onRatingChange: ( rating: number) => void;
}

export default function StarRating({ 
  ratingText = "Rate your experience with Jamil",
 onRatingChange
}: RatingComponentProps) {
  const [rating, setRating] = useState<number>(0);
 const [hoverRating, setHoverRating] = useState<number>(0);
 const [hasRated, setHasRated] = useState<boolean>(false);

  const handleRating = (selectedRating: number): void => {
      setHasRated(true);
      onRatingChange(selectedRating);
  };

   const handleMouseEnter = (star: number): void => {
    if (!hasRated) {
      setHoverRating(star);
    }
  };

  const handleMouseLeave = (): void => {
    if (!hasRated) {
      setHoverRating(0);
    }
  };

  
  const displayRating = hasRated ? rating : (hoverRating || rating);

  return (
    <div className="flex items-center justify-center ">
      <div className="w-full max-w-[700px]">
          {/* Header */}
            <h2 className="text-b2 mb-[14px] md:mb-[24px]">
               {ratingText}
            </h2>
        
         <div className="border-1  border-border-color rounded-[24px] p-[24px]">

          {/* Star Rating */}
          <div className="flex gap-[14px] sm:gap-6 justify-evenly">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => {setRating(star); handleRating(star); }}
                onMouseEnter={() => handleMouseEnter(star)}
                onMouseLeave={handleMouseLeave}
                className="focus:outline-none focus:scale-110 transition-transform duration-200 cursor-pointer"
                aria-label={`Rate ${star} stars`}
              >
                <svg
                  className={`w-[30px] h-[30px] sm:w-[60px] sm:h-[60px] transition-all duration-200 ${
                    star <= displayRating
                      ? 'text-yellow-400 scale-100'
                      : 'text-gray-300 scale-90'
                  } ${
                    star <= hoverRating && !hasRated
                      ? 'scale-110'
                      : ''
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </button>
            ))}
          </div>

         
        </div>

        
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}