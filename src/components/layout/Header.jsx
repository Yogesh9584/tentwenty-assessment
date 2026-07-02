import { Link, useLocation } from "react-router-dom";
import { ROUTES } from "../../constants/routes";
import { clearAuthSession } from "../../utils/authStorage";
import Button from "../common/Button";

const Header = () => {
  const location = useLocation();

  const navItems = [{ label: "Timesheet", path: ROUTES.TIMESHEETS }];

  const handleLogout = () => {
    clearAuthSession();
    window.location.href = ROUTES.LOGIN;
  };

  return (
    <header className="bg-surface border-b border-border sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to={ROUTES.TIMESHEETS} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-700 flex items-center justify-center">
                <span className="text-text-inverse text-sm font-bold">T</span>
              </div>
              <span className="text-lg font-semibold text-text-primary">
                ticktock
              </span>
            </Link>

            <nav className="hidden sm:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = location.pathname.startsWith(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition
                      ${isActive
                        ? "bg-primary-50 text-primary-700"
                        : "text-text-secondary hover:text-text-primary hover:bg-surface-muted"
                      }
                    `}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="w-auto"
          >
            Sign Out
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
