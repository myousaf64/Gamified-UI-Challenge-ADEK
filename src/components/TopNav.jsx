import React from 'react';

const views = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'lessons', label: 'Lessons' },
  { id: 'progress', label: 'Progress' },
  { id: 'profile', label: 'Profile' }
];

export default function TopNav({ activeView, onNavigate, profile, rtlReady }) {
  return (
    <header className="top-nav shell-card" role="banner">
      <div>
        <p className="eyebrow">Nukhba Quest</p>
        <h1>Math + Science Explorer</h1>
      </div>
      <div className="top-nav-meta" aria-label="student status">
        <span className="pill pill-xp">XP {profile.xp}</span>
        <span className="pill">Level {profile.level}</span>
        <span className="pill">Streak {profile.streak} day</span>
        {rtlReady ? <span className="pill pill-alt">Arabic-ready</span> : null}
      </div>
      <nav aria-label="Primary navigation">
        <ul className="nav-list">
          {views.map((view) => (
            <li key={view.id}>
              <button
                type="button"
                className={view.id === activeView ? 'nav-btn is-active' : 'nav-btn'}
                onClick={() => onNavigate(view.id)}
              >
                {view.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
