import React from 'react';
import { avatars } from '../data/mockData';

export default function OnboardingView({ name, selectedAvatar, setName, setSelectedAvatar, onStart }) {
  return (
    <section className="onboarding panel" aria-labelledby="onboarding-title">
      <p className="eyebrow">Welcome aboard</p>
      <h1 id="onboarding-title">Start your UAE STEM quest</h1>
      <p>
        Build skills in Math and Science through short missions, quizzes, and rewards made for ages 9-14.
      </p>

      <label className="input-group" htmlFor="student-name">
        Your explorer name
        <input
          id="student-name"
          type="text"
          value={name}
          maxLength={24}
          placeholder="Type your name"
          onChange={(event) => setName(event.target.value)}
        />
      </label>

      <fieldset className="avatar-picker">
        <legend>Pick your avatar</legend>
        <div className="avatar-grid">
          {avatars.map((avatar) => {
            const active = avatar.id === selectedAvatar;
            return (
              <button
                key={avatar.id}
                type="button"
                className={active ? 'avatar-btn is-active' : 'avatar-btn'}
                onClick={() => setSelectedAvatar(avatar.id)}
                aria-pressed={active}
              >
                <span aria-hidden="true">{avatar.emoji}</span>
                <span>{avatar.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <button type="button" className="cta" onClick={onStart} disabled={!name.trim()}>
        Launch Dashboard
      </button>
      <p className="mini-note">Arabic UI can be enabled in next phase. Layout already supports RTL-safe spacing.</p>
    </section>
  );
}
