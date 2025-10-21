import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Calendar,
  TrendingUp,
  BarChart3,
  ArrowRight,
  Building,
  UserCheck,
  Star,
  Activity,
} from "lucide-react";

const TalentPage = () => {
  const navigate = useNavigate();

  // Menu cards data with modern design
  const talentMenus = [
    {
      id: "talent-source",
      title: "Talent Source",
      description: "Kelola karyawan yang memenuhi kriteria talent",
      icon: UserCheck,
      color: "from-purple-500 to-purple-600",
      hoverColor: "hover:from-purple-600 hover:to-purple-700",
      bgGradient: "bg-gradient-to-br from-purple-50 to-purple-100",
      route: "/talent/source",
      stats: "124",
      subtitle: "qualified employees",
    },
    {
      id: "talent-classification",
      title: "Talent Classification",
      description: "Klasifikasi dan kategorisasi talent berdasarkan matrix",
      icon: BarChart3,
      color: "from-blue-500 to-blue-600",
      hoverColor: "hover:from-blue-600 hover:to-blue-700",
      bgGradient: "bg-gradient-to-br from-blue-50 to-blue-100",
      route: "/talent/classification",
      stats: "9",
      subtitle: "classification types",
    },
    {
      id: "talent-finalization",
      title: "Talent Selection",
      description: "Finalisasi dan tracking talent terpilih untuk development",
      icon: Star,
      color: "from-emerald-500 to-emerald-600",
      hoverColor: "hover:from-emerald-600 hover:to-emerald-700",
      bgGradient: "bg-gradient-to-br from-emerald-50 to-emerald-100",
      route: "/talent/finalization",
      stats: "45",
      subtitle: "finalized talents",
    },
  ];

  const handleMenuClick = (route) => {
    navigate(route);
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-gray-50 to-gray-100/50">
      {/* Main Container with proper padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-purple-700 rounded-2xl p-8 text-white shadow-xl border border-purple-200/20 relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-white/10 to-white/5 rounded-full mix-blend-overlay filter blur-xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full mix-blend-overlay filter blur-xl"></div>
          </div>

          <div className="max-w-4xl relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-1">Talent Management</h1>
                <div className="flex items-center gap-2 text-purple-100">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">System Active</span>
                </div>
              </div>
            </div>

            <p className="text-purple-100 text-lg mb-6 leading-relaxed">
              Kelola dan kembangkan talenta terbaik dalam organisasi Anda dengan
              sistem terintegrasi
            </p>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3">
                <Calendar className="w-5 h-5 text-purple-200" />
                <div className="text-sm">
                  <span className="text-purple-200">Target Completion:</span>
                  <span className="font-semibold ml-2">01 Oktober 2025</span>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3">
                <Activity className="w-5 h-5 text-purple-200" />
                <div className="text-sm">
                  <span className="text-purple-200">Last Updated:</span>
                  <span className="font-semibold ml-2">Today, 10:30 AM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="bg-gradient-to-r from-white to-gray-50 rounded-2xl p-8 border border-gray-200 shadow-lg">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Building className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Divisi Sumber Daya Manusia
              </h3>
              <p className="text-gray-600 font-medium">
                Talent Management System - Version 2.0
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-700 leading-relaxed">
              Sistem terintegrasi untuk mengelola talenta organisasi dengan
              fokus pada identifikasi, klasifikasi, dan pengembangan karyawan
              berpotensi tinggi melalui pendekatan data-driven dan best
              practices dalam talent management.
            </p>
          </div>
        </div>

        {/* Main Menu Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {talentMenus.map((menu) => {
            const IconComponent = menu.icon;

            return (
              <button
                key={menu.id}
                onClick={() => handleMenuClick(menu.route)}
                className={`${menu.bgGradient} rounded-3xl p-8 border border-gray-100 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group text-left w-full relative overflow-hidden`}
              >
                {/* Background decorative elements */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-20 h-20 bg-white/10 rounded-full mix-blend-overlay filter blur-xl"></div>
                  <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-gradient-to-br from-white/5 to-white/10 rounded-full mix-blend-overlay filter blur-xl"></div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-18 h-18 rounded-2xl bg-gradient-to-br ${menu.color} flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 border border-white/20`}
                    >
                      <IconComponent className="w-9 h-9 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors">
                        {menu.stats}
                      </div>
                      <div className="text-sm text-gray-600 font-medium">
                        {menu.subtitle}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors">
                    {menu.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                    {menu.description}
                  </p>

                  <div
                    className={`w-full bg-gradient-to-r ${menu.color} ${menu.hoverColor} text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl group-hover:-translate-y-1`}
                  >
                    Kelola Sekarang
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TalentPage;
