import { useRef, useEffect } from "react";
import { CircleUserRound } from "lucide-react";

const modalDesktop = () => {
  const detailsRef = useRef<HTMLDetailsElement>(null!);
  const onClose = () => {
    detailsRef.current!.open = false;
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!detailsRef.current) return;
      // if click is outside the details element, close it
      if (!detailsRef.current.contains(e.target as Node)) {
        detailsRef.current.open = false;
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <details ref={detailsRef} className="relative">
      <summary className="cursor-pointer list-none">
        <div className="border border-primary rounded-full w-[50px] h-[50px] flex items-center justify-center text-primary">
          <CircleUserRound size={45} />
        </div>
      </summary>

      {/* panel */}
      <div
        className="absolute right-0 mt-2 origin-top-right
                       ring-1 ring-black/5
                      z-50 animate-in fade-in duration-200
                      w-[300px] rounded-[14px] shadow-md"
      >
        <button onClick={onClose}>CLose</button>
        {/*
            Content goes here
        */}
      </div>
    </details>
  );
};

export default modalDesktop;
