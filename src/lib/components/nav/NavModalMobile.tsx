import { useEffect, useState } from 'react';
import {  X } from 'lucide-react';
import NavModalContent from './NavModalContent';
import { useNavigate , Link} from 'react-router-dom';

const NavModalMobile = ({ onClose }: { onClose: () => void }) => {
const [isOpen, setIsOpen] = useState<Boolean>(false)

const navigate = useNavigate();
  /* close on Escape */
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);

   /* open on mount */
  useEffect(() => {
    setIsOpen(true);
  }, []);

  /* close with animation */
  const closeWithTransition = () => {
    setIsOpen(false);                 
    setTimeout(() =>{onClose()}, 300)

  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40  ${isOpen?" bg-black/60 ":" bg-black/10"} transition duration-300 ease-in-out`}
        onClick={closeWithTransition}

      />

      {/* Drawer – locked to left-0 */}
      <aside className={`fixed left-0 top-0 z-50 w-full bg-white shadow-xl rounded-b-[24px] pt-[44px] ${isOpen?" translate-y-0":" -translate-y-full"} transition-all duration-300 ease-in-out `}>
        <div className="flex items-center justify-between  px-[24px]">
            <button className="w-[35px] h-[35px] md:w-[50px] md:h-[50px] bg-primary rounded-full "
                onClick={() =>{closeWithTransition(); navigate('/')}}
            > </button>
            <div className='flex gap-[14px]'>
                <Link to="/add-artisan" onClick={closeWithTransition} className="text-btn rounded-[100px] border-primary border-1 bg-white py-[12px] md:py-[14.5px] px-[14px] md:px-[24px] text-primary">Add an artisan profile</Link>    
                <button onClick={closeWithTransition} aria-label="Close menu">
                    <X size={24} />
                </button>
            </div>
        </div>

        <nav className="p-4">
          <NavModalContent onClose={closeWithTransition} />
        </nav>
      </aside>
    </>
  );
};

export default NavModalMobile;