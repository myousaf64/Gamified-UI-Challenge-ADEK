import React from 'react';

export default function ProgressView({ profile, modules }) {
  const totalTrackable = modules.filter((module) => !module.placeholder).length;
  const completion = Math.min(100, Math.round((profile.completedLessons.length / totalTrackable) * 100) || 0);
  const xpToNext = Math.max(0, profile.level * 120 - profile.xp);

  return (
    <section className="progress-grid" aria-label="progress tracking dashboard">
      <article className="panel">
        <p className="eyebrow">Progress map</p>
        <h2>Your STEM Growth</h2>
        <div className="meter-wrap" role="img" aria-label={`Overall completion ${completion} percent`}>
          <div className="meter-fill" style={{ width: `${completion}%` }} />
        </div>
        <p>{completion}% of active learning path completed.</p>
        <p className="mini-note">{xpToNext} XP to reach next level.</p>
      </article>

      <article className="panel">
        <h3>Unlocked Badges</h3>
        {profile.badges.length ? (
          <ul className="badge-list">
            {profile.badges.map((badge) => (
              <li key={badge} className="badge-item">
                <span aria-hidden="true">🏅</span>
                {badge}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mini-note">Complete your first challenge to unlock a badge.</p>
        )}
      </article>
    </section>
  );
}
