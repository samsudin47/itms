import React, { useState } from "react";
import { Tree, TreeNode } from "react-organizational-chart";
import {
  ImageWithFallback,
  getAvatarPlaceholder,
} from "../utils/imageUtils.jsx";
import {
  Building,
  Users,
  ChevronDown,
  ChevronUp,
  Mail,
  Phone,
  Crown,
  Star,
  Award,
  Target,
  Building2,
  Briefcase,
  Calendar,
  Clock,
  MapPin,
} from "lucide-react";

const OrgChart = ({ data, onNodeClick }) => {
  const [hoveredNode, setHoveredNode] = useState(null);
  const [hoverPosition, setHoverPosition] = useState({ x: 0, y: 0 });

  const getNodeTypeIcon = (type) => {
    switch (type) {
      case "company":
        return Crown;
      case "executive":
        return Star;
      case "director":
        return Award;
      case "vp":
        return Target;
      case "sbu":
        return Star;
      case "division":
        return Building2;
      case "department":
        return Building;
      case "section":
        return Briefcase;
      default:
        return Building;
    }
  };

  const getNodeTypeColor = (type) => {
    switch (type) {
      case "company":
        return "from-purple-600 to-indigo-600";
      case "executive":
        return "from-red-500 to-pink-600";
      case "director":
        return "from-blue-500 to-cyan-600";
      case "vp":
        return "from-green-500 to-emerald-600";
      case "sbu":
        return "from-yellow-500 to-orange-500";
      case "division":
        return "from-orange-500 to-red-500";
      case "department":
        return "from-purple-500 to-blue-500";
      case "section":
        return "from-gray-500 to-slate-600";
      default:
        return "from-gray-400 to-gray-500";
    }
  };

  const handleMouseEnter = (node, event) => {
    setHoveredNode(node);
    const rect = event.currentTarget.getBoundingClientRect();
    setHoverPosition({
      x: rect.left + rect.width / 2,
      y: rect.top,
    });
  };

  const handleMouseLeave = () => {
    setHoveredNode(null);
  };

  const getNodeWidth = (level) => {
    if (level === 0) return "w-64";
    if (level === 1) return "w-56";
    if (level === 2) return "w-48";
    return "w-44";
  };

  const OrgNode = ({ node, level = 0 }) => {
    const hasChildren = node.children && node.children.length > 0;
    const Icon = getNodeTypeIcon(node.type);
    const colorGradient = getNodeTypeColor(node.type);

    return (
      <div className="flex flex-col items-center">
        {/* Node Card */}
        <div
          className={`group relative bg-white rounded-xl shadow-md border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300 cursor-pointer ${getNodeWidth(
            level
          )} p-4`}
          onClick={() => {
            if (hasChildren) {
              onNodeClick?.(node);
            }
          }}
          onMouseEnter={(e) => handleMouseEnter(node, e)}
          onMouseLeave={handleMouseLeave}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              if (hasChildren) {
                onNodeClick?.(node);
              }
            }
          }}
          role="button"
          tabIndex={0}
        >
          {/* Drill-down Indicator */}
          {hasChildren && (
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
              <div className="w-4 h-4 bg-purple-500 rounded-full flex items-center justify-center">
                <ChevronDown className="h-3 w-3 text-white" />
              </div>
            </div>
          )}

          {/* Type Badge */}
          <div className="flex justify-center mb-3">
            <div
              className={`p-2 rounded-lg bg-gradient-to-br ${colorGradient} shadow-sm`}
            >
              <Icon className="h-4 w-4 text-white" />
            </div>
          </div>

          {/* Profile Photo */}
          <div className="flex justify-center mb-3">
            <ImageWithFallback
              src={node.photo || getAvatarPlaceholder(node.head, 60)}
              alt={node.head}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-sm"
              fallbackSrc={getAvatarPlaceholder(node.head, 60)}
            />
          </div>

          {/* Information */}
          <div className="text-center space-y-1">
            <h3 className="text-sm font-bold text-gray-900 group-hover:text-purple-700 transition-colors line-clamp-2">
              {node.head}
            </h3>
            <p className="text-xs text-gray-600 line-clamp-1">{node.name}</p>
            {node.employeeCount && (
              <div className="flex items-center justify-center space-x-1 text-xs text-blue-600">
                <Users className="h-3 w-3" />
                <span>{node.employeeCount}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (!data) return null;

  return (
    <div className="w-full overflow-x-auto relative">
      {/* Custom styles for cleaner org chart lines */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .org-chart-container .tree-container {
            font-family: inherit;
          }
          .org-chart-container .tree-node-line {
            stroke: #d1d5db;
            stroke-width: 2px;
            fill: none;
          }
          .org-chart-container .tree-node-connector {
            stroke: #d1d5db;
            stroke-width: 2px;
            fill: none;
          }
        `,
        }}
      />

      <div className="min-w-max p-8 org-chart-container">
        {/* Organization Chart using react-organizational-chart - Only show current level and direct children */}
        <Tree
          lineWidth="2px"
          lineColor="#d1d5db"
          lineBorderRadius="8px"
          label={<OrgNode node={data} level={0} />}
        >
          {/* Only show direct children, deeper levels will be shown when navigated */}
          {data.children &&
            data.children.map((child) => (
              <TreeNode
                key={child.id}
                label={<OrgNode node={child} level={1} />}
              />
            ))}
        </Tree>
      </div>

      {/* Hover Popup */}
      {hoveredNode && (
        <div
          className="fixed z-50 bg-white rounded-xl shadow-2xl border border-gray-200 p-6 max-w-sm transform -translate-x-1/2 -translate-y-full pointer-events-none"
          style={{
            left: hoverPosition.x,
            top: hoverPosition.y - 10,
          }}
        >
          {/* Header */}
          <div className="flex items-center space-x-3 mb-4">
            <ImageWithFallback
              src={
                hoveredNode.photo || getAvatarPlaceholder(hoveredNode.head, 60)
              }
              alt={hoveredNode.head}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-purple-200"
              fallbackSrc={getAvatarPlaceholder(hoveredNode.head, 60)}
            />
            <div>
              <h3 className="font-bold text-gray-900">{hoveredNode.head}</h3>
              <p className="text-sm text-gray-600">
                {hoveredNode.position || hoveredNode.name}
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500">Unit</span>
              <span className="text-sm font-medium text-gray-900">
                {hoveredNode.name}
              </span>
            </div>

            {hoveredNode.employeeCount && (
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500">Team Size</span>
                <span className="text-sm font-medium text-gray-900">
                  {hoveredNode.employeeCount} employees
                </span>
              </div>
            )}

            {hoveredNode.tenure && (
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500">Tenure</span>
                <span className="text-sm font-medium text-gray-900">
                  {hoveredNode.tenure}
                </span>
              </div>
            )}

            {hoveredNode.email && (
              <div className="flex items-center space-x-2 py-2">
                <Mail className="h-4 w-4 text-blue-500" />
                <span className="text-sm text-gray-700">
                  {hoveredNode.email}
                </span>
              </div>
            )}

            {hoveredNode.phone && (
              <div className="flex items-center space-x-2 py-2">
                <Phone className="h-4 w-4 text-green-500" />
                <span className="text-sm text-gray-700">
                  {hoveredNode.phone}
                </span>
              </div>
            )}

            {hoveredNode.description && (
              <div className="pt-2">
                <p className="text-sm text-gray-600 leading-relaxed">
                  {hoveredNode.description}
                </p>
              </div>
            )}
          </div>

          {/* Click hint */}
          {hoveredNode.children && hoveredNode.children.length > 0 && (
            <div className="mt-4 pt-3 border-t border-gray-100">
              <p className="text-xs text-purple-600 font-medium">
                Click to navigate to this unit
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OrgChart;
