import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "../../utils/authStorage";
import { ROUTES } from "../../constants/routes";
import Header from "./Header";

const AppLayout = () => {
  if (!isAuthenticated()) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
