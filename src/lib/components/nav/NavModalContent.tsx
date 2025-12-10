import { User, UserPen, LogOut, LogIn, UserPlus } from "lucide-react";
import { useAuthStore } from "../../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";

const NavModalContent = ({ onClose }: { onClose: () => void }) => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const isAuth = useAuthStore((state) => state.isAuth);
  return (
    <div className="py-2 bg-white ">
      {isAuth ? (
        <>
          <button
            onClick={() => {
              navigate("/my-account");
              onClose();
            }}
            className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition text-left text-sub"
          >
            <div className=" bg-[#F7F7F7] rounded-full h-[50px] w-[50px] text-subtext-color flex justify-center items-center">
              <User />
            </div>
            <span className="text-sm font-medium text-gray-700">
              My Account
            </span>
          </button>

          <button
            className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition text-left text-sub"
            onClick={() => {
              navigate("/my-artisan-profiles");
              onClose();
            }}
          >
            <div className="bg-[#F7F7F7] rounded-full h-[50px] w-[50px] text-subtext-color flex justify-center items-center">
              <UserPen />
            </div>
            <span className="text-sm font-medium text-gray-700">
              My Artisan Profiles
            </span>
          </button>

          <button
            className="w-full px-4 py-3 flex items-center gap-3 hover:bg-red-50 transition text-left group text-sub"
            onClick={() => {
              logout();
              onClose();
            }}
          >
            <div className="bg-[#F7F7F7] rounded-full h-[50px] w-[50px] text-red-600 flex justify-center items-center">
              <LogOut />
            </div>
            <span className="text-sm font-medium text-red-500 group-hover:text-red-600">
              Sign out
            </span>
          </button>
        </>
      ) : (
        <>
          <Link
            to={"/login"}
            className=" w-full bg-primary/5 rounded-sm px-4 py-3 flex items-center gap-3 hover:bg-primary/30 transition text-left group text-sub mb-5"
            onClick={() => onClose()}
          >
            <div className="bg-[#F7F7F7] rounded-full h-[50px] w-[50px] text-primary flex justify-center items-center">
              <LogIn />
            </div>
            <span className="text-sm font-medium text-primary group-hover:text-primary/50">
              Sign In
            </span>
          </Link>

          <Link
            to={"/login"}
            className=" w-full bg-primary/5 rounded-sm px-4 py-3 flex items-center gap-3 hover:bg-primary/30 transition text-left group text-sub"
            onClick={() => onClose()}
          >
            <div className="bg-[#F7F7F7] rounded-full h-[50px] w-[50px] text-primary flex justify-center items-center">
              <UserPlus />
            </div>
            <span className="text-sm font-medium text-primary group-hover:text-primary/50">
              Create Account
            </span>
          </Link>
        </>
      )}
    </div>
  );
};

export default NavModalContent;
