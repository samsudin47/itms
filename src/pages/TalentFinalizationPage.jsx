import React, { useState } from 'react';
import { Search, Filter, Plus, Eye, Edit, User, FileCheck, Award, Calendar, TrendingUp, Target, CheckCircle, Clock, Download, Star } from 'lucide-react';

const TalentFinalizationPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Mock data untuk talent finalization
  const talentFinalizations = [
    {
      id: 1,
      candidateName: 'Sarah Johnson',
      position: 'Senior Software Engineer',
      department: 'Engineering',
      hiringManager: 'John Smith',
      startDate: '2024-08-15',
      salary: 'Rp 18,000,000',
      status: 'Pending Contract',
      finalScore: 92,
      interviewDate: '2024-08-05',
      decisionDate: '2024-08-08',
      avatar: null,
      documents: ['CV', 'Portfolio', 'References']
    },
    {
      id: 2,
      candidateName: 'Michael Chen',
      position: 'Product Manager',
      department: 'Product',
      hiringManager: 'Lisa Wang',
      startDate: '2024-08-20',
      salary: 'Rp 22,000,000',
      status: 'Contract Signed',
      finalScore: 88,
      interviewDate: '2024-07-28',
      decisionDate: '2024-08-01',
      avatar: null,
      documents: ['CV', 'Case Study', 'References']
    },
    {
      id: 3,
      candidateName: 'Jessica Martinez',
      position: 'UX Designer',
      department: 'Design',
      hiringManager: 'Alex Brown',
      startDate: '2024-08-25',
      salary: 'Rp 15,000,000',
      status: 'Onboarding',
      finalScore: 94,
      interviewDate: '2024-07-30',
      decisionDate: '2024-08-03',
      avatar: null,
      documents: ['CV', 'Portfolio', 'Design Test']
    },
    {
      id: 4,
      candidateName: 'David Kim',
      position: 'Data Scientist',
      department: 'Analytics',
      hiringManager: 'Emma Wilson',
      startDate: '2024-09-01',
      salary: 'Rp 20,000,000',
      status: 'Final Review',
      finalScore: 90,
      interviewDate: '2024-08-10',
      decisionDate: 'Pending',
      avatar: null,
      documents: ['CV', 'Technical Test', 'Presentation']
    },
    {
      id: 5,
      candidateName: 'Anna Rodriguez',
      position: 'Marketing Specialist',
      department: 'Marketing',
      hiringManager: 'Tom Davis',
      startDate: '2024-08-18',
      salary: 'Rp 12,000,000',
      status: 'Rejected',
      finalScore: 72,
      interviewDate: '2024-08-02',
      decisionDate: '2024-08-06',
      avatar: null,
      documents: ['CV', 'Campaign Proposal']
    }
  ];

  const statusTypes = ['all', 'Final Review', 'Pending Contract', 'Contract Signed', 'Onboarding', 'Rejected'];

  const filteredFinalizations = talentFinalizations.filter(finalization => {
    const matchesSearch = finalization.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         finalization.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         finalization.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || finalization.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Final Review':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Pending Contract':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Contract Signed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Onboarding':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-gray-50 to-gray-100/50">
      {/* Main Container with proper padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 rounded-2xl p-8 text-white shadow-xl border border-emerald-200/20 relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-white/10 to-white/5 rounded-full mix-blend-overlay filter blur-xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-emerald-400/10 to-green-400/10 rounded-full mix-blend-overlay filter blur-xl"></div>
          </div>
          
          <div className="max-w-4xl relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold mb-1">Talent Finalization</h1>
                    <div className="flex items-center gap-2 text-emerald-100">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Process Active</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-emerald-100 text-lg mb-6 leading-relaxed">
                  Finalisasi dan tracking kandidat terpilih untuk proses onboarding dan development
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                    <span className="text-emerald-200 text-sm">Total Candidates:</span>
                    <span className="font-bold ml-2 text-lg">{talentFinalizations.length}</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                    <span className="text-emerald-200 text-sm">Signed:</span>
                    <span className="font-bold ml-2 text-lg">{talentFinalizations.filter(t => t.status === 'Contract Signed').length}</span>
                  </div>
                </div>
              </div>
              
              <button className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl hover:bg-white/30 transition-all duration-200 flex items-center gap-2 shadow-lg border border-white/30 hover:shadow-xl">
                <Plus size={20} />
                Finalize Candidate
              </button>
            </div>
          </div>
        </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-soft border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Candidates</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{talentFinalizations.length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Contract Signed</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {talentFinalizations.filter(t => t.status === 'Contract Signed').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FileCheck className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Onboarding</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {talentFinalizations.filter(t => t.status === 'Onboarding').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-soft border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Final Score</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {Math.round(talentFinalizations.reduce((sum, t) => sum + t.finalScore, 0) / talentFinalizations.length)}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl p-6 shadow-soft border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari kandidat..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <select 
              className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              {statusTypes.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'Semua Status' : status}
                </option>
              ))}
            </select>
            <button className="px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Filter size={20} />
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Finalization Table */}
      <div className="bg-white rounded-xl shadow-soft border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 font-medium text-gray-700">Candidate</th>
                <th className="text-left py-4 px-6 font-medium text-gray-700">Position</th>
                <th className="text-left py-4 px-6 font-medium text-gray-700">Hiring Manager</th>
                <th className="text-center py-4 px-6 font-medium text-gray-700">Final Score</th>
                <th className="text-center py-4 px-6 font-medium text-gray-700">Start Date</th>
                <th className="text-center py-4 px-6 font-medium text-gray-700">Status</th>
                <th className="text-center py-4 px-6 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredFinalizations.map((finalization) => (
                <tr key={finalization.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {finalization.candidateName.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{finalization.candidateName}</p>
                        <p className="text-sm text-gray-500">{finalization.department}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-gray-900">{finalization.position}</p>
                      <p className="text-sm text-gray-500">{finalization.salary}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-gray-900">{finalization.hiringManager}</p>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Target size={16} className={getScoreColor(finalization.finalScore)} />
                      <span className={`font-medium ${getScoreColor(finalization.finalScore)}`}>
                        {finalization.finalScore}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Calendar size={16} className="text-gray-400" />
                      <span className="text-gray-900">{finalization.startDate}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(finalization.status)}`}>
                      {finalization.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>
      </div>
    </div>
  );
};

export default TalentFinalizationPage;
