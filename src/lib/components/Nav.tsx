//import { useLocation } from "react-router-dom"
import { useAuthStore } from "../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import NavModal from "./nav/NavModal";
import NavModalMobile from "./nav/NavModalMobile";
import { useState } from "react";
import { Menu } from "lucide-react";

const Nav = () => {
  //const user = useAuthStore((state) => state.user);
  //const logout = useAuthStore((state) => state.logout);
  const isAuth = useAuthStore((state) => state.isAuth);
  const navigate = useNavigate();
  const [menuOpenMobile, setMenuOpenMobile] = useState<boolean>(false);

  return (
    <nav className="flex justify-between items-center mt-[54px] border-b-1 border-border-color py-[24px] mx-[24px] ">
      <div className="flex gap-[14px]">
        <button
          className="w-[35px] h-[35px] md:w-[50px] md:h-[50px] bg-primary rounded-full "
          onClick={() => navigate("/")}
        >
          {" "}
        </button>
        <p className="text-[28px] max-md:hidden">Handy Man</p>
      </div>

      <div className="flex gap-[24px] relative">
        <Link
          to="/add-artisan"
          className="text-btn rounded-[100px] border-1 border-primary py-[12px] md:py-[14.5px] px-[14px] md:px-[24px] text-primary"
        >
          Add an artisan profile
        </Link>
        {isAuth && (
          <div className=" max-md:hidden">
            <NavModal />
          </div>
        )}
        {/* Mobile hamburger */}
        <div className="md:hidden my-auto">
          <button
            onClick={() => setMenuOpenMobile(true)}
            aria-label="Open menu"
          >
            <Menu />
          </button>
          {menuOpenMobile && (
            <NavModalMobile onClose={() => setMenuOpenMobile(false)} />
          )}
        </div>
        {!isAuth && (
          <Link
            to={"/login"}
            className=" max-md:hidden text-[12px] md:text-btn rounded-[100px] bg-primary py-[12px] md:py-[14.5px] px-[14px] md:px-[40px] text-white "
          >
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Nav;
