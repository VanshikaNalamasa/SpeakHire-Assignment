import React from "react";
import "./AttendanceStatusBadge.css";

/**
 * AttendanceStatusBadge
 * Props:
 *   attendancePercent  — number (0–100)
 *   threshold          — number (0–100), comes from partner-level config
 */
export default function AttendanceStatusBadge({ attendancePercent, threshold }) {
  const getStatus = () => {
    if (attendancePercent >= threshold) return "on_track";
    if (attendancePercent >= threshold - 10) return "at_risk";
    return "access_restricted";
  };

  const status = getStatus();

  const config = {
    on_track: {
      label: "On Track",
      className: "badge--on-track",
      icon: "✓",
    },
    at_risk: {
      label: "At Risk",
      className: "badge--at-risk",
      icon: "⚠",
    },
    access_restricted: {
      label: "Access Restricted",
      className: "badge--restricted",
      icon: "🔒",
    },
  };

  const { label, className, icon } = config[status];

  return (
    <span className={`attendance-badge ${className}`} aria-label={`Attendance status: ${label}`}>
      <span className="badge-icon">{icon}</span>
      <span className="badge-label">{label}</span>
      <span className="badge-percent">{attendancePercent}%</span>
    </span>
  );
}