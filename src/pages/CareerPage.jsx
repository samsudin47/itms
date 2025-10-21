import React, { useState } from 'react';
import { careerPathsData as careerPaths, talentsData as talents, inkindoCostData, trainingPrograms } from '../data/mockData';
import { ImageWithFallback, getAvatarPlaceholder } from '../utils/imageUtils.jsx';
import { 
  TrendingUp, 
  Target, 
  Award, 
  BookOpen, 
  Clock, 
  User,
  ChevronRight,
  Plus,
  Search,
  Filter,
  CheckCircle,
  ArrowUp,
  Users,
  Star,
  BarChart3,
  Calendar,
  Briefcase,
  GraduationCap,
  Trophy,
  Zap,
  ArrowRight,
  Building,
  Users2,
  MapPin,
  Play,
  PauseCircle
} from 'lucide-react';

const CareerPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPath, setSelectedPath] = useState(null);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'levels', 'skills', 'milestones'
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const departments = ['all', 'Human Resources', 'Information Technology', 'Finance', 'Marketing', 'Operations'];

  // Enhanced career paths data with INKINDO 2025 cost standards
  // Salary ranges, development costs, and training budgets are based on 
  // INKINDO (Indonesian Construction Services Development Institute) 2025 guidelines
  const enhancedCareerPaths = [
    {
      id: 1,
      title: 'Human Resources Leadership Track',
      department: 'Human Resources',
      description: 'Comprehensive career progression for HR professionals, from specialist to executive leadership roles',
      duration: '8-12 years',
      totalPositions: 5,
      difficulty: 'Advanced',
      successRate: '85%',
      averageSalaryIncrease: '250%',
      requiredSkills: ['Leadership', 'Strategic Planning', 'People Management', 'Business Acumen'],
      levels: [
        { 
          id: 1, 
          title: 'HR Specialist', 
          duration: '1-2 years', 
          status: 'completed',
          requirements: ['Bachelor\'s degree in HR/Psychology', 'Basic HR knowledge', 'Communication skills'],
          responsibilities: ['Employee relations', 'Basic recruitment', 'HR administration'],
          skills: ['Communication', 'Administration', 'Employee Relations'],
          salaryRange: 'Rp 12-16 juta',
          developmentCost: 'Rp 8-12 juta/tahun',
          trainingBudget: 'Rp 15-20 juta'
        },
        { 
          id: 2, 
          title: 'Senior HR Specialist', 
          duration: '2-3 years', 
          status: 'completed',
          requirements: ['2+ years HR experience', 'Specialized HR knowledge', 'Project management skills'],
          responsibilities: ['Complex recruitment', 'Training coordination', 'Policy development'],
          skills: ['Talent Acquisition', 'Training Development', 'Policy Management'],
          salaryRange: 'Rp 18-24 juta',
          developmentCost: 'Rp 12-18 juta/tahun',
          trainingBudget: 'Rp 25-35 juta'
        },
        { 
          id: 3, 
          title: 'HR Section Head', 
          duration: '2-3 years', 
          status: 'current',
          requirements: ['4+ years experience', 'Team management', 'Strategic thinking'],
          responsibilities: ['Team leadership', 'Strategic planning', 'Stakeholder management'],
          skills: ['Leadership', 'Strategic Planning', 'Team Management'],
          salaryRange: 'Rp 25-35 juta',
          developmentCost: 'Rp 20-30 juta/tahun',
          trainingBudget: 'Rp 40-60 juta'
        },
        { 
          id: 4, 
          title: 'HR Department Head', 
          duration: '3-4 years', 
          status: 'planned',
          requirements: ['Leadership experience', 'Business acumen', 'Change management'],
          responsibilities: ['Department strategy', 'Budget management', 'Executive reporting'],
          skills: ['Executive Leadership', 'Business Strategy', 'Change Management'],
          salaryRange: 'Rp 40-55 juta',
          developmentCost: 'Rp 35-50 juta/tahun',
          trainingBudget: 'Rp 75-100 juta'
        },
        { 
          id: 5, 
          title: 'VP Human Resources', 
          duration: 'Open-ended', 
          status: 'planned',
          requirements: ['Executive experience', 'Board interaction', 'Organizational transformation'],
          responsibilities: ['Corporate strategy', 'Board reporting', 'Organizational transformation'],
          skills: ['Executive Leadership', 'Corporate Strategy', 'Board Management'],
          salaryRange: 'Rp 60-80+ juta',
          developmentCost: 'Rp 50-75 juta/tahun',
          trainingBudget: 'Rp 120-150 juta'
        }
      ],
      milestones: [
        { title: 'Complete Leadership Training', status: 'completed', date: '2024-03-15' },
        { title: 'Lead Major Project', status: 'completed', date: '2024-06-20' },
        { title: 'Obtain Professional Certification', status: 'in-progress', date: '2025-01-30' },
        { title: 'Complete MBA Program', status: 'planned', date: '2025-12-31' }
      ]
    },
    {
      id: 2,
      title: 'Technology Leadership Track',
      department: 'Information Technology',
      description: 'Technical career progression for IT professionals towards leadership and architecture roles',
      duration: '6-10 years',
      totalPositions: 6,
      difficulty: 'Expert',
      successRate: '78%',
      averageSalaryIncrease: '300%',
      requiredSkills: ['Technical Expertise', 'System Architecture', 'Project Management', 'Innovation'],
      levels: [
        { 
          id: 1, 
          title: 'Junior Developer', 
          duration: '1-2 years', 
          status: 'not-started',
          requirements: ['Computer Science degree', 'Programming fundamentals', 'Problem-solving skills'],
          responsibilities: ['Code development', 'Testing', 'Documentation'],
          skills: ['Programming', 'Testing', 'Documentation'],
          salaryRange: 'Rp 10-15 juta',
          developmentCost: 'Rp 10-15 juta/tahun',
          trainingBudget: 'Rp 20-30 juta'
        },
        { 
          id: 2, 
          title: 'Senior Developer', 
          duration: '2-3 years', 
          status: 'not-started',
          requirements: ['3+ years programming', 'Advanced technical skills', 'Mentoring ability'],
          responsibilities: ['Complex development', 'Code review', 'Junior mentoring'],
          skills: ['Advanced Programming', 'Code Review', 'Mentoring'],
          salaryRange: 'Rp 20-30 juta',
          developmentCost: 'Rp 15-25 juta/tahun',
          trainingBudget: 'Rp 35-50 juta'
        },
        { 
          id: 3, 
          title: 'Tech Lead', 
          duration: '2-3 years', 
          status: 'not-started',
          requirements: ['Technical leadership', 'Architecture knowledge', 'Team coordination'],
          responsibilities: ['Technical direction', 'Team guidance', 'Architecture decisions'],
          skills: ['Technical Leadership', 'System Architecture', 'Team Coordination'],
          salaryRange: 'Rp 35-45 juta',
          developmentCost: 'Rp 25-40 juta/tahun',
          trainingBudget: 'Rp 60-80 juta'
        }
      ],
      milestones: []
    }
  ];

  const filteredPaths = enhancedCareerPaths.filter(path =>
    (selectedDepartment === 'all' || path.department.toLowerCase().includes(selectedDepartment.toLowerCase())) &&
    (path.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     path.department.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'from-green-500 to-emerald-600';
      case 'current': return 'from-blue-500 to-cyan-600';
      case 'in-progress': return 'from-yellow-500 to-orange-500';
      case 'planned': return 'from-purple-500 to-pink-600';
      case 'not-started': return 'from-gray-400 to-gray-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed': return { text: 'Completed', color: 'bg-green-100 text-green-800 border-green-200' };
      case 'current': return { text: 'Current', color: 'bg-blue-100 text-blue-800 border-blue-200' };
      case 'in-progress': return { text: 'In Progress', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' };
      case 'planned': return { text: 'Planned', color: 'bg-purple-100 text-purple-800 border-purple-200' };
      case 'not-started': return { text: 'Not Started', color: 'bg-gray-100 text-gray-800 border-gray-200' };
      default: return { text: 'Unknown', color: 'bg-gray-100 text-gray-800 border-gray-200' };
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'beginner': return 'bg-green-100 text-green-800 border-green-200';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'advanced': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'expert': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const renderCareerPath = (path) => (
    <div
      key={path.id}
      className={`group bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 ${
        selectedPath?.id === path.id 
          ? 'ring-2 ring-purple-500 shadow-purple-200' 
          : ''
      }`}
      onClick={() => setSelectedPath(path)}
    >
      {/* Header Section */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1 pr-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 mb-3">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors">
              {path.title}
            </h3>
            <span className="inline-flex items-center px-3 py-1 mt-2 sm:mt-0 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 text-sm font-semibold rounded-full border border-purple-200">
              <Building className="h-3 w-3 mr-1" />
              {path.department}
            </span>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">{path.description}</p>
          
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="flex items-center bg-blue-50 text-blue-700 px-3 py-2 rounded-lg border border-blue-200">
              <Clock className="h-4 w-4 mr-2" />
              <span className="font-medium">{path.duration}</span>
            </span>
            <span className="flex items-center bg-green-50 text-green-700 px-3 py-2 rounded-lg border border-green-200">
              <TrendingUp className="h-4 w-4 mr-2" />
              <span className="font-medium">{path.successRate} success</span>
            </span>
            <span className={`px-3 py-2 text-sm font-semibold rounded-lg border ${getDifficultyColor(path.difficulty)}`}>
              {path.difficulty}
            </span>
          </div>
        </div>
        
        <div className="flex-shrink-0 text-center bg-gradient-to-br from-purple-100 to-blue-100 p-4 rounded-xl border border-purple-200 shadow-sm">
          <div className="text-3xl font-bold text-purple-600 mb-1">
            {path.levels.length}
          </div>
          <div className="text-sm font-medium text-purple-700">Career Levels</div>
        </div>
      </div>

      {/* Career Path Progression */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-5 rounded-xl border border-gray-200">
        <h4 className="text-sm font-semibold text-gray-700 mb-4 flex items-center">
          <TrendingUp className="h-4 w-4 mr-2" />
          Career Progression
        </h4>
        <div className="flex items-center space-x-3 overflow-x-auto pb-2">
          {path.levels.map((level, index) => {
            const statusBadge = getStatusBadge(level.status);
            return (
              <React.Fragment key={level.id}>
                <div className="flex-shrink-0 text-center min-w-[120px]">
                  <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-r ${getStatusColor(level.status)} flex items-center justify-center mb-2 shadow-lg`}>
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                  <h5 className="font-semibold text-gray-900 text-xs mb-1">{level.title}</h5>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${statusBadge.color}`}>
                    {statusBadge.text}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{level.duration}</p>
                </div>
                {index < path.levels.length - 1 && (
                  <ChevronRight className="h-5 w-5 text-gray-400 flex-shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
          <div className="text-lg font-bold text-green-700">{path.averageSalaryIncrease}</div>
          <div className="text-sm text-green-600">Avg. Salary Growth</div>
        </div>
        <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="text-lg font-bold text-blue-700">{path.totalPositions}</div>
          <div className="text-sm text-blue-600">Career Positions</div>
        </div>
      </div>
    </div>
  );

  const renderSelectedPathDetails = () => {
    if (!selectedPath) return null;

    return (
      <div className="lg:col-span-1">
        <div className="sticky top-6">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
              <h2 className="text-2xl font-bold mb-2">{selectedPath.title}</h2>
              <p className="text-white/90">{selectedPath.department}</p>
              <div className="flex items-center space-x-4 mt-4">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                  {selectedPath.duration}
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-semibold">
                  {selectedPath.successRate} success
                </span>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex border-b border-gray-200">
              {[
                { id: 'overview', label: 'Overview', icon: BarChart3 },
                { id: 'levels', label: 'Levels', icon: TrendingUp },
                { id: 'skills', label: 'Skills', icon: Zap },
                { id: 'milestones', label: 'Milestones', icon: Trophy }
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 px-3 py-3 text-sm font-medium transition-colors flex items-center justify-center space-x-1 ${
                      activeTab === tab.id
                        ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                    <p className="text-gray-700 leading-relaxed">{selectedPath.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-700">{selectedPath.levels.length}</div>
                      <div className="text-sm text-blue-600">Career Levels</div>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-700">{selectedPath.successRate}</div>
                      <div className="text-sm text-green-600">Success Rate</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Requirements</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedPath.requiredSkills.map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full border border-purple-200">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'levels' && (
                <div className="space-y-4">
                  {selectedPath.levels.map((level, index) => {
                    const statusBadge = getStatusBadge(level.status);
                    return (
                      <div key={level.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${getStatusColor(level.status)} flex items-center justify-center`}>
                              <span className="text-white font-bold text-sm">{index + 1}</span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{level.title}</h4>
                              <p className="text-sm text-gray-600">{level.duration}</p>
                            </div>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full border ${statusBadge.color}`}>
                            {statusBadge.text}
                          </span>
                        </div>
                        
                        <div className="space-y-3 text-sm">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                              <p className="font-medium text-green-800">Gaji</p>
                              <p className="text-green-700">{level.salaryRange}</p>
                            </div>
                            {level.developmentCost && (
                              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                                <p className="font-medium text-blue-800">Biaya Pengembangan</p>
                                <p className="text-blue-700">{level.developmentCost}</p>
                              </div>
                            )}
                            {level.trainingBudget && (
                              <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                                <p className="font-medium text-purple-800">Budget Pelatihan</p>
                                <p className="text-purple-700">{level.trainingBudget}</p>
                              </div>
                            )}
                          </div>
                          <div>
                            <span className="font-medium text-gray-900">Tanggung Jawab Utama:</span>
                            <ul className="list-disc list-inside text-gray-600 mt-1">
                              {level.responsibilities.map((resp, i) => (
                                <li key={i}>{resp}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Required Skills by Level</h3>
                  {selectedPath.levels.map((level, index) => (
                    <div key={level.id} className="border border-gray-200 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 mb-3">{level.title}</h4>
                      <div className="flex flex-wrap gap-2">
                        {level.skills.map((skill, i) => (
                          <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full border border-blue-200">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'milestones' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Career Milestones</h3>
                  {selectedPath.milestones && selectedPath.milestones.length > 0 ? (
                    selectedPath.milestones.map((milestone, index) => {
                      const statusBadge = getStatusBadge(milestone.status);
                      return (
                        <div key={index} className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg">
                          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getStatusColor(milestone.status)}`}></div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{milestone.title}</h4>
                            <p className="text-sm text-gray-600">{milestone.date}</p>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full border ${statusBadge.color}`}>
                            {statusBadge.text}
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-gray-600">No milestones defined for this career path.</p>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-6 border-t border-gray-200">
                <button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 flex items-center justify-center space-x-2">
                  <Play className="h-5 w-5" />
                  <span>Start Path</span>
                </button>
                <button className="px-4 py-3 border-2 border-purple-200 text-purple-700 rounded-xl font-semibold hover:bg-purple-50 transition-colors">
                  <BookOpen className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl shadow-lg">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Career Development</h1>
                  <p className="text-gray-600 mt-1">Plan and track your career progression</p>
                </div>
              </div>
              
              {/* Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mt-6">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-4 rounded-xl text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100">Career Paths</p>
                      <p className="text-2xl font-bold">{filteredPaths.length}</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-blue-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-xl text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100">In Progress</p>
                      <p className="text-2xl font-bold">2</p>
                    </div>
                    <PauseCircle className="h-8 w-8 text-green-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-4 rounded-xl text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100">Completed</p>
                      <p className="text-2xl font-bold">3</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-purple-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-xl text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100">Avg. Duration</p>
                      <p className="text-2xl font-bold">6-8Y</p>
                    </div>
                    <Clock className="h-8 w-8 text-orange-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 mb-8">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search career paths..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>
                  {dept === 'all' ? 'All Departments' : dept}
                </option>
              ))}
            </select>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg">
              <Plus className="h-5 w-5" />
              <span>Create Path</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Career Paths */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {filteredPaths.map(renderCareerPath)}
            </div>
            
            {filteredPaths.length === 0 && (
              <div className="text-center py-12">
                <TrendingUp className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No career paths found</h3>
                <p className="text-gray-500">Try adjusting your search criteria or create a new career path.</p>
              </div>
            )}
          </div>

          {/* Selected Path Details */}
          {renderSelectedPathDetails()}
        </div>
      </div>
    </div>
  );
};

export default CareerPage;
