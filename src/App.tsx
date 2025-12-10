import { Route, Routes, BrowserRouter } from "react-router-dom";

import Profile from "./pages/artisan/Profile";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import MyAccount from "./pages/user/MyAccount";
import ProtectedRoute from "./lib/components/layout/ProtectedRoute";
import Home from "./pages/user/Home";
import AddArtisan from "./pages/artisan/AddArtisan";
import ArtisanProfile from "./pages/artisan/ArtisanProfile";
import MyArtisanProfiles from "./pages/artisan/MyArtisanProfiles";
import Layout1 from "./lib/components/layout/Layout1";
import NotFound from "./pages/NotFound";
import OTPPage from "./pages/auth/OTPPage";

function App() {
  return (
    <section className="max-w-[1280px] w-full mx-auto">
      <BrowserRouter>
        <Routes>
          {/* PROTECTED ROUTES */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout1 />}>
              <Route path="/my-account" element={<MyAccount />} />
              <Route path="/profile" element={<Profile />} />

              <Route path="/artisan-profile" element={<ArtisanProfile />} />
              <Route
                path="/my-artisan-profiles"
                element={<MyArtisanProfiles />}
              />
            </Route>
          </Route>

          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/sign-up" element={<Signup />} />
          <Route path="/otp" element={<OTPPage />} />
          <Route element={<Layout1 />}>
            <Route path="/add-artisan" element={<AddArtisan />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </section>
  );
}

export default App;
