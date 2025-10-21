import React, { useState } from 'react';
import { Users, Search, Filter, Plus, Eye, Edit, UserPlus, Building, MapPin, Calendar, Star, TrendingUp, Award, Briefcase, GraduationCap, Phone, Mail } from 'lucide-react';

const TalentSourcePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  // Mock data untuk karyawan yang memenuhi kriteria talent
  const talentEmployees = [
    {
      id: 1,
      name: 'Ahmad Rizky Pratama',
      employeeId: 'EMP001',
      position: 'Senior Business Analyst',
      department: 'Business Development',
      grade: 'A',
      joinDate: '2020-03-15',
      performance: 'Excellent',
      potential: 'High',
      assessmentScore: 92,
      skills: ['Data Analysis', 'Strategic Planning', 'Leadership'],
      education: 'S2 Manajemen - Universitas Indonesia',
      experience: '8 years',
      email: 'ahmad.rizky@company.com',
      phone: '+62 812-3456-7890',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Sari Indrawati',
      employeeId: 'EMP002',
      position: 'HR Business Partner',
      department: 'Human Resources',
      grade: 'A',
      joinDate: '2019-07-20',
      performance: 'Outstanding',
      potential: 'High',
      assessmentScore: 89,
      skills: ['People Management', 'Change Management', 'Communication'],
      education: 'S1 Psikologi - Universitas Gadjah Mada',
      experience: '10 years',
      email: 'sari.indrawati@company.com',
      phone: '+62 811-2345-6789',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Budi Santoso',
      employeeId: 'EMP003',
      position: 'Technical Lead',
      department: 'Information Technology',
      grade: 'A',
      joinDate: '2021-01-10',
      performance: 'Excellent',
      potential: 'High',
      assessmentScore: 94,
      skills: ['System Architecture', 'Team Leadership', 'Innovation'],
      education: 'S1 Teknik Informatika - ITB',
      experience: '12 years',
      email: 'budi.santoso@company.com',
      phone: '+62 813-4567-8901',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Maya Putri',
      employeeId: 'EMP004',
      position: 'Marketing Manager',
      department: 'Marketing',
      grade: 'B+',
      joinDate: '2020-09-05',
      performance: 'Excellent',
      potential: 'Medium-High',
      assessmentScore: 87,
      skills: ['Digital Marketing', 'Brand Strategy', 'Analytics'],
      education: 'S1 Marketing - Universitas Prasetiya Mulya',
      experience: '7 years',
      email: 'maya.putri@company.com',
      phone: '+62 814-5678-9012',
      status: 'Active'
    },
    {
      id: 5,
      name: 'Rizal Firmansyah',
      employeeId: 'EMP005',
      position: 'Finance Senior Analyst',
      department: 'Finance',
      grade: 'A',
      joinDate: '2019-11-18',
      performance: 'Outstanding',
      potential: 'High',
      assessmentScore: 91,
      skills: ['Financial Modeling', 'Risk Analysis', 'Strategic Finance'],
      education: 'S1 Akuntansi - Universitas Indonesia',
      experience: '9 years',
      email: 'rizal.firmansyah@company.com',
      phone: '+62 815-6789-0123',
      status: 'Active'
    },
    {
      id: 6,
      name: 'Diana Anggraini',
      employeeId: 'EMP006',
      position: 'Operations Manager',
      department: 'Operations',
      grade: 'A',
      joinDate: '2018-04-12',
      performance: 'Excellent',
      potential: 'High',
      assessmentScore: 88,
      skills: ['Process Optimization', 'Project Management', 'Quality Control'],
      education: 'S1 Teknik Industri - Universitas Trisakti',
      experience: '11 years',
      email: 'diana.anggraini@company.com',
      phone: '+62 816-7890-1234',
      status: 'Active'
    }
  ];

  const departments = ['all', 'Business Development', 'Human Resources', 'Information Technology', 'Marketing', 'Finance', 'Operations'];

  const getDepartmentColor = (department) => {
    switch (department) {
      case 'Business Development':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Human Resources':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Information Technology':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Marketing':
        return 'bg-pink-100 text-pink-800 border-pink-200';
      case 'Finance':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Operations':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPerformanceColor = (performance) => {
    switch (performance) {
      case 'Outstanding':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Excellent':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Good':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredEmployees = talentEmployees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || employee.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="min-h-full bg-gradient-to-br from-gray-50 to-gray-100/50">
      {/* Main Container with proper padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 rounded-2xl p-8 text-white shadow-xl border border-blue-200/20 relative overflow-hidden">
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
                <h1 className="text-4xl font-bold mb-1">Talent Source</h1>
                <div className="flex items-center gap-2 text-blue-100">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Data Updated</span>
                </div>
              </div>
            </div>
            
            <p className="text-blue-100 text-lg mb-6 leading-relaxed">
              Kelola karyawan berpotensi tinggi yang memenuhi kriteria talent dengan sistem evaluasi komprehensif
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                <span className="text-blue-200 text-sm">Total Qualified:</span>
                <span className="font-bold ml-2 text-lg">{talentEmployees.length} Employees</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                <span className="text-blue-200 text-sm">High Performance:</span>
                <span className="font-bold ml-2 text-lg">{talentEmployees.filter(emp => emp.performance === 'Outstanding' || emp.performance === 'Excellent').length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-1 uppercase tracking-wide">Total Talents</p>
                <p className="text-3xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">{talentEmployees.length}</p>
                <p className="text-xs text-gray-500 mt-1 font-medium">qualified employees</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Users className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-1 uppercase tracking-wide">High Performers</p>
                <p className="text-3xl font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                  {talentEmployees.filter(emp => emp.performance === 'Outstanding' || emp.performance === 'Excellent').length}
                </p>
                <p className="text-xs text-gray-500 mt-1 font-medium">excellent rating</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Star className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-1 uppercase tracking-wide">Departments</p>
                <p className="text-3xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors">{departments.length - 1}</p>
                <p className="text-xs text-gray-500 mt-1 font-medium">represented</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Building className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Avg Score</p>
              <p className="text-3xl font-bold text-gray-900">
                {Math.round(talentEmployees.reduce((sum, emp) => sum + emp.assessmentScore, 0) / talentEmployees.length)}
              </p>
              <p className="text-xs text-gray-500 mt-1">assessment score</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari nama, NIP, atau posisi karyawan..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <select 
              className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white min-w-[180px]"
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>
                  {dept === 'all' ? 'Semua Departemen' : dept}
                </option>
              ))}
            </select>
            <button className="px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 font-medium">
              <Filter size={20} />
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Employees Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Qualified Talent Employees</h3>
          <p className="text-gray-600 text-sm">Daftar karyawan yang memenuhi kriteria talent berdasarkan performance dan potensi</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 font-medium text-gray-700">Employee</th>
                <th className="text-left py-4 px-6 font-medium text-gray-700">Position</th>
                <th className="text-left py-4 px-6 font-medium text-gray-700">Department</th>
                <th className="text-center py-4 px-6 font-medium text-gray-700">Performance</th>
                <th className="text-center py-4 px-6 font-medium text-gray-700">Score</th>
                <th className="text-center py-4 px-6 font-medium text-gray-700">Experience</th>
                <th className="text-center py-4 px-6 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {employee.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{employee.name}</p>
                        <p className="text-sm text-gray-500">{employee.employeeId} • Grade {employee.grade}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Mail size={12} className="text-gray-400" />
                          <span className="text-xs text-gray-500">{employee.email}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-gray-900">{employee.position}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <GraduationCap size={12} className="text-gray-400" />
                        <span className="text-xs text-gray-500">{employee.education}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getDepartmentColor(employee.department)}`}>
                      {employee.department}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPerformanceColor(employee.performance)}`}>
                      {employee.performance}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Award size={16} className="text-yellow-500" />
                      <span className="font-bold text-gray-900">{employee.assessmentScore}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Briefcase size={16} className="text-gray-400" />
                      <span className="text-gray-900 font-medium">{employee.experience}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Contact">
                        <Phone size={16} />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" title="Edit">
                        <Edit size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredEmployees.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No employees found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default TalentSourcePage;
