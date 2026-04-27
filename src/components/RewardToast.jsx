import React from 'react';

export default function RewardToast({ open, rewardLabel, xpReward, onClose }) {
  if (!open) return null;

  return (
    <aside className="reward-toast" role="status" aria-live="polite">
      <div>
        <p className="eyebrow">Reward unlocked</p>
        <h3>{rewardLabel}</h3>
        <p>+{xpReward} XP added to your journey.</p>
      </div>
      <button type="button" className="ghost" onClick={onClose}>
        Nice
      </button>
    </aside>
  );
}
