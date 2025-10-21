import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ImageWithFallback, getAvatarPlaceholder } from '../utils/imageUtils.jsx';
import { 
  User, 
  Mail, 
  Building, 
  Calendar, 
  Award, 
  Edit3, 
  Save, 
  X, 
  Phone, 
  MapPin, 
  Briefcase, 
  Clock, 
  Star, 
  Shield, 
  Camera, 
  Key, 
  Users, 
  Settings,
  Activity,
  TrendingUp,
  Target,
  CheckCircle,
  Badge
} from 'lucide-react';

const ProfilePage = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    position: user?.position || '',
    department: user?.department || '',
    phone: '081234567890',
    address: 'Jakarta, Indonesia',
    birthDate: '1990-05-15',
    joinDate: '2020-01-15',
    bio: 'Experienced professional with strong leadership skills and a passion for innovation. Dedicated to driving results and fostering team collaboration.',
    skills: ['Leadership', 'Project Management', 'Strategic Planning', 'Team Building'],
    languages: ['Indonesian', 'English', 'Mandarin']
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    console.log('Saving profile data:', formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      position: user?.position || '',
      department: user?.department || '',
      phone: '081234567890',
      address: 'Jakarta, Indonesia',
      birthDate: '1990-05-15',
      joinDate: '2020-01-15',
      bio: 'Experienced professional with strong leadership skills and a passion for innovation. Dedicated to driving results and fostering team collaboration.',
      skills: ['Leadership', 'Project Management', 'Strategic Planning', 'Team Building'],
      languages: ['Indonesian', 'English', 'Mandarin']
    });
    setIsEditing(false);
  };

  const profileStats = [
    {
      title: 'Performance Score',
      value: `${user?.performance || 92}%`,
      icon: TrendingUp,
      color: 'from-emerald-500 to-green-600',
      change: '+5%',
      description: 'vs last quarter'
    },
    {
      title: 'Projects Completed',
      value: '24',
      icon: CheckCircle,
      color: 'from-blue-500 to-cyan-600',
      change: '+3',
      description: 'this year'
    },
    {
      title: 'Team Rating',
      value: '4.8/5',
      icon: Star,
      color: 'from-purple-500 to-violet-600',
      change: '+0.2',
      description: 'peer review'
    },
    {
      title: 'Experience',
      value: user?.tenure || '4 years',
      icon: Award,
      color: 'from-orange-500 to-amber-600',
      change: 'Active',
      description: 'total experience'
    }
  ];

  const quickActions = [
    {
      title: 'Change Password',
      description: 'Update your security credentials',
      icon: Key,
      color: 'from-red-500 to-red-600'
    },
    {
      title: 'Privacy Settings',
      description: 'Manage your privacy preferences',
      icon: Shield,
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'View Organization',
      description: 'See your team structure',
      icon: Building,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Activity Log',
      description: 'Review your recent activities',
      icon: Activity,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Modern Header with Profile Hero Section */}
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
              {/* Profile Section */}
              <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-6 lg:mb-0">
                <div className="relative flex-shrink-0">
                  <ImageWithFallback
                    src={user?.photo || getAvatarPlaceholder(user?.name || 'User', 96)}
                    alt={user?.name || 'User'}
                    className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-2xl object-cover border-4 border-white/30 shadow-2xl mx-auto sm:mx-0 ring-4 ring-white/20"
                    fallbackSrc={getAvatarPlaceholder(user?.name || 'User', 96)}
                  />
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 lg:w-8 lg:h-8 bg-emerald-400 border-3 border-white rounded-full shadow-lg animate-pulse"></div>
                  <button className="absolute top-2 right-2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-200 group">
                    <Camera className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                  </button>
                </div>
                
                <div className="text-center sm:text-left">
                  <div className="mb-2">
                    <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-white/90 text-sm font-medium backdrop-blur-sm">
                      Profile Overview
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 tracking-tight text-white">
                    {formData.name?.toUpperCase() || 'USER PROFILE'}
                  </h1>
                  <p className="text-white/85 text-base sm:text-lg lg:text-xl font-medium mb-1">
                    {formData.position || 'Employee'}
                  </p>
                  <p className="text-white/75 text-sm sm:text-base lg:text-lg mb-3">
                    {formData.department || 'Department'} • {user?.tenure || '4 years'} experience
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                    {formData.skills.slice(0, 3).map((skill) => (
                      <span key={skill} className="px-2 py-1 bg-white/15 backdrop-blur-sm rounded-lg text-white/90 text-xs font-medium border border-white/20">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {!isEditing ? (
                  <div className="space-y-3 sm:space-y-0 sm:space-x-3 sm:flex">
                    <button
                      onClick={() => setIsEditing(true)}
                      className="bg-white text-purple-600 px-6 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200 flex items-center justify-center space-x-2 font-semibold shadow-lg transform hover:scale-105 w-full sm:w-auto"
                    >
                      <Edit3 className="h-5 w-5" />
                      <span>Edit Profile</span>
                    </button>
                    <button className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-6 py-3 rounded-xl hover:bg-white/30 transition-all duration-200 flex items-center justify-center space-x-2 font-medium w-full sm:w-auto">
                      <Settings className="h-5 w-5" />
                      <span>Settings</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex space-x-3">
                    <button
                      onClick={handleSave}
                      className="bg-white text-purple-600 px-6 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200 flex items-center space-x-2 font-semibold shadow-lg transform hover:scale-105"
                    >
                      <Save className="h-5 w-5" />
                      <span>Save Changes</span>
                    </button>
                    <button
                      onClick={handleCancel}
                      className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-6 py-3 rounded-xl hover:bg-white/30 transition-all duration-200 flex items-center space-x-2 font-medium"
                    >
                      <X className="h-5 w-5" />
                      <span>Cancel</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Performance Overview Stats */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Profile Statistics</h2>
              <div className="flex items-center space-x-2">
                <Badge className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-500 font-medium">Last updated: Today</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {profileStats.map((stat) => (
                <div key={stat.title} className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-gray-100 hover:border-gray-200 card-hover">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} shadow-lg`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                      <div className="text-sm text-emerald-600 font-semibold">
                        {stat.change}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{stat.title}</h3>
                    <p className="text-gray-600 text-sm">{stat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Profile Information and Details */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            
            {/* Main Profile Form */}
            <div className="xl:col-span-2 space-y-8">
              
              {/* Personal Information */}
              <div className="bg-white rounded-2xl shadow-soft border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                      <User className="w-6 h-6 text-purple-600" />
                      <span>Personal Information</span>
                    </h3>
                    {isEditing && (
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 text-sm font-medium rounded-full border border-blue-200">
                        Edit Mode Active
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>Full Name</span>
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                          placeholder="Enter your full name"
                        />
                      ) : (
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                          <p className="text-gray-900 font-medium">{formData.name}</p>
                        </div>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center space-x-2">
                        <Mail className="w-4 h-4" />
                        <span>Email Address</span>
                      </label>
                      {isEditing ? (
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                          placeholder="Enter your email"
                        />
                      ) : (
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                          <p className="text-gray-900 font-medium">{formData.email}</p>
                        </div>
                      )}
                    </div>

                    {/* Position */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center space-x-2">
                        <Briefcase className="w-4 h-4" />
                        <span>Position</span>
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="position"
                          value={formData.position}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                          placeholder="Enter your position"
                        />
                      ) : (
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                          <p className="text-gray-900 font-medium">{formData.position}</p>
                        </div>
                      )}
                    </div>

                    {/* Department */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center space-x-2">
                        <Building className="w-4 h-4" />
                        <span>Department</span>
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="department"
                          value={formData.department}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                          placeholder="Enter your department"
                        />
                      ) : (
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                          <p className="text-gray-900 font-medium">{formData.department}</p>
                        </div>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center space-x-2">
                        <Phone className="w-4 h-4" />
                        <span>Phone Number</span>
                      </label>
                      {isEditing ? (
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                          placeholder="Enter your phone number"
                        />
                      ) : (
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                          <p className="text-gray-900 font-medium">{formData.phone}</p>
                        </div>
                      )}
                    </div>

                    {/* Address */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>Address</span>
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                          placeholder="Enter your address"
                        />
                      ) : (
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                          <p className="text-gray-900 font-medium">{formData.address}</p>
                        </div>
                      )}
                    </div>

                    {/* Birth Date */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>Birth Date</span>
                      </label>
                      {isEditing ? (
                        <input
                          type="date"
                          name="birthDate"
                          value={formData.birthDate}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                        />
                      ) : (
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                          <p className="text-gray-900 font-medium">{new Date(formData.birthDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                      )}
                    </div>

                    {/* Join Date */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>Join Date</span>
                      </label>
                      {isEditing ? (
                        <input
                          type="date"
                          name="joinDate"
                          value={formData.joinDate}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                        />
                      ) : (
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                          <p className="text-gray-900 font-medium">{new Date(formData.joinDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bio Section */}
              <div className="bg-white rounded-2xl shadow-soft border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                    <Badge className="w-6 h-6 text-purple-600" />
                    <span>Professional Bio</span>
                  </h3>
                </div>
                <div className="p-6">
                  {isEditing ? (
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white resize-none"
                      placeholder="Tell us about yourself and your professional background..."
                    />
                  ) : (
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <p className="text-gray-700 leading-relaxed">{formData.bio}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Skills and Languages */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Skills */}
                <div className="bg-white rounded-2xl shadow-soft border border-gray-100">
                  <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
                      <Target className="w-5 h-5 text-purple-600" />
                      <span>Skills</span>
                    </h3>
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.map((skill) => (
                        <span key={skill} className="px-3 py-2 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium border border-purple-200 hover:bg-purple-100 transition-colors">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Languages */}
                <div className="bg-white rounded-2xl shadow-soft border border-gray-100">
                  <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
                      <Users className="w-5 h-5 text-purple-600" />
                      <span>Languages</span>
                    </h3>
                  </div>
                  <div className="p-6">
                    <div className="space-y-3">
                      {formData.languages.map((language) => (
                        <div key={language} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <span className="text-gray-900 font-medium">{language}</span>
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={`${language}-star-${i}`} className={`w-4 h-4 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Profile Picture and Quick Actions */}
            <div className="space-y-8">
              
              {/* Profile Picture Card */}
              <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
                <div className="p-6 text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center justify-center space-x-2">
                    <Camera className="w-5 h-5 text-purple-600" />
                    <span>Profile Photo</span>
                  </h3>
                  <div className="relative inline-block mb-6">
                    <ImageWithFallback
                      src={user?.photo || getAvatarPlaceholder(user?.name || 'User', 120)}
                      alt={user?.name || 'User'}
                      className="w-32 h-32 rounded-2xl object-cover border-4 border-purple-100 shadow-lg mx-auto"
                      fallbackSrc={getAvatarPlaceholder(user?.name || 'User', 120)}
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-400 border-4 border-white rounded-full shadow-lg animate-pulse"></div>
                  </div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">{formData.name}</h4>
                  <p className="text-purple-600 font-semibold mb-1">{formData.position}</p>
                  <p className="text-gray-600 text-sm mb-6">{formData.department}</p>
                  <button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all duration-300 flex items-center justify-center space-x-2 font-semibold shadow-lg transform hover:scale-105">
                    <Camera className="w-5 h-5" />
                    <span>Change Photo</span>
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-soft border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
                    <Settings className="w-5 h-5 text-purple-600" />
                    <span>Quick Actions</span>
                  </h3>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    {quickActions.map((action) => (
                      <button key={action.title} className="w-full p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all duration-200 text-left border border-gray-200 hover:border-gray-300 group">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg bg-gradient-to-r ${action.color} shadow-sm group-hover:scale-110 transition-transform`}>
                            <action.icon className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-gray-900 text-sm mb-1">{action.title}</div>
                            <div className="text-gray-600 text-xs line-clamp-2">{action.description}</div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Achievement Card */}
              <div className="bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6 text-white">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                      <Award className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold">Achievements</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                      <span className="text-sm font-medium">Top Performer</span>
                      <Star className="w-4 h-4 text-yellow-300 fill-current" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                      <span className="text-sm font-medium">Team Leader</span>
                      <Users className="w-4 h-4 text-blue-300" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                      <span className="text-sm font-medium">Innovation Award</span>
                      <Badge className="w-4 h-4 text-green-300" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
