import React, { useState } from 'react';
import { organizationData } from '../data/mockData';
import OrgChart from '../components/OrgChart.jsx';
import { 
  Building, 
  Users, 
  Search, 
  ChevronRight, 
  ChevronLeft,
  List,
  Building2,
  Home
} from 'lucide-react';

const OrganizationPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentOrgLevel, setCurrentOrgLevel] = useState(organizationData.structure);
  const [breadcrumb, setBreadcrumb] = useState([{ name: 'PT PERMATA', node: organizationData.structure }]);
  const [viewMode, setViewMode] = useState('chart'); // 'chart' or 'tree'
  const [filterLevel, setFilterLevel] = useState('all'); // 'all', 'executive', 'vp', 'director', 'manager'

  const handleNodeClick = (node) => {
    if (node.children && node.children.length > 0) {
      // Navigate to this node's organization structure
      setCurrentOrgLevel(node);
      setBreadcrumb(prev => [...prev, { name: node.name, node: node }]);
    }
  };

  const handleBreadcrumbClick = (index) => {
    const newBreadcrumb = breadcrumb.slice(0, index + 1);
    setBreadcrumb(newBreadcrumb);
    setCurrentOrgLevel(newBreadcrumb[newBreadcrumb.length - 1].node);
  };

  const goBack = () => {
    if (breadcrumb.length > 1) {
      const newBreadcrumb = breadcrumb.slice(0, -1);
      setBreadcrumb(newBreadcrumb);
      setCurrentOrgLevel(newBreadcrumb[newBreadcrumb.length - 1].node);
    }
  };

  const renderBreadcrumb = () => {
    return (
      <div className="flex items-center space-x-2 mb-6">
        <button
          onClick={goBack}
          disabled={breadcrumb.length <= 1}
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
            breadcrumb.length <= 1 
              ? 'text-gray-400 cursor-not-allowed' 
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back</span>
        </button>
        <div className="flex items-center space-x-2">
          <Home className="h-4 w-4 text-gray-500" />
          {breadcrumb.map((item, index) => (
            <div key={`breadcrumb-${index}`} className="flex items-center space-x-2">
              {index > 0 && <ChevronRight className="h-4 w-4 text-gray-400" />}
              <button
                onClick={() => handleBreadcrumbClick(index)}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  index === breadcrumb.length - 1
                    ? 'bg-purple-100 text-purple-700 font-semibold'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {item.name}
              </button>
            </div>
          ))}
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
                  <Building className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Organization Structure</h1>
                  <p className="text-gray-600 mt-1">Corporate hierarchy and organizational chart</p>
                </div>
              </div>
              
              {/* Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-4 rounded-xl text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100">Total Employees</p>
                      <p className="text-2xl font-bold">2,500</p>
                    </div>
                    <Users className="h-10 w-10 text-blue-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-xl text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100">Direktorat</p>
                      <p className="text-2xl font-bold">4</p>
                    </div>
                    <Building2 className="h-10 w-10 text-green-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-4 rounded-xl text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100">Divisions</p>
                      <p className="text-2xl font-bold">15</p>
                    </div>
                    <Building className="h-10 w-10 text-purple-200" />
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
                placeholder="Search organization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="all">All Levels</option>
              <option value="executive">Executive</option>
              <option value="vp">Vice President</option>
              <option value="director">Director</option>
              <option value="manager">Manager</option>
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex space-x-2 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('chart')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                viewMode === 'chart'
                  ? 'bg-white text-purple-700 shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Building className="h-4 w-4" />
              <span>Org Chart</span>
            </button>
            <button
              onClick={() => setViewMode('tree')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                viewMode === 'tree'
                  ? 'bg-white text-purple-700 shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <List className="h-4 w-4" />
              <span>Tree View</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="w-full">
          {/* Organization Chart */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
            {/* Breadcrumb */}
            {renderBreadcrumb()}
            
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {viewMode === 'chart' ? 'Organization Chart' : 'Corporate Hierarchy'}
              </h2>
              <div className="text-sm text-gray-600">
                Showing: <span className="font-semibold">{currentOrgLevel.name}</span>
              </div>
            </div>
            
            {viewMode === 'chart' ? (
              <OrgChart 
                data={currentOrgLevel} 
                onNodeClick={handleNodeClick}
              />
            ) : (
              <div className="space-y-2 max-h-[800px] overflow-y-auto">
                <div className="text-center text-gray-500 mt-20">
                  Tree view is not implemented yet. Please use Organization Chart view.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationPage;
