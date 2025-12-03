interface SubmitButtonProps {
  submissionLoading: boolean;
  initialText?: string;
  isSubmittingText?: string;
  bgColor?: string;
}

const SubmitButton = ({
  submissionLoading,
  initialText = "Submit",
  isSubmittingText = "Submitting...",
  bgColor = "bg-primary",
}: SubmitButtonProps) => {
  return (
    <button
      className={`text-btn mt-[26px] md:mt-[50px] rounded-[100px] ${bgColor} py-[15px] md:py-[20.5px] text-white w-full`}
      type="submit"
    >
      {submissionLoading ? isSubmittingText : initialText}
    </button>
  );
};

export default SubmitButton;
