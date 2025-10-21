import React, { useState, useCallback } from "react";
import {
  Search,
  Filter,
  Users,
  ChevronDown,
  BarChart3,
  Target,
  Star,
  TrendingUp,
  Award,
} from "lucide-react";

const TalentClassificationPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Mock data untuk talent dengan classification
  const [talentData, setTalentData] = useState([
    {
      id: 1,
      name: "Melinda",
      np: "M305",
      jabatan: "Kepala Seksi",
      grade: "A",
      performance: "Ready Now",
      potency: "High",
      assessmentResult: "High",
      classification: "2. High Potential",
      position: { row: 0, col: 1 }, // High Potential
    },
    {
      id: 2,
      name: "Denny",
      np: "7111",
      jabatan: "Staff Analyst",
      grade: "B",
      performance: "High",
      potency: "Med",
      assessmentResult: "Med",
      classification: "1. Very High Promotable",
      position: { row: 0, col: 2 }, // Very High Promotable
    },
    {
      id: 3,
      name: "Ahmad",
      np: "A201",
      jabatan: "Senior Analyst",
      grade: "A",
      performance: "Med",
      potency: "High",
      assessmentResult: "High",
      classification: "2. High Potential",
      position: { row: 0, col: 1 }, // High Potential
    },
    {
      id: 4,
      name: "Sari",
      np: "S150",
      jabatan: "HR Business Partner",
      grade: "B",
      performance: "Low",
      potency: "High",
      assessmentResult: "Med",
      classification: "3. Promotable",
      position: { row: 1, col: 2 }, // Promotable
    },
    {
      id: 5,
      name: "Rudi",
      np: "R088",
      jabatan: "Team Lead",
      grade: "A",
      performance: "High",
      potency: "Low",
      assessmentResult: "Low",
      classification: "7. Sleeping Tiger",
      position: { row: 1, col: 0 }, // Sleeping Tiger
    },
  ]);

  // 9-box grid configuration
  const nineBoxGrid = [
    [
      {
        name: "5. Sleeping Tiger",
        color: "yellow",
        bgColor: "bg-yellow-100",
        textColor: "text-yellow-800",
      },
      {
        name: "2. High Potential",
        color: "green",
        bgColor: "bg-green-100",
        textColor: "text-green-800",
      },
      {
        name: "1. Very High Promotable",
        color: "green",
        bgColor: "bg-green-100",
        textColor: "text-green-800",
      },
    ],
    [
      {
        name: "7. Sleeping Tiger",
        color: "orange",
        bgColor: "bg-orange-100",
        textColor: "text-orange-800",
      },
      {
        name: "4. Mainstream",
        color: "yellow",
        bgColor: "bg-yellow-100",
        textColor: "text-yellow-800",
      },
      {
        name: "3. Promotable",
        color: "green",
        bgColor: "bg-green-100",
        textColor: "text-green-800",
      },
    ],
    [
      {
        name: "9. Unfit",
        color: "red",
        bgColor: "bg-red-100",
        textColor: "text-red-800",
      },
      {
        name: "8. Solid Contributor",
        color: "orange",
        bgColor: "bg-orange-100",
        textColor: "text-orange-800",
      },
      {
        name: "6. Solid Contributor",
        color: "yellow",
        bgColor: "bg-yellow-100",
        textColor: "text-yellow-800",
      },
    ],
  ];

  // Performance levels (columns)
  const performanceLevels = [
    "Low Performance",
    "Medium Performance",
    "High Performance",
  ];

  // Potential levels (rows)
  const potentialLevels = [
    "High Potential",
    "Medium Potential",
    "Low Potential",
  ];

  // Handle drag start
  const handleDragStart = useCallback((e, talent) => {
    e.dataTransfer.setData("text/plain", JSON.stringify(talent));
    e.dataTransfer.effectAllowed = "move";
  }, []);

  // Handle drop
  const handleDrop = useCallback(
    (e, targetRow, targetCol) => {
      e.preventDefault();
      const talent = JSON.parse(e.dataTransfer.getData("text/plain"));

      // Update talent position and classification
      setTalentData((prev) =>
        prev.map((t) => {
          if (t.id === talent.id) {
            const newClassification = nineBoxGrid[targetRow][targetCol].name;
            return {
              ...t,
              classification: newClassification,
              position: { row: targetRow, col: targetCol },
            };
          }
          return t;
        })
      );
    },
    [nineBoxGrid]
  );

  // Handle drag over
  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  // Handle classification change from dropdown
  const handleClassificationChange = useCallback(
    (talentId, newClassification) => {
      // Find position in grid based on classification
      let newPosition = { row: 0, col: 0 };
      nineBoxGrid.forEach((row, rowIndex) => {
        row.forEach((cell, colIndex) => {
          if (cell.name === newClassification) {
            newPosition = { row: rowIndex, col: colIndex };
          }
        });
      });

      setTalentData((prev) =>
        prev.map((talent) => {
          if (talent.id === talentId) {
            return {
              ...talent,
              classification: newClassification,
              position: newPosition,
            };
          }
          return talent;
        })
      );
    },
    [nineBoxGrid]
  );

  // Get classification color class
  const getClassificationColor = useCallback((color) => {
    const colorMap = {
      green: "bg-green-100 text-green-800 border-green-200",
      blue: "bg-blue-100 text-blue-800 border-blue-200",
      purple: "bg-purple-100 text-purple-800 border-purple-200",
      yellow: "bg-yellow-100 text-yellow-800 border-yellow-200",
      indigo: "bg-indigo-100 text-indigo-800 border-indigo-200",
      orange: "bg-orange-100 text-orange-800 border-orange-200",
      red: "bg-red-100 text-red-800 border-red-200",
    };
    return colorMap[color] || "bg-gray-100 text-gray-800 border-gray-200";
  }, []);

  // Filter talents based on search and filter
  const filteredTalents = talentData.filter((talent) => {
    const matchesSearch =
      talent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      talent.np.toLowerCase().includes(searchTerm.toLowerCase()) ||
      talent.jabatan.toLowerCase().includes(searchTerm.toLowerCase());

    if (selectedFilter === "all") return matchesSearch;
    return matchesSearch && talent.classification.includes(selectedFilter);
  });

  // Get talents for specific grid cell
  const getTalentsForCell = useCallback(
    (row, col) => {
      return talentData.filter(
        (talent) => talent.position.row === row && talent.position.col === col
      );
    },
    [talentData]
  );

  return (
    <div className="min-h-full bg-gradient-to-br from-gray-50 to-gray-100/50">
      {/* Main Container with proper padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* 9-Box Grid */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Talent Classification
          </h2>

          {/* Grid Labels */}
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <div className="w-24 text-right pr-4">
                <span className="text-sm font-medium text-gray-700">High</span>
              </div>
              <div className="flex-1 text-center">
                <span className="text-sm font-medium text-gray-700">
                  Potential Level
                </span>
              </div>
            </div>
            <div className="flex items-center mb-2">
              <div className="w-24 text-right pr-4">
                <span className="text-sm font-medium text-gray-700">
                  Medium
                </span>
              </div>
            </div>
            <div className="flex items-center mb-4">
              <div className="w-24 text-right pr-4">
                <span className="text-sm font-medium text-gray-700">Low</span>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="relative">
            {/* Performance Level Labels */}
            <div className="flex mb-2">
              <div className="w-24"></div>
              {performanceLevels.map((level, index) => (
                <div key={index} className="flex-1 text-center">
                  <span className="text-sm font-medium text-gray-700">
                    {level}
                  </span>
                </div>
              ))}
            </div>

            {/* Grid Cells */}
            <div className="grid grid-cols-4 gap-2">
              {/* Row Labels */}
              <div className="col-span-1 space-y-2">
                {potentialLevels.map((level, index) => (
                  <div
                    key={index}
                    className="h-32 flex items-center justify-end pr-4"
                  >
                    <span className="text-sm font-medium text-gray-700 transform -rotate-90">
                      {level}
                    </span>
                  </div>
                ))}
              </div>

              {/* Grid Content */}
              <div className="col-span-3 grid grid-cols-3 gap-2">
                {nineBoxGrid.map((row, rowIndex) =>
                  row.map((cell, colIndex) => {
                    const cellTalents = getTalentsForCell(rowIndex, colIndex);
                    return (
                      <div
                        key={`${rowIndex}-${colIndex}`}
                        className={`h-32 border-2 border-dashed border-gray-300 rounded-lg p-2 
                        ${cell.bgColor} hover:border-gray-400 transition-colors relative overflow-y-auto`}
                        onDrop={(e) => handleDrop(e, rowIndex, colIndex)}
                        onDragOver={handleDragOver}
                      >
                        <div className="absolute top-1 left-1 right-1">
                          <h3
                            className={`text-xs font-medium ${cell.textColor} text-center`}
                          >
                            {cell.name}
                          </h3>
                        </div>
                        <div className="mt-6 space-y-1">
                          {cellTalents.map((talent) => (
                            <div
                              key={talent.id}
                              draggable
                              onDragStart={(e) => handleDragStart(e, talent)}
                              className="bg-white p-1 rounded shadow-sm cursor-move hover:shadow-md transition-shadow border border-gray-200"
                            >
                              <div className="text-xs font-medium text-gray-900">
                                {talent.name}
                              </div>
                              <div className="text-xs text-gray-600">
                                {talent.np}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <span className="text-sm font-medium text-gray-700">
              Performance Level
            </span>
          </div>
        </div>

        {/* Assessment Result */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Assessment Result
            </h2>
            <div className="flex space-x-4">
              <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Level BOD-3</option>
                <option>Level BOD-2</option>
                <option>Level BOD-1</option>
              </select>
              <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Unit Kerja</option>
                <option>All Units</option>
                <option>Finance</option>
                <option>HR</option>
              </select>
            </div>
          </div>

          {/* Chart Container */}
          <div className="relative">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 h-64 flex flex-col justify-between text-xs text-gray-500 py-2">
              <span>500</span>
              <span>400</span>
              <span>300</span>
              <span>200</span>
              <span>100</span>
              <span>0</span>
            </div>

            {/* Bar Chart */}
            <div className="ml-8 flex justify-center items-end space-x-8 h-64 mb-6">
              {/* Total */}
              <div className="flex flex-col items-center">
                <div
                  className="bg-blue-600 rounded-t-lg flex items-start justify-center relative"
                  style={{ height: "200px", width: "60px" }}
                >
                  <span className="text-white text-xs font-bold mt-2">500</span>
                </div>
                <div className="mt-2 text-center">
                  <div className="text-sm font-medium text-gray-900">Total</div>
                </div>
              </div>

              {/* Ready Now */}
              <div className="flex flex-col items-center">
                <div
                  className="bg-green-500 rounded-t-lg flex items-start justify-center relative"
                  style={{ height: "120px", width: "60px" }}
                >
                  <span className="text-white text-xs font-bold mt-2">300</span>
                </div>
                <div className="mt-2 text-center">
                  <div className="text-sm font-medium text-gray-900">
                    Ready Now
                  </div>
                </div>
              </div>

              {/* Ready with Development */}
              <div className="flex flex-col items-center">
                <div
                  className="bg-orange-500 rounded-t-lg flex items-start justify-center relative"
                  style={{ height: "160px", width: "60px" }}
                >
                  <span className="text-white text-xs font-bold mt-2">400</span>
                </div>
                <div className="mt-2 text-center">
                  <div className="text-sm font-medium text-gray-900">
                    Ready with
                  </div>
                  <div className="text-sm font-medium text-gray-900">
                    Development
                  </div>
                </div>
              </div>

              {/* Not Ready Available */}
              <div className="flex flex-col items-center">
                <div
                  className="bg-yellow-500 rounded-t-lg flex items-start justify-center relative"
                  style={{ height: "100px", width: "60px" }}
                >
                  <span className="text-black text-xs font-bold mt-2">250</span>
                </div>
                <div className="mt-2 text-center">
                  <div className="text-sm font-medium text-gray-900">
                    Not Ready
                  </div>
                  <div className="text-sm font-medium text-gray-900">
                    Available
                  </div>
                </div>
              </div>

              {/* Not Available */}
              <div className="flex flex-col items-center">
                <div
                  className="bg-red-500 rounded-t-lg flex items-start justify-center relative"
                  style={{ height: "80px", width: "60px" }}
                >
                  <span className="text-white text-xs font-bold mt-2">200</span>
                </div>
                <div className="mt-2 text-center">
                  <div className="text-sm font-medium text-gray-900">Not</div>
                  <div className="text-sm font-medium text-gray-900">
                    Available
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* View Details Button */}
          <div className="flex justify-end mt-4">
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500">
              View Details
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Vacan Position ({filteredTalents.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Employee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Grade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Performance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Potential
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assessment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Classification
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTalents.map((talent) => (
                  <tr key={talent.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {talent.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {talent.np} • {talent.jabatan}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Grade {talent.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {talent.performance}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {talent.potency}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {talent.assessmentResult}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={talent.classification}
                        onChange={(e) =>
                          handleClassificationChange(talent.id, e.target.value)
                        }
                        className="text-xs px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {nineBoxGrid.flat().map((cell, index) => (
                          <option key={index} value={cell.name}>
                            {cell.name}
                          </option>
                        ))}
                      </select>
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

export default TalentClassificationPage;
