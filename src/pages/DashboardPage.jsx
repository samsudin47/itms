import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  ImageWithFallback,
  getAvatarPlaceholder,
} from "../utils/imageUtils.jsx";
import {
  announcementsData,
  timelineData,
  subordinatesData,
} from "../data/mockData";
import SubordinateModal from "../components/SubordinateModal.jsx";
import {
  Calendar,
  TrendingUp,
  Users,
  Target,
  ChevronRight,
  Bell,
  Award,
  BookOpen,
  Activity,
  Clock,
  Star,
  Briefcase,
  CheckCircle,
  AlertCircle,
  Info,
  Zap,
  TrendingDown,
  Minus,
  UserCheck,
  Plus,
  MoreHorizontal,
} from "lucide-react";

const DashboardPage = () => {
  const { user } = useAuth();
  const [selectedSubordinate, setSelectedSubordinate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubordinateClick = (subordinate) => {
    setSelectedSubordinate(subordinate);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSubordinate(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Modern Header with Welcome Message */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-blue-600 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              {/* Welcome Section */}
              <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-6 lg:mb-0">
                <div className="relative flex-shrink-0">
                  <ImageWithFallback
                    src={
                      user?.photo ||
                      getAvatarPlaceholder(user?.name || "User", 96)
                    }
                    alt={user?.name || "User"}
                    className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-2xl object-cover border-4 border-white/30 shadow-2xl mx-auto sm:mx-0 ring-4 ring-white/20"
                    fallbackSrc={getAvatarPlaceholder(user?.name || "User", 96)}
                  />
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 lg:w-8 lg:h-8 bg-emerald-400 border-3 border-white rounded-full shadow-lg animate-pulse"></div>
                </div>

                <div className="text-center sm:text-left">
                  <div className="mb-2">
                    <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-white/90 text-sm font-medium backdrop-blur-sm">
                      Welcome Back
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 tracking-tight text-white">
                    {user?.name?.toUpperCase() || "USER"}
                  </h1>
                  <p className="text-white/85 text-base sm:text-lg lg:text-xl font-medium mb-1">
                    {user?.position || "Employee"}
                  </p>
                  <p className="text-white/75 text-sm sm:text-base lg:text-lg">
                    {user?.department || "Department"} •{" "}
                    {user?.tenure || "4 months"} tenure
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Team Overview */}
          <div className="mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                  <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg mr-3 shadow-md">
                    <UserCheck className="h-5 w-5 text-white" />
                  </div>
                  My Team ({subordinatesData.length} Members)
                </h3>
                <button className="text-purple-600 hover:text-purple-700 font-semibold text-sm transition-colors duration-200 flex items-center">
                  Manage Team <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {subordinatesData.map((subordinate) => {
                  const getPerformanceColor = (score) => {
                    if (score >= 90)
                      return "bg-emerald-100 text-emerald-700 ring-emerald-200";
                    if (score >= 80)
                      return "bg-blue-100 text-blue-700 ring-blue-200";
                    if (score >= 70)
                      return "bg-amber-100 text-amber-700 ring-amber-200";
                    return "bg-red-100 text-red-700 ring-red-200";
                  };

                  return (
                    <div
                      key={subordinate.id}
                      onClick={() => handleSubordinateClick(subordinate)}
                      className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all duration-300 cursor-pointer group border border-gray-100 hover:border-purple-200 hover:shadow-md"
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="relative flex-shrink-0">
                          <ImageWithFallback
                            src={subordinate.photo}
                            alt={subordinate.name}
                            className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-md group-hover:scale-105 transition-transform duration-300"
                            fallbackSrc={subordinate.photo}
                          />
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-white rounded-full"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 truncate group-hover:text-purple-700 transition-colors duration-200">
                            {subordinate.name}
                          </h4>
                          <p className="text-gray-600 text-sm truncate">
                            {subordinate.position}
                          </p>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <MoreHorizontal className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>

                      <div className="space-y-3">
                        {/* Performance */}
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">
                            Performance
                          </span>
                          <span
                            className={`text-xs px-2 py-1 rounded-full font-medium ring-1 ${getPerformanceColor(
                              subordinate.performance
                            )}`}
                          >
                            {Math.round(subordinate.performance / 10)}/10
                          </span>
                        </div>

                        {/* Tenure */}
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Tenure</span>
                          <span className="text-sm font-medium text-gray-900">
                            {subordinate.tenure}
                          </span>
                        </div>

                        {/* Current Projects Count */}
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">
                            Active Projects
                          </span>
                          <span className="text-sm font-medium text-purple-600">
                            {subordinate.currentProjects.length} projects
                          </span>
                        </div>
                      </div>

                      {/* Click indicator */}
                      <div className="mt-4 pt-3 border-t border-gray-200 text-center">
                        <span className="text-xs text-gray-500 group-hover:text-purple-600 transition-colors duration-200">
                          Click to view details
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Add team member placeholder */}
                <div className="bg-gray-50 rounded-xl p-4 border-2 border-dashed border-gray-300 hover:border-purple-300 transition-all duration-300 cursor-pointer group">
                  <div className="flex flex-col items-center justify-center h-full text-center py-8">
                    <div className="w-12 h-12 bg-gray-200 group-hover:bg-purple-100 rounded-xl flex items-center justify-center mb-3 transition-colors duration-300">
                      <Plus className="w-6 h-6 text-gray-400 group-hover:text-purple-600 transition-colors duration-300" />
                    </div>
                    <h4 className="font-medium text-gray-600 group-hover:text-purple-700 transition-colors duration-200 mb-1">
                      Add Team Member
                    </h4>
                    <p className="text-sm text-gray-500">Expand your team</p>
                  </div>
                </div>
              </div>

              {/* Team Stats Summary */}
              {/* <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="text-2xl font-bold text-blue-600 mb-1">
                      {Math.round(
                        subordinatesData.reduce(
                          (sum, sub) => sum + sub.performance,
                          0
                        ) /
                          subordinatesData.length /
                          10
                      )}
                      /10
                    </div>
                    <div className="text-sm text-blue-700 font-medium">
                      Avg Performance
                    </div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-100">
                    <div className="text-2xl font-bold text-purple-600 mb-1">
                      {subordinatesData.reduce(
                        (sum, sub) => sum + sub.currentProjects.length,
                        0
                      )}
                    </div>
                    <div className="text-sm text-purple-700 font-medium">
                      Active Projects
                    </div>
                  </div>
                  <div className="text-center p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                    <div className="text-2xl font-bold text-emerald-600 mb-1">
                      100%
                    </div>
                    <div className="text-sm text-emerald-700 font-medium">
                      Team Attendance
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Announcements Section */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center">
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg mr-3 shadow-md">
                      <Bell className="h-5 w-5 text-white" />
                    </div>
                    Important Announcements
                  </h3>
                  <button className="text-purple-600 hover:text-purple-700 font-semibold text-sm transition-colors duration-200 flex items-center">
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>

                <div className="space-y-4">
                  {announcementsData.slice(0, 3).map((announcement) => {
                    const isPriority = announcement.priority === "high";
                    const Icon = isPriority ? AlertCircle : Info;

                    return (
                      <div
                        key={announcement.id}
                        className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300 cursor-pointer group border border-gray-100 hover:border-purple-200"
                      >
                        <div
                          className={`p-2 rounded-lg flex-shrink-0 shadow-sm transition-all duration-300 ${
                            isPriority
                              ? "bg-gradient-to-r from-red-100 to-orange-100 text-red-600 group-hover:scale-110"
                              : "bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-600 group-hover:scale-110"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-900 truncate group-hover:text-purple-700 transition-colors duration-200">
                              {announcement.title}
                            </h4>
                            {isPriority && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 ml-2">
                                Priority
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                            {announcement.description ||
                              "Click to read more details about this announcement."}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500 font-medium">
                              {new Date(announcement.date).toLocaleDateString(
                                "id-ID",
                                {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                }
                              )}
                            </span>
                            <ChevronRight className="h-4 w-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {announcementsData.length > 3 && (
                  <div className="mt-4 pt-4 border-t border-gray-100 text-center">
                    <button className="text-purple-600 hover:text-purple-700 font-semibold text-sm transition-colors duration-200">
                      Load {announcementsData.length - 3} more announcements
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Guide Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                  <div className="p-2 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg mr-3 shadow-md">
                    <BookOpen className="h-5 w-5 text-white" />
                  </div>
                  Quick Guide
                </h3>
                <button className="text-purple-600 hover:text-purple-700 font-semibold text-sm transition-colors duration-200">
                  View More
                </button>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 hover:border-blue-200 transition-all duration-300 cursor-pointer group">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-lg">📱</span>
                    </div>
                    <h4 className="font-semibold text-blue-900 group-hover:text-blue-800 transition-colors duration-200">
                      Getting Started
                    </h4>
                  </div>
                  <p className="text-blue-700 text-sm leading-relaxed">
                    Learn the basics of PERMATA platform and explore key
                    features for talent management.
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-100 hover:border-emerald-200 transition-all duration-300 cursor-pointer group">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-lg">🎯</span>
                    </div>
                    <h4 className="font-semibold text-emerald-900 group-hover:text-emerald-800 transition-colors duration-200">
                      Performance Tips
                    </h4>
                  </div>
                  <p className="text-emerald-700 text-sm leading-relaxed">
                    Best practices to improve your performance rating and
                    achieve career goals.
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl border border-purple-100 hover:border-purple-200 transition-all duration-300 cursor-pointer group">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-lg">👥</span>
                    </div>
                    <h4 className="font-semibold text-purple-900 group-hover:text-purple-800 transition-colors duration-200">
                      Team Management
                    </h4>
                  </div>
                  <p className="text-purple-700 text-sm leading-relaxed">
                    Effective strategies for managing and developing your team
                    members.
                  </p>
                </div>

                <div className="p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-100 hover:border-orange-200 transition-all duration-300 cursor-pointer group">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-lg">📈</span>
                    </div>
                    <h4 className="font-semibold text-orange-900 group-hover:text-orange-800 transition-colors duration-200">
                      Career Development
                    </h4>
                  </div>
                  <p className="text-orange-700 text-sm leading-relaxed">
                    Plan your career path and explore growth opportunities
                    within PERURI.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Timeline Section */}
          <div className="mt-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 flex items-center">
                  <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg mr-3 shadow-md">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  Activity Timeline
                </h3>
                <button className="text-purple-600 hover:text-purple-700 font-semibold text-sm transition-colors duration-200 flex items-center">
                  View Full History <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>

              <div className="space-y-6">
                {timelineData.slice(0, 4).map((item, index) => {
                  const statusConfig = {
                    current: {
                      bgColor: "bg-gradient-to-r from-purple-500 to-indigo-600",
                      ringColor: "ring-purple-200",
                      textColor: "text-purple-700",
                      icon: Activity,
                    },
                    completed: {
                      bgColor: "bg-gradient-to-r from-emerald-500 to-green-600",
                      ringColor: "ring-emerald-200",
                      textColor: "text-emerald-700",
                      icon: CheckCircle,
                    },
                    pending: {
                      bgColor: "bg-gray-300",
                      ringColor: "ring-gray-200",
                      textColor: "text-gray-500",
                      icon: Clock,
                    },
                  };

                  const config =
                    statusConfig[item.status] || statusConfig.pending;
                  const TimelineIcon = config.icon;

                  return (
                    <div
                      key={item.id}
                      className="flex items-start space-x-4 group"
                    >
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div
                          className={`w-10 h-10 rounded-full ${config.bgColor} shadow-lg ring-4 ${config.ringColor} flex items-center justify-center group-hover:scale-110 transition-all duration-300`}
                        >
                          <TimelineIcon className="w-5 h-5 text-white" />
                        </div>
                        {index < timelineData.length - 1 && (
                          <div className="w-0.5 h-12 bg-gradient-to-b from-gray-300 to-gray-200 mt-2"></div>
                        )}
                      </div>

                      <div className="flex-1 pb-6 min-w-0">
                        <div className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all duration-300 border border-gray-100 hover:border-gray-200 group-hover:shadow-md">
                          <div className="flex items-center justify-between mb-3">
                            <h4
                              className={`font-semibold truncate ${config.textColor} group-hover:text-purple-700 transition-colors duration-200`}
                            >
                              {item.title}
                            </h4>
                            <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                              <span
                                className={`text-xs px-2 py-1 rounded-full font-medium ${
                                  item.status === "completed"
                                    ? "bg-emerald-100 text-emerald-700"
                                    : item.status === "current"
                                    ? "bg-purple-100 text-purple-700"
                                    : "bg-gray-100 text-gray-600"
                                }`}
                              >
                                {item.status === "completed"
                                  ? "Completed"
                                  : item.status === "current"
                                  ? "In Progress"
                                  : "Pending"}
                              </span>
                              <span className="text-sm text-gray-500 font-medium">
                                {item.date}
                              </span>
                            </div>
                          </div>
                          <p className="text-gray-600 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {timelineData.length > 4 && (
                <div className="mt-6 pt-4 border-t border-gray-100 text-center">
                  <button className="text-purple-600 hover:text-purple-700 font-semibold text-sm transition-colors duration-200">
                    Load {timelineData.length - 4} more activities
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Subordinate Modal */}
      <SubordinateModal
        subordinate={selectedSubordinate}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};
export default DashboardPage;
