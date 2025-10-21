import React from 'react';
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Award, 
  Target, 
  TrendingUp,
  Clock,
  Star,
  CheckCircle,
  Briefcase
} from 'lucide-react';
import { ImageWithFallback } from '../utils/imageUtils.jsx';

const SubordinateModal = ({ subordinate, isOpen, onClose }) => {
  if (!isOpen || !subordinate) return null;

  const getPerformanceColor = (score) => {
    if (score >= 90) return 'text-emerald-600 bg-emerald-50 ring-emerald-200';
    if (score >= 80) return 'text-blue-600 bg-blue-50 ring-blue-200';
    if (score >= 70) return 'text-amber-600 bg-amber-50 ring-amber-200';
    return 'text-red-600 bg-red-50 ring-red-200';
  };

  const getPerformanceLabel = (score) => {
    if (score >= 90) return 'Outstanding';
    if (score >= 80) return 'Exceeds Expectations';
    if (score >= 70) return 'Meets Expectations';
    return 'Needs Improvement';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-blue-600 relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full mix-blend-multiply filter blur-xl"></div>
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full mix-blend-multiply filter blur-xl"></div>
            </div>
            
            <div className="relative z-10 p-6">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors duration-200 text-white hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              
              {/* Profile section */}
              <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="relative flex-shrink-0">
                  <ImageWithFallback
                    src={subordinate.photo}
                    alt={subordinate.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-4 border-white/30 shadow-xl mx-auto sm:mx-0"
                    fallbackSrc={subordinate.photo}
                  />
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-emerald-400 border-3 border-white rounded-full shadow-lg"></div>
                </div>
                
                <div className="text-center sm:text-left flex-1">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">
                    {subordinate.name}
                  </h2>
                  <p className="text-white/90 text-lg font-semibold mb-1">
                    {subordinate.position}
                  </p>
                  <p className="text-white/80 text-base">
                    {subordinate.department} • {subordinate.tenure} tenure
                  </p>
                </div>
                
                {/* Performance badge */}
                <div className="text-center sm:text-right">
                  <div className="bg-white/15 backdrop-blur-md rounded-xl p-4 border border-white/30">
                    <div className="text-2xl font-bold text-white mb-1">
                      {subordinate.performance}%
                    </div>
                    <div className="text-white/80 text-sm font-medium">
                      Performance
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            
            {/* Contact Information */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <User className="w-5 h-5 mr-2 text-purple-600" />
                Contact Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="font-medium text-gray-900 truncate">{subordinate.email}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Phone className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-gray-500">Phone</div>
                    <div className="font-medium text-gray-900">{subordinate.phone}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-orange-600 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-gray-500">Join Date</div>
                    <div className="font-medium text-gray-900">
                      {new Date(subordinate.joinDate).toLocaleDateString('id-ID', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-purple-600 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-gray-500">Performance Rating</div>
                    <div className={`font-semibold text-sm px-2 py-1 rounded-full ring-2 inline-block ${getPerformanceColor(subordinate.performance)}`}>
                      {getPerformanceLabel(subordinate.performance)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Skills */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Star className="w-5 h-5 mr-2 text-purple-600" />
                Skills & Expertise
              </h3>
              <div className="flex flex-wrap gap-2">
                {subordinate.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-medium ring-1 ring-purple-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Current Projects */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Briefcase className="w-5 h-5 mr-2 text-purple-600" />
                Current Projects
              </h3>
              <div className="space-y-2">
                {subordinate.currentProjects.map((project, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <Target className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="text-blue-900 font-medium">{project}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Achievements */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-purple-600" />
                Key Achievements
              </h3>
              <div className="space-y-3">
                {subordinate.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-emerald-900 leading-relaxed">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <div className="border-t border-gray-100 p-6 bg-gray-50">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">
                Last updated: {new Date().toLocaleDateString('id-ID')}
              </div>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors duration-200 flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Message
                </button>
                <button className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors duration-200">
                  View Full Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubordinateModal;
