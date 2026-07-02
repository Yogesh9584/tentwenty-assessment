import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./pages/SignIn";
import Timesheets from "./pages/Timesheets";
import WeekDetails from "./pages/WeekDetails";
import AppLayout from "./components/layout/AppLayout";
import { ROUTES } from "./constants/routes";
import { isAuthenticated } from "./utils/authStorage";

const PublicRoute = ({ children }) => {
  if (isAuthenticated()) {
    return <Navigate to={ROUTES.TIMESHEETS} replace />;
  }
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={ROUTES.LOGIN}
          element={
            <PublicRoute>
              <SignIn />
            </PublicRoute>
          }
        />

        <Route element={<AppLayout />}>
          <Route path={ROUTES.TIMESHEETS} element={<Timesheets />} />
          <Route path={ROUTES.TIMESHEET_WEEK} element={<WeekDetails />} />
        </Route>

        <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
