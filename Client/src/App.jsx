import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import LandingLayout from "./LandingLayout";
import HomePage from "./landing_page/home/HomePage";
import AboutPage from "./landing_page/about/AboutPage";
import ProductsPage from "./landing_page/products/ProductsPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import SupportPage from "./landing_page/support/SupportPage";
import CreateTicket from "./landing_page/support/CreateTicket";
import NotFound from "./landing_page/NotFound";

import Login from "./auth/Login";
import Signup from "./auth/Signup";

import DashboardLayout from "./dashboard/DashboardLayout";
import ProtectedRoute from "./dashboard/components/ProtectedRoute";
import Overview from "./dashboard/pages/Overview";
import Watchlist from "./dashboard/pages/Watchlist";
import Positions from "./dashboard/pages/Positions";
import Holdings from "./dashboard/pages/Holdings";
import Orders from "./dashboard/pages/Orders";
import Funds from "./dashboard/pages/Funds";
import StockDetails from "./dashboard/pages/StockDetails";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<LandingLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/product" element={<ProductsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/support/create-ticket" element={<CreateTicket />} />
          </Route>

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Overview />} />
            <Route path="watchlist" element={<Watchlist />} />
            <Route path="positions" element={<Positions />} />
            <Route path="holdings" element={<Holdings />} />
            <Route path="orders" element={<Orders />} />
            <Route path="funds" element={<Funds />} />
            <Route path="stock/:symbol" element={<StockDetails />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
