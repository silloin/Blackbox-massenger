import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, MessageSquare, Settings, User, Home, CheckSquare } from "lucide-react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();
  const herosection = window.location.pathname === "/hero";

  return (
    <header className="bg-base-100/95 border-b border-base-300 fixed w-full top-0 z-40 backdrop-blur-lg shadow-sm">
      <div className="container mx-auto px-6 h-16">
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="flex items-center gap-3 hover:opacity-80 transition-all group"
            >
              <div className="size-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                BlackBox Messenger
              </h1>
            </Link>
          </div>

          <div className="flex items-center gap-1 md:gap-3">
            {authUser && (
              <>
                <Link
                  to="/"
                  className="btn btn-ghost btn-xs md:btn-sm gap-1 md:gap-2 hover:bg-primary/10 transition-colors"
                  onClick={(e) => {
                    // Prevent default navigation if already on home page
                    if (window.location.pathname === '/') {
                      e.preventDefault();
                      // Force a refresh or re-render if needed
                      window.location.reload();
                    }
                  }}
                >
                  <Home className="w-3 h-3 md:w-4 md:h-4" />
                  <span className="hidden md:inline">Home</span>
                </Link>
                <button
                  onClick={() => window.dispatchEvent(new CustomEvent('toggleTodoSidebar'))}
                  className="btn btn-ghost btn-xs md:btn-sm gap-1 md:gap-2 hover:bg-primary/10 transition-colors"
                >
                  <CheckSquare className="w-3 h-3 md:w-4 md:h-4" />
                  <span className="hidden md:inline">MyTask</span>
                </button>
                <button
                  onClick={() => window.dispatchEvent(new CustomEvent('toggleSettingsSidebar'))}
                  className="btn btn-ghost btn-xs md:btn-sm gap-1 md:gap-2 hover:bg-primary/10 transition-colors"
                >
                  <Settings className="w-3 h-3 md:w-4 md:h-4" />
                  <span className="hidden md:inline">Settings</span>
                </button>
                <Link
                  to="/profile"
                  className="btn btn-ghost btn-xs md:btn-sm gap-1 md:gap-2 hover:bg-primary/10 transition-colors"
                >
                  <User className="size-3 md:size-5" />
                  <span className="hidden md:inline">Profile</span>
                </Link>
                <div className="divider divider-horizontal mx-0 hidden md:flex"></div>
                <button
                  className="btn btn-outline btn-error btn-xs md:btn-sm gap-1 md:gap-2 hover:bg-error hover:text-error-content transition-colors"
                  onClick={logout}
                >
                  <LogOut className="size-3 md:size-4" />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </>
            )}
            {herosection && (
              <Link
                to="/signup"
                className="btn btn-primary btn-xs md:btn-sm gap-1 md:gap-2 transition-all hover:scale-105"
              >
                Sign Up
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
