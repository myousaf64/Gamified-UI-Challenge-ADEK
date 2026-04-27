import React from 'react';

export default function DashboardView({ profile, featuredModule, nextLine, onGoLessons, onResumeQuiz }) {
  return (
    <section className="dashboard-grid" aria-label="student dashboard">
      <article className="panel hero-panel">
        <p className="eyebrow">Daily mission</p>
        <h2>{featuredModule.title}</h2>
        <p>{featuredModule.description}</p>
        <div className="tag-row" aria-label="module info">
          <span className="chip">Grade {featuredModule.grade}</span>
          <span className="chip">{featuredModule.subject}</span>
          <span className="chip">{featuredModule.duration}</span>
          <span className="chip">{featuredModule.localeHint}</span>
        </div>
        <div className="hero-actions">
          <button type="button" className="cta" onClick={onGoLessons}>
            Explore Lessons
          </button>
          <button type="button" className="ghost" onClick={onResumeQuiz}>
            Continue Challenge
          </button>
        </div>
      </article>

      <article className="panel stats-panel" aria-label="gamified progress snapshot">
        <h3>Your Growth</h3>
        <ul className="stat-list">
          <li>
            <span>Total XP</span>
            <strong>{profile.xp}</strong>
          </li>
          <li>
            <span>Current Level</span>
            <strong>{profile.level}</strong>
          </li>
          <li>
            <span>Streak</span>
            <strong>{profile.streak} days</strong>
          </li>
          <li>
            <span>Badges</span>
            <strong>{profile.badges.length}</strong>
          </li>
        </ul>
        <p className="mini-note">{nextLine}</p>
      </article>
    </section>
  );
}
