import React, { useState } from "react";
import AttendanceStatusBadge from "../attendance/AttendanceStatusBadge";
import ConnectedChampions from "../attendance/ConnectedChampions";
import "./StudentProfileCard.css";

/**
 * MOCK DATA — simulates what would come from:
 *   GET /api/participant/:id/attendance-status
 *
 * Toggle MOCK_SCENARIO to test all three badge states:
 *   "on_track"          → attendancePercent >= threshold
 *   "at_risk"           → threshold-10 <= attendancePercent < threshold
 *   "access_restricted" → attendancePercent < threshold-10
 */
const MOCK_SCENARIO = "at_risk"; // change to "on_track" | "at_risk" | "access_restricted"

const MOCK_DATA = {
  on_track: {
    student: { name: "Akshay Nair", program: "Career Readiness – Cohort 4", skills: ["Communication", "Problem Solving", "Leadership"] },
    attendance: { attendancePercent: 95, threshold: 80, sessionsAttended: 19, sessionsTotal: 20 },
    champions: [
      { id: 1, name: "Priya Menon", role: "Product Manager @ Google", avatarInitials: "PM" },
      { id: 2, name: "James Osei", role: "Software Engineer @ Meta", avatarInitials: "JO" },
    ],
  },
  at_risk: {
    student: { name: "Akshay Nair", program: "Career Readiness – Cohort 4", skills: ["Communication", "Problem Solving", "Leadership"] },
    attendance: { attendancePercent: 73, threshold: 80, sessionsAttended: 14, sessionsTotal: 20 },
    champions: [
      { id: 1, name: "Priya Menon", role: "Product Manager @ Google", avatarInitials: "PM" },
    ],
  },
  access_restricted: {
    student: { name: "Akshay Nair", program: "Career Readiness – Cohort 4", skills: ["Communication", "Problem Solving", "Leadership"] },
    attendance: { attendancePercent: 55, threshold: 80, sessionsAttended: 11, sessionsTotal: 20 },
    champions: [],
  },
};

export default function StudentProfileCard() {
  const [scenario, setScenario] = useState(MOCK_SCENARIO);
  const { student, attendance, champions } = MOCK_DATA[scenario];

  return (
    <div className="student-profile-card">
      {/* Dev-only scenario switcher — remove before production */}
      <div className="dev-switcher" role="group" aria-label="Mock scenario switcher">
        <span className="dev-label">Dev: Scenario</span>
        {["on_track", "at_risk", "access_restricted"].map((s) => (
          <button
            key={s}
            className={`dev-btn ${scenario === s ? "dev-btn--active" : ""}`}
            onClick={() => setScenario(s)}
          >
            {s.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* Profile header */}
      <div className="profile-header">
        <div className="profile-avatar" aria-hidden="true">
          {student.name.split(" ").map((n) => n[0]).join("")}
        </div>
        <div className="profile-meta">
          <h2 className="profile-name">{student.name}</h2>
          <p className="profile-program">{student.program}</p>
          {/* Badge replaces the old static "Attendance 100%" text */}
          <AttendanceStatusBadge
            attendancePercent={attendance.attendancePercent}
            threshold={attendance.threshold}
          />
        </div>
      </div>

      {/* Attendance detail row */}
      <div className="attendance-detail">
        <span className="detail-label">Sessions attended</span>
        <span className="detail-value">
          {attendance.sessionsAttended} / {attendance.sessionsTotal}
        </span>
      </div>

      {/* Skills */}
      <div className="skills-section">
        <h3 className="section-label">Skills</h3>
        <div className="skills-list">
          {student.skills.map((skill) => (
            <span key={skill} className="skill-chip">{skill}</span>
          ))}
        </div>
      </div>

      {/* Connected Champions — gated by attendance */}
      <ConnectedChampions
        attendancePercent={attendance.attendancePercent}
        threshold={attendance.threshold}
        champions={champions}
        sessionsAttended={attendance.sessionsAttended}
        sessionsTotal={attendance.sessionsTotal}
      />
    </div>
  );
}