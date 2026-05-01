import React from "react";
import "./ConnectedChampions.css";

/**
 * ConnectedChampions
 * Props:
 *   attendancePercent  — number
 *   threshold          — number
 *   champions          — array of { id, name, role, avatarInitials }
 *   sessionsAttended   — number
 *   sessionsTotal      — number
 */
export default function ConnectedChampions({
  attendancePercent,
  threshold,
  champions = [],
  sessionsAttended,
  sessionsTotal,
}) {
  const isLocked = attendancePercent < threshold - 10;

  // Sessions needed to reach (threshold - 10)% — the unlock boundary
  const unlockThreshold = threshold - 10;
  const sessionsNeeded = Math.ceil(
    ((unlockThreshold / 100) * sessionsTotal) - sessionsAttended
  );

  if (isLocked) {
    return (
      <section className="connected-champions connected-champions--locked" aria-label="Connected Champions — locked">
        <h3 className="champions-title">Connected Champions</h3>
        <div className="lock-state">
          <div className="lock-icon" aria-hidden="true">🔒</div>
          <p className="lock-message">
            Attend <strong>{sessionsNeeded} more session{sessionsNeeded !== 1 ? "s" : ""}</strong> to unlock your Champion connection.
          </p>
          <p className="lock-sub">
            Champions are unlocked when your attendance reaches {unlockThreshold}%.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="connected-champions" aria-label="Connected Champions">
      <h3 className="champions-title">Connected Champions</h3>
      {champions.length === 0 ? (
        <p className="no-champions">No champions connected yet. Check back soon.</p>
      ) : (
        <ul className="champions-list">
          {champions.map((c) => (
            <li key={c.id} className="champion-card">
              <div className="champion-avatar" aria-hidden="true">{c.avatarInitials}</div>
              <div className="champion-info">
                <span className="champion-name">{c.name}</span>
                <span className="champion-role">{c.role}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}