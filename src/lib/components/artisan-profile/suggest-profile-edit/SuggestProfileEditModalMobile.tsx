import { useEffect, useState } from "react";
import SuggestProfileForm from "./SuggestProfileForm";

const SuggestProfileEditModalMobile = ({
  onClose,
}: {
  onClose: () => void;
}) => {
  const [isOpen, setIsOpen] = useState<Boolean>(false);
  /* close on Escape */
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  /* open on mount */
  useEffect(() => {
    setIsOpen(true);
  }, []);

  /* close with animation */
  const closeWithTransition = () => {
    setIsOpen(false);
    setTimeout(() => {
      onClose();
    }, 300);
  };
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 `}
        onClick={closeWithTransition}
      />

      {/* Drawer – locked to left-0 */}
      <aside
        className={`fixed left-0 bottom-0 z-50 w-full bg-white shadow-xl rounded-t-[24px] pt-[44px] ${
          isOpen ? " translate-y-0" : " translate-y-full"
        } transition-all duration-300 ease-in-out overflow-y-auto max-h-[80vh]  `}
      >
        <SuggestProfileForm onClose={closeWithTransition} />
      </aside>
    </>
  );
};

export default SuggestProfileEditModalMobile;
