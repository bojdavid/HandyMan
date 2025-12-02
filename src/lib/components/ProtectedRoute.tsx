import { Navigate, useLocation, Outlet } from "react-router-dom";
import { useAuthStore } from "../hooks/useAuth";
import { Cookies } from "../utils/cookies";


export default function ProtectedRoute() {
  const isAuth = useAuthStore((state) => state.isAuth);
  const logout = useAuthStore((state) => state.logout)
  const location = useLocation();

  const authCookie = Cookies.get("authUser");
  let isCookieValid = false;

  if (authCookie) {
    try {
      const data = JSON.parse(authCookie);
      const loginAt = data.loginAt;

      //const THIRTY_MINUTES = 30 * 60 * 1000; //30 mins
      const THIRTY_MINUTES = 10 * 1000;
      const expired = Date.now() - loginAt > THIRTY_MINUTES;

      if (!expired) {
        isCookieValid = true;
        console.log("Cookie is very valid")
      }
      else{
          console.log("Session has expired")
          logout()}
    } catch (err) {
      console.warn("Invalid auth cookie:", err);
    }
  }

  // FINAL CHECK
  {/*
    if (!isAuth && !isCookieValid) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }
     */}
if (!isAuth ) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }

  return <Outlet />;
}