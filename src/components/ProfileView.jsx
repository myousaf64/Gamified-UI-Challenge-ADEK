import React from 'react';
import { avatars } from '../data/mockData';

export default function ProfileView({ learner }) {
  const avatar = avatars.find((item) => item.id === learner.avatar);

  return (
    <section className="panel profile-panel" aria-label="student profile">
      <p className="eyebrow">Student profile</p>
      <div className="profile-top">
        <div className="profile-avatar" aria-hidden="true">
          {avatar?.emoji || '🌟'}
        </div>
        <div>
          <h2>{learner.name}</h2>
          <p>Level {learner.level} Explorer</p>
          <p className="mini-note">Learning focus: Math and Science, grades 4-8</p>
        </div>
      </div>
      <ul className="profile-stats">
        <li>
          <span>Total XP</span>
          <strong>{learner.xp}</strong>
        </li>
        <li>
          <span>Current streak</span>
          <strong>{learner.streak} days</strong>
        </li>
        <li>
          <span>Completed lessons</span>
          <strong>{learner.completedLessons.length}</strong>
        </li>
        <li>
          <span>Badges</span>
          <strong>{learner.badges.length}</strong>
        </li>
      </ul>
    </section>
  );
}
