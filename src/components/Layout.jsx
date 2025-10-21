import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ImageWithFallback,
  getAvatarPlaceholder,
} from "../utils/imageUtils.jsx";
import { PermataLogo } from "./PermataLogo.jsx";
import {
  Home,
  User,
  Building,
  Users,
  TrendingUp,
  LogOut,
  Menu,
  X,
  Bell,
  Building2,
  UserCheck,
  LayoutDashboard,
} from "lucide-react";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems = [
    {
      name: "Home",
      icon: Home,
      path: "/home",
      key: "home",
    },
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
      key: "dashboard",
    },
    { name: "My Profile", icon: User, path: "/profile", key: "profile" },
    {
      name: "Organization",
      icon: Building2,
      path: "/organization",
      key: "organization",
    },
    {
      name: "Talent Management",
      icon: UserCheck,
      path: "/talent-management",
      key: "talent-management",
    },
    {
      name: "Career Development",
      icon: TrendingUp,
      path: "/career",
      key: "career",
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={closeSidebar}
          onKeyDown={(e) => e.key === "Escape" && closeSidebar()}
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-30 w-72 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 flex flex-col border-r border-gray-100
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        {/* Logo Section - Matching Login Theme */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-white/20 bg-gradient-to-r from-purple-600 via-purple-700 to-blue-600 relative overflow-hidden">
          {/* Background decorations similar to login */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-white/10 to-white/5 rounded-full mix-blend-overlay filter blur-xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full mix-blend-overlay filter blur-xl"></div>
          </div>

          <div className="flex items-center space-x-4 relative z-10">
            {/* Custom PERMATA Logo for ITSM */}
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300 border border-white/30">
              <PermataLogo className="w-7 h-7 text-white" color="white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                PERMATA
              </span>
              <span className="text-xs text-white/90 font-semibold tracking-wide">
                PERURI Management Talent
              </span>
            </div>
          </div>
          <button
            onClick={closeSidebar}
            className="lg:hidden p-2 rounded-lg hover:bg-white/20 transition-colors relative z-10"
          >
            <X className="h-5 w-5 text-white" />
          </button>
        </div>

        {/* Navigation Menu - Enhanced styling */}
        <nav className="flex-1 px-6 py-6 space-y-2 overflow-y-auto bg-gradient-to-b from-white to-gray-50">
          {navigationItems.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                navigate(item.path);
                closeSidebar();
              }}
              className={`w-full text-left flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium group ${
                isActiveRoute(item.path)
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg transform scale-105 shadow-purple-500/25"
                  : "text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:text-purple-700 hover:shadow-md hover:transform hover:scale-102"
              }`}
            >
              <item.icon
                className={`h-5 w-5 flex-shrink-0 transition-colors ${
                  isActiveRoute(item.path)
                    ? "text-white"
                    : "text-gray-500 group-hover:text-purple-600"
                }`}
              />
              <span className="truncate">{item.name}</span>
              {isActiveRoute(item.path) && (
                <div className="ml-auto w-2 h-2 bg-white rounded-full shadow-sm"></div>
              )}
            </button>
          ))}
        </nav>

        {/* Logout Section - Simplified */}
        <div className="border-t border-white/20 p-6 bg-gradient-to-r from-purple-600/10 to-blue-600/10 mt-auto">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center space-x-2 w-full px-4 py-3 text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-xl transition-all duration-200 shadow-lg hover:shadow-red-500/25 transform hover:scale-105 font-medium"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top Header - Enhanced with login theme */}
        <header className="bg-gradient-to-r from-white/95 via-purple-50/95 to-blue-50/95 backdrop-blur-lg shadow-lg border-b border-purple-100 flex-shrink-0 sticky top-0 z-10">
          <div className="flex items-center justify-between h-20 px-6 lg:px-8">
            <div className="flex items-center space-x-6">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-3 rounded-xl bg-gradient-to-r from-purple-50 to-blue-50 hover:from-purple-100 hover:to-blue-100 transition-all duration-200 group shadow-md"
              >
                <Menu className="h-6 w-6 text-purple-700 group-hover:text-purple-800" />
              </button>
            </div>

            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="relative p-3 rounded-2xl bg-gradient-to-r from-purple-50 to-blue-50 hover:from-purple-100 hover:to-blue-100 transition-all duration-200 group shadow-md">
                <Bell className="h-6 w-6 text-purple-600 group-hover:text-purple-700" />
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg animate-pulse">
                  2
                </span>
              </button>

              {/* User Profile Dropdown - Desktop */}
              <div className="hidden lg:flex items-center space-x-3 bg-gradient-to-r from-purple-50/80 to-blue-50/80 hover:from-purple-100/80 hover:to-blue-100/80 rounded-2xl p-3 transition-all duration-200 cursor-pointer group hover:shadow-lg border border-purple-100">
                <div className="relative flex-shrink-0">
                  <ImageWithFallback
                    src={
                      user?.photo ||
                      getAvatarPlaceholder(user?.name || "User", 40)
                    }
                    alt={user?.name || "User"}
                    className="w-10 h-10 rounded-xl object-cover border-2 border-white shadow-sm group-hover:shadow-md transition-shadow duration-200"
                    fallbackSrc={getAvatarPlaceholder(user?.name || "User", 40)}
                  />
                  {/* Online Status Indicator */}
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full shadow-sm animate-pulse"></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-gray-900 truncate max-w-32">
                    {user?.name?.split(" ")[0] || "User"}
                  </span>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs text-purple-600 truncate max-w-24">
                      {user?.department || "Department"}
                    </span>
                    <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                    <span className="text-xs text-green-600 font-medium">
                      Online
                    </span>
                  </div>
                </div>
              </div>

              {/* User Avatar - Mobile */}
              <div className="lg:hidden flex items-center">
                <div className="relative">
                  <ImageWithFallback
                    src={
                      user?.photo ||
                      getAvatarPlaceholder(user?.name || "User", 36)
                    }
                    alt={user?.name || "User"}
                    className="w-9 h-9 rounded-xl object-cover border-2 border-purple-200 shadow-sm"
                    fallbackSrc={getAvatarPlaceholder(user?.name || "User", 36)}
                  />
                  {/* Online Status Indicator - Mobile */}
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full shadow-sm animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-gradient-to-br from-gray-50 to-gray-100/50 custom-scrollbar">
          <div className="h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
