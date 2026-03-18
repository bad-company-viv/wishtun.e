import { useEffect } from "react";
import { Routes, Route, Outlet, useLocation } from "react-router-dom";

import SqueezePage from "./pages/SqueezePageNew"; // Using the NEW high converting version
import OTOPage from "./pages/OTOPageNew"; // Using the NEW high converting version

import ManifestationPage from "./pages/ManifestationPage";

import HomePage from "./pages/HomePageNew"; // Using the NEW high converting version


import Navbar from "./components/NavbarNew"; // Using the NEW premium version
import Footer from "./components/Footer";




// Layout component showing Navbar
const BrandLayout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <>
      <Routes>
        <Route element={<BrandLayout />}>
          {/* Main Brand/Sales Routes */}
          <Route path="/" element={<HomePage />} />



        </Route>

        {/* High Converting Funnel Pages (Minimal distractions) */}
        <Route path="/free-gift" element={<SqueezePage />} />
        <Route path="/offer" element={<OTOPage />} />
        <Route path="/manifest" element={<ManifestationPage />} />

      </Routes>
    </>
  );
}

export default App;
