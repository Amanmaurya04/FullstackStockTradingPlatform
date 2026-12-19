import { Outlet } from "react-router-dom";
import TopNavbar from "./components/TopNavbar";
import "./dashboard.css";

const DashboardLayout = () => {
  return (
    <div className="kite-app">
      <TopNavbar />
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
