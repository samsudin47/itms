import React, { useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import {
  PermataLogo,
  PermataLogoAnimated,
} from "../components/PermataLogo.jsx";
import {
  Eye,
  EyeOff,
  Lock,
  User,
  Shield,
  TrendingUp,
  BarChart3,
  Target,
  Users,
  CheckCircle2,
  Star,
  Award,
  Sparkles,
} from "lucide-react";

// Background Decorative Components
const BackgroundDecorations = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Animated gradient blobs */}
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
    <div className="absolute top-40 left-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
  </div>
);

// Brand Header Component - Optimized spacing
const BrandHeader = () => (
  <div className="text-center mb-3 lg:mb-4 mx-4 md:mx-6 lg:mx-4 xl:mx-6">
    <div className="inline-flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 bg-white/20 backdrop-blur-sm rounded-xl mb-2 lg:mb-3 shadow-lg transform hover:scale-105 transition-transform duration-300 border border-white/30">
      <PermataLogo
        className="w-7 h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9 text-white"
        color="white"
      />
    </div>
    <h1 className="text-xl sm:text-2xl lg:text-2xl xl:text-3xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent mb-1 lg:mb-2">
      PERMATA
    </h1>
    <p className="text-sm sm:text-base lg:text-base xl:text-lg text-white/90 font-medium mb-1">
      PERURI Management Talent
    </p>
    <p className="text-xs sm:text-sm lg:text-sm xl:text-base text-white/80 mb-1">
      Sistem Manajemen Talenta Terpadu
    </p>
    <p className="text-white/70 text-xs lg:text-xs xl:text-sm">
      Digital Transformation Initiative
    </p>
  </div>
);

// Welcome Content Component - Optimized spacing
const WelcomeContent = () => (
  <div className="mb-3 lg:mb-4 xl:mb-5 mx-4 md:mx-6 lg:mx-4 xl:mx-6">
    <div className="bg-white/10 backdrop-blur-md rounded-xl lg:rounded-2xl p-3 md:p-4 lg:p-4 xl:p-5 shadow-lg border border-white/20 transform hover:scale-[1.01] transition-all duration-300">
      <div className="flex items-center mb-2 lg:mb-3">
        <Sparkles className="w-5 h-5 lg:w-5 lg:h-5 xl:w-6 xl:h-6 text-blue-300 mr-2 lg:mr-3" />
        <h3 className="text-base lg:text-lg xl:text-xl font-bold text-white">
          Mengapa Memilih PERMATA?
        </h3>
      </div>
      <div className="space-y-1.5 lg:space-y-2 text-white/90">
        <div className="flex items-start">
          <CheckCircle2 className="w-4 h-4 lg:w-4 lg:h-4 xl:w-5 xl:h-5 text-green-400 mr-2 lg:mr-3 mt-0.5 flex-shrink-0" />
          <p className="text-sm lg:text-sm xl:text-base">
            Dashboard komprehensif untuk monitoring talenta PERURI
          </p>
        </div>
        <div className="flex items-start">
          <CheckCircle2 className="w-4 h-4 lg:w-4 lg:h-4 xl:w-5 xl:h-5 text-green-400 mr-2 lg:mr-3 mt-0.5 flex-shrink-0" />
          <p className="text-sm lg:text-sm xl:text-base">
            Sistem penilaian kinerja yang objektif dan terstruktur
          </p>
        </div>
        <div className="flex items-start">
          <CheckCircle2 className="w-4 h-4 lg:w-4 lg:h-4 xl:w-5 xl:h-5 text-green-400 mr-2 lg:mr-3 mt-0.5 flex-shrink-0" />
          <p className="text-sm lg:text-sm xl:text-base">
            Pelacakan pengembangan karir dan succession planning
          </p>
        </div>
        <div className="flex items-start">
          <CheckCircle2 className="w-4 h-4 lg:w-4 lg:h-4 xl:w-5 xl:h-5 text-green-400 mr-2 lg:mr-3 mt-0.5 flex-shrink-0" />
          <p className="text-sm lg:text-sm xl:text-base">
            Analytics mendalam untuk pengambilan keputusan strategis
          </p>
        </div>
      </div>
      <div className="mt-2 lg:mt-3 p-2 lg:p-3 xl:p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg border border-blue-400/20">
        <p className="text-xs lg:text-xs xl:text-sm text-white/90 font-medium text-center">
          Platform digital terdepan untuk transformasi manajemen SDM di era
          modern
        </p>
      </div>
    </div>
  </div>
);

// Feature Card Component - Optimized height
const FeatureCard = ({ icon: Icon, title, description, gradient }) => (
  <div className="bg-white/10 backdrop-blur-md rounded-xl lg:rounded-2xl p-3 lg:p-4 xl:p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 group hover:scale-[1.02] hover:bg-white/15">
    <div
      className={`inline-flex items-center justify-center w-8 h-8 lg:w-10 lg:h-10 xl:w-12 xl:h-12 ${gradient} rounded-xl lg:rounded-2xl mb-2 lg:mb-3 xl:mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
    >
      <Icon className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6 text-white" />
    </div>
    <h4 className="text-sm lg:text-base xl:text-lg font-semibold text-white mb-1 lg:mb-2 xl:mb-2 leading-tight">
      {title}
    </h4>
    <p className="text-white/90 text-xs lg:text-sm xl:text-base leading-relaxed">
      {description}
    </p>
  </div>
);

// Features Modal Component
const FeaturesModal = ({ isOpen, onClose }) => {
  const allFeatures = [
    {
      icon: Users,
      title: "Manajemen Talenta",
      description:
        "Kelola profil dan kompetensi karyawan secara komprehensif dengan database terpusat",
      gradient: "bg-gradient-to-br from-blue-500 to-blue-600",
    },
    {
      icon: TrendingUp,
      title: "Pengembangan Karir",
      description:
        "Track progress dan planning karir individual dengan roadmap yang jelas",
      gradient: "bg-gradient-to-br from-green-500 to-green-600",
    },
    {
      icon: BarChart3,
      title: "Penilaian Kinerja",
      description: "Sistem evaluasi dan feedback yang terstruktur dan objektif",
      gradient: "bg-gradient-to-br from-purple-500 to-purple-600",
    },
    {
      icon: Target,
      title: "Goal Setting",
      description:
        "Penetapan dan monitoring target kinerja yang terukur dan achievable",
      gradient: "bg-gradient-to-br from-orange-500 to-orange-600",
    },
    {
      icon: PermataLogo,
      title: "Manajemen Organisasi",
      description:
        "Struktur organisasi yang dinamis dengan mapping kompetensi per posisi",
      gradient: "bg-gradient-to-br from-teal-500 to-teal-600",
    },
    {
      icon: Award,
      title: "Analytics & Reports",
      description:
        "Dashboard analitik dengan insights mendalam untuk strategic decision making",
      gradient: "bg-gradient-to-br from-red-500 to-red-600",
    },
  ];

  // Prevent body scroll when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }

    // Cleanup on unmount
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-modal flex items-center justify-center p-4">
      {/* Enhanced Backdrop with consistent theme */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-purple-900/95 to-slate-900/95 backdrop-blur-xl z-modal-backdrop"
        onClick={onClose}
      ></div>

      {/* Decorative background elements matching login page */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-modal-backdrop">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full mix-blend-screen filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-full mix-blend-screen filter blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-indigo-500/15 to-purple-500/15 rounded-full mix-blend-screen filter blur-3xl animate-pulse animation-delay-4000"></div>
      </div>

      {/* Modal Content with premium glass morphism design */}
      <div className="relative z-modal-content modal-enter max-w-5xl w-full max-h-[90vh] overflow-hidden">
        {/* Modal container with gradient background */}
        <div className="bg-gradient-to-br from-white/95 via-white/98 to-purple-50/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/30 overflow-hidden">
          {/* Header with gradient background */}
          <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 p-6 relative overflow-hidden">
            {/* Header decorative elements */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 animate-pulse"></div>
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>

            <div className="relative flex items-center justify-between">
              <div className="flex items-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl mr-4 shadow-lg">
                  <PermataLogo className="w-7 h-7 text-white" color="white" />
                </div>
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-white mb-1">
                    Fitur Unggulan PERMATA
                  </h2>
                  <p className="text-white/90 text-sm lg:text-base">
                    Sistem Manajemen Talenta Terpadu PERURI
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-3 hover:bg-white/20 rounded-xl transition-all duration-300 group z-modal-close backdrop-blur-sm border border-white/20"
              >
                <svg
                  className="w-6 h-6 text-white group-hover:scale-110 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>
          </div>

          {/* Content area with scrollable body */}
          <div className="p-6 lg:p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
            {/* Feature grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allFeatures.map((feature, index) => (
                <div key={index} className="group cursor-pointer">
                  {/* Feature card with premium glass effect */}
                  <div className="bg-gradient-to-br from-white/80 via-white/90 to-gray-50/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200/50 group-hover:scale-[1.02] group-hover:border-purple-200/50 relative overflow-hidden">
                    {/* Card decorative background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Icon container */}
                    <div className="relative z-10">
                      <div
                        className={`inline-flex items-center justify-center w-14 h-14 ${feature.gradient} rounded-2xl mb-4 group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-xl`}
                      >
                        <feature.icon className="w-7 h-7 text-white" />
                      </div>

                      {/* Content */}
                      <h4 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-purple-700 transition-colors duration-300">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                        {feature.description}
                      </p>

                      {/* Hover indicator */}
                      <div className="mt-4 flex items-center text-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                        <span className="text-sm font-medium">
                          Pelajari lebih lanjut
                        </span>
                        <svg
                          className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                          ></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer with action buttons */}
          <div className="bg-gradient-to-r from-gray-50/90 via-white/95 to-gray-50/90 backdrop-blur-xl border-t border-gray-200/50 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center text-gray-600">
              <Shield className="w-5 h-5 text-green-500 mr-2" />
              <span className="text-sm">
                Platform terpercaya dengan keamanan tingkat enterprise
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-medium rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-300 transform hover:scale-105 shadow-lg text-sm"
              >
                Tutup
              </button>
              <button
                onClick={onClose}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-sm"
              >
                Mulai Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Feature Cards Grid - Optimized for tablet/laptop
const FeatureCards = ({ showFeaturesModal, setShowFeaturesModal }) => {
  const mainFeatures = [
    {
      icon: Users,
      title: "Manajemen Talenta",
      description: "Kelola profil dan kompetensi karyawan secara komprehensif",
      gradient: "bg-gradient-to-br from-blue-500 to-blue-600",
    },
    {
      icon: TrendingUp,
      title: "Pengembangan Karir",
      description:
        "Track progress dan planning karir individual dengan roadmap yang jelas",
      gradient: "bg-gradient-to-br from-green-500 to-green-600",
    },
  ];

  return (
    <div className="mx-4 md:mx-6 lg:mx-4 xl:mx-6">
      <h3 className="text-base lg:text-base xl:text-lg font-bold text-white mb-2 lg:mb-3 text-center">
        Fitur Unggulan Platform
      </h3>

      {/* Main features - Only 2 for tablet/laptop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-3 xl:gap-3 mb-3">
        {mainFeatures.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>

      {/* View all features button */}
      <div className="text-center">
        <button
          onClick={() => setShowFeaturesModal(true)}
          className="inline-flex items-center px-4 py-2 lg:px-5 lg:py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-medium rounded-lg lg:rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 group"
        >
          <span className="text-sm lg:text-base">Lihat Semua Fitur</span>
          <svg
            className="w-4 h-4 lg:w-5 lg:h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  );
};

// Welcome Section (Left Side for Desktop) - Optimized height
const WelcomeSection = ({ showFeaturesModal, setShowFeaturesModal }) => (
  <div className="hidden lg:flex lg:w-1/2 lg:flex-col lg:justify-center lg:px-6 xl:px-8 2xl:px-10 lg:py-6 xl:py-8 lg:h-screen lg:overflow-hidden relative">
    {/* Enhanced background for welcome section with consistent styling */}
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-white/3 to-white/5 backdrop-blur-lg"></div>

    <div className="relative z-10 max-w-lg xl:max-w-xl 2xl:max-w-2xl mx-auto w-full">
      <div className="space-y-4 lg:space-y-5 xl:space-y-6">
        <BrandHeader />
        <WelcomeContent />
        <FeatureCards
          showFeaturesModal={showFeaturesModal}
          setShowFeaturesModal={setShowFeaturesModal}
        />
      </div>
    </div>
  </div>
);

// Login Form Header - Optimized
const LoginFormHeader = () => (
  <div className="text-center mb-3 lg:mb-4">
    <div className="lg:hidden mb-3 lg:mb-4">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl mb-3 shadow-lg">
        <PermataLogo className="w-9 h-9 text-white" color="white" />
      </div>
      <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
        PERMATA
      </h1>
      <p className="text-gray-600 font-medium mb-1">PERURI Management Talent</p>
      <p className="text-gray-500 text-sm">Masuk ke akun Anda</p>
    </div>
    <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 mb-1 lg:mb-2">
      Selamat Datang
    </h2>
    <p className="text-gray-600 text-base lg:text-lg">
      Silakan masuk dengan akun Anda
    </p>
  </div>
);

// Demo Credentials Component - Optimized
const DemoCredentials = ({ onDemoLogin }) => (
  <div className="bg-gradient-to-r from-purple-50/90 to-blue-50/90 rounded-xl lg:rounded-2xl p-3 lg:p-4 mb-3 lg:mb-4 border border-purple-200/60 backdrop-blur-sm">
    <div className="flex items-center justify-between">
      <div className="flex items-center">
        <div className="w-9 h-9 lg:w-10 lg:h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mr-3 shadow-md">
          <Star className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
        </div>
        <div>
          <p className="text-sm lg:text-base font-semibold text-gray-800">
            Demo Login sebagai Melinda Utami
          </p>
          <p className="text-xs lg:text-sm text-gray-600">
            Kepala Seksi SDMS - PERURI
          </p>
        </div>
      </div>
      <button
        onClick={onDemoLogin}
        className="px-3 lg:px-4 py-2 lg:py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm lg:text-base font-medium rounded-lg lg:rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
      >
        Coba Demo
      </button>
    </div>
  </div>
);

// Error Display Component
const ErrorDisplay = ({ error }) => {
  if (!error) return null;

  return (
    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center">
      <Shield className="w-5 h-5 mr-2 flex-shrink-0" />
      <span className="text-sm">{error}</span>
    </div>
  );
};

// Form Input Component
const FormInput = ({
  label,
  type,
  name,
  value,
  onChange,
  placeholder,
  icon: Icon,
  showPassword,
  onTogglePassword,
  required = false,
}) => (
  <div className="space-y-2">
    <label
      htmlFor={name}
      className="text-sm lg:text-base font-medium text-gray-700 flex items-center"
    >
      <Icon className="w-4 h-4 lg:w-5 lg:h-5 mr-2 text-purple-600" />
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <div className="relative group">
      <input
        id={name}
        name={name}
        type={type === "password" && showPassword ? "text" : type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 lg:py-4 border border-gray-300 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm focus:bg-white text-gray-900 placeholder-gray-500 text-base lg:text-lg hover:shadow-lg hover:shadow-purple-500/20 hover:border-purple-400 focus:shadow-xl focus:shadow-purple-500/30"
      />
      {type === "password" && (
        <button
          type="button"
          onClick={onTogglePassword}
          className="absolute right-3 lg:right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-purple-600 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 rounded-full p-1"
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5 lg:w-6 lg:h-6" />
          ) : (
            <Eye className="w-5 h-5 lg:w-6 lg:h-6" />
          )}
        </button>
      )}
    </div>
  </div>
);

// Form Options Component
const FormOptions = ({ rememberMe, onChange }) => (
  <div className="flex items-center justify-between">
    <label className="flex items-center">
      <input
        type="checkbox"
        checked={rememberMe}
        onChange={onChange}
        className="w-4 h-4 lg:w-5 lg:h-5 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500 focus:ring-2"
      />
      <span className="ml-2 text-sm lg:text-base text-gray-600">
        Ingat saya
      </span>
    </label>
    <button
      type="button"
      className="text-sm lg:text-base text-purple-600 hover:text-purple-800 transition-colors"
    >
      Lupa password?
    </button>
  </div>
);

// Submit Button Component
const SubmitButton = ({ loading }) => (
  <button
    type="submit"
    disabled={loading}
    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 lg:py-4 px-4 lg:px-6 rounded-lg lg:rounded-xl hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg text-base lg:text-lg"
  >
    {loading ? (
      <div className="flex items-center justify-center">
        <div className="w-5 h-5 lg:w-6 lg:h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
        Memproses...
      </div>
    ) : (
      "Masuk"
    )}
  </button>
);

// Login Form Footer - Optimized
const LoginFormFooter = () => (
  <div className="mt-6 lg:mt-8 text-center">
    <div className="flex items-center justify-center mb-3">
      <Shield className="w-4 h-4 lg:w-5 lg:h-5 text-green-500 mr-2" />
      <span className="text-xs lg:text-sm text-gray-500">
        Koneksi Anda dilindungi dengan enkripsi end-to-end
      </span>
    </div>
    <p className="text-xs lg:text-sm text-gray-400 mb-1">
      © 2025 PERMATA - PERURI Management Talent
    </p>
    <p className="text-xs lg:text-sm text-gray-400">
      Platform terpercaya untuk mengelola talenta IT
    </p>
  </div>
);

// Mobile Features Section - Hidden on tablet/laptop to prevent overflow
const MobileFeatures = () => (
  <div className="block sm:hidden mt-6 px-4 pb-8 relative">
    {/* Consistent background with rest of the page */}
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-white/3 to-white/5 backdrop-blur-lg"></div>

    <div className="relative z-10">
      <h3 className="text-lg font-bold text-white mb-4 text-center">
        Fitur Utama Platform
      </h3>
      <div className="space-y-3 max-w-md mx-auto">
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 shadow-lg border border-white/20 transform hover:scale-105 transition-all duration-300 hover:bg-white/15">
          <div className="flex items-center mb-2">
            <div className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg mr-3 flex-shrink-0 shadow-md">
              <Users className="w-4 h-4 text-white" />
            </div>
            <h4 className="font-semibold text-white text-sm">
              Manajemen Talenta
            </h4>
          </div>
          <p className="text-sm text-white/90 leading-relaxed">
            Kelola profil dan kompetensi karyawan secara komprehensif
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 shadow-lg border border-white/20 transform hover:scale-105 transition-all duration-300 hover:bg-white/15">
          <div className="flex items-center mb-2">
            <div className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg mr-3 flex-shrink-0 shadow-md">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <h4 className="font-semibold text-white text-sm">
              Pengembangan Karir
            </h4>
          </div>
          <p className="text-sm text-white/90 leading-relaxed">
            Track progress dan planning karir individual
          </p>
        </div>

        <div className="text-center mt-4 p-3">
          <p className="text-sm text-white/80 font-medium">
            Dan masih banyak fitur lainnya...
          </p>
        </div>
      </div>
    </div>
  </div>
);

// Main Login Form Container
const LoginForm = ({
  formData,
  onSubmit,
  onChange,
  onDemoLogin,
  showPassword,
  onTogglePassword,
  loading,
  error,
}) => (
  <div className="lg:w-1/2 flex flex-col justify-center py-4 sm:py-6 lg:py-0 xl:py-0 px-4 sm:px-6 lg:px-6 xl:px-8 min-h-screen lg:h-screen relative lg:overflow-hidden">
    {/* Enhanced background for form area with consistent styling */}
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-white/3 to-white/5 backdrop-blur-lg"></div>

    <div className="relative z-10 mx-auto w-full max-w-sm sm:max-w-md lg:max-w-md xl:max-w-lg flex justify-center items-center h-full">
      {/* Premium glass container with enhanced styling */}
      <div className="relative group">
        {/* Outer glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 rounded-3xl blur-lg opacity-25 group-hover:opacity-40 transition-all duration-300"></div>

        {/* Main form container */}
        <div className="relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-5 xl:p-6 border border-white/50 transform hover:scale-[1.01] transition-all duration-300 hover:shadow-purple-500/25">
          {/* Inner subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-purple-500/5 rounded-2xl pointer-events-none"></div>

          <div className="relative z-10">
            <LoginFormHeader />

            <DemoCredentials onDemoLogin={onDemoLogin} />

            <form
              onSubmit={onSubmit}
              className="space-y-3 sm:space-y-4 lg:space-y-4"
            >
              <ErrorDisplay error={error} />

              <FormInput
                label="Username"
                type="text"
                name="username"
                value={formData.username}
                onChange={onChange}
                placeholder="Masukkan username Anda"
                icon={User}
                required
              />

              <FormInput
                label="Password"
                type="password"
                name="password"
                value={formData.password}
                onChange={onChange}
                placeholder="Masukkan password Anda"
                icon={Lock}
                showPassword={showPassword}
                onTogglePassword={onTogglePassword}
                required
              />

              <FormOptions
                rememberMe={formData.rememberMe}
                onChange={(e) =>
                  onChange({
                    target: { name: "rememberMe", value: e.target.checked },
                  })
                }
              />

              <SubmitButton loading={loading} />
            </form>

            <LoginFormFooter />
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Main LoginPage Component
const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showFeaturesModal, setShowFeaturesModal] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(""); // Clear error when user starts typing
  };

  const handleDemoLogin = () => {
    setFormData((prev) => ({
      ...prev,
      username: "melinda.utami",
      password: "permata123",
    }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await login(
        formData.username,
        formData.password,
        formData.rememberMe
      );

      if (result.success) {
        const from = location.state?.from?.pathname || "/dashboard";
        navigate(from, { replace: true });
      } else {
        setError(result.error);
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("Terjadi kesalahan sistem. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Enhanced Background with Multiple Layers */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 -z-10"></div>

      {/* Talent Management themed background pattern */}
      <div className="fixed inset-0 opacity-20 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-600/30 via-blue-600/20 to-indigo-800/30"></div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(139, 92, 246, 0.3) 0%, transparent 50%),
            linear-gradient(135deg, rgba(67, 56, 202, 0.1) 0%, rgba(29, 78, 216, 0.1) 100%)
          `,
          }}
        ></div>
      </div>

      {/* Professional network pattern overlay */}
      <div className="fixed inset-0 opacity-10 -z-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="talent-grid"
              x="0"
              y="0"
              width="100"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="50" cy="50" r="2" fill="white" opacity="0.5" />
              <circle cx="0" cy="0" r="1" fill="white" opacity="0.3" />
              <circle cx="100" cy="0" r="1" fill="white" opacity="0.3" />
              <circle cx="0" cy="100" r="1" fill="white" opacity="0.3" />
              <circle cx="100" cy="100" r="1" fill="white" opacity="0.3" />
              <line
                x1="50"
                y1="50"
                x2="0"
                y2="0"
                stroke="white"
                strokeWidth="0.5"
                opacity="0.2"
              />
              <line
                x1="50"
                y1="50"
                x2="100"
                y2="0"
                stroke="white"
                strokeWidth="0.5"
                opacity="0.2"
              />
              <line
                x1="50"
                y1="50"
                x2="0"
                y2="100"
                stroke="white"
                strokeWidth="0.5"
                opacity="0.2"
              />
              <line
                x1="50"
                y1="50"
                x2="100"
                y2="100"
                stroke="white"
                strokeWidth="0.5"
                opacity="0.2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#talent-grid)" />
        </svg>
      </div>

      {/* Animated floating elements representing talent management concepts */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        {/* Floating talent icons */}
        <div className="absolute top-20 left-10 animate-float">
          <Users className="w-8 h-8 text-white/20" />
        </div>
        <div className="absolute top-40 right-20 animate-float animation-delay-2000">
          <TrendingUp className="w-6 h-6 text-white/20" />
        </div>
        <div className="absolute bottom-40 left-20 animate-float animation-delay-4000">
          <Target className="w-7 h-7 text-white/20" />
        </div>
        <div className="absolute bottom-20 right-10 animate-float">
          <Award className="w-5 h-5 text-white/20" />
        </div>
        <div className="absolute top-60 left-1/4 animate-float animation-delay-2000">
          <BarChart3 className="w-6 h-6 text-white/20" />
        </div>

        {/* Enhanced animated gradient blobs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-500/30 to-blue-500/30 rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-500/30 to-indigo-500/30 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Main content container with conditional blur */}
      <div
        className={`relative z-10 min-h-screen flex flex-col lg:flex-row lg:h-screen lg:overflow-hidden transition-all duration-300 ${
          showFeaturesModal ? "blur-sm" : ""
        }`}
      >
        {/* Left Side - Welcome Section (Desktop Only) */}
        <WelcomeSection
          showFeaturesModal={showFeaturesModal}
          setShowFeaturesModal={setShowFeaturesModal}
        />

        {/* Right Side - Login Form with enhanced container */}
        <LoginForm
          formData={formData}
          onSubmit={handleSubmit}
          onChange={handleChange}
          onDemoLogin={handleDemoLogin}
          showPassword={showPassword}
          onTogglePassword={() => setShowPassword(!showPassword)}
          loading={loading}
          error={error}
        />

        {/* Mobile Features Section - Inside main container for mobile only */}
        <MobileFeatures />
      </div>

      {/* Features Modal - Outside main content for proper z-index */}
      <FeaturesModal
        isOpen={showFeaturesModal}
        onClose={() => setShowFeaturesModal(false)}
      />
    </div>
  );
};

export default LoginPage;
