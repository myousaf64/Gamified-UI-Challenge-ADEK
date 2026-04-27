import React, { useMemo, useState } from 'react';
import DashboardView from './components/DashboardView';
import LessonsView from './components/LessonsView';
import OnboardingView from './components/OnboardingView';
import ProfileView from './components/ProfileView';
import ProgressView from './components/ProgressView';
import QuizView from './components/QuizView';
import RewardToast from './components/RewardToast';
import TopNav from './components/TopNav';
import { modules, motivationalLines } from './data/mockData';

const STORAGE_KEY = 'nukhba-quest-progress-v1';

function safeLoad() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function computeLevel(xp) {
  return Math.max(1, Math.floor(xp / 120) + 1);
}

export default function App() {
  const initial = safeLoad();
  const [started, setStarted] = useState(Boolean(initial?.started));
  const [activeView, setActiveView] = useState('dashboard');
  const [name, setName] = useState(initial?.name || '');
  const [selectedAvatar, setSelectedAvatar] = useState(initial?.avatar || 'falcon');
  const [moduleId, setModuleId] = useState('g4-sci-solar');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(-1);
  const [reveal, setReveal] = useState(false);
  const [rewardOpen, setRewardOpen] = useState(false);
  const [profile, setProfile] = useState(
    initial?.profile || {
      xp: 40,
      level: 1,
      streak: 3,
      completedLessons: [],
      badges: []
    }
  );

  const selectedModule = useMemo(
    () => modules.find((module) => module.id === moduleId) || modules[0],
    [moduleId]
  );
  const featuredModule = useMemo(() => modules.find((module) => module.featured) || modules[0], []);
  const nextLine = useMemo(
    () => motivationalLines[(profile.completedLessons.length + profile.badges.length) % motivationalLines.length],
    [profile.badges.length, profile.completedLessons.length]
  );

  const learner = {
    name: name.trim() || 'Explorer',
    avatar: selectedAvatar,
    ...profile
  };

  function persist(nextProfile, nextStarted = started, nextName = name, nextAvatar = selectedAvatar) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        started: nextStarted,
        name: nextName,
        avatar: nextAvatar,
        profile: nextProfile
      })
    );
  }

  function handleStart() {
    const nextStarted = true;
    setStarted(nextStarted);
    setActiveView('dashboard');
    persist(profile, nextStarted, name, selectedAvatar);
  }

  function startLesson() {
    setActiveView('lessons');
  }

  function startQuiz() {
    setQuestionIndex(0);
    setSelectedOption(-1);
    setReveal(false);
    setActiveView('quiz');
  }

  function submitAnswer() {
    setReveal(true);
  }

  function nextQuestion() {
    if (questionIndex < selectedModule.challenge.questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(-1);
      setReveal(false);
      return;
    }

    const rewardLabel = selectedModule.rewardLabel;
    const gainedXp = selectedModule.challenge.xpReward;
    const nextXp = profile.xp + gainedXp;
    const nextCompletedLessons = profile.completedLessons.includes(selectedModule.id)
      ? profile.completedLessons
      : [...profile.completedLessons, selectedModule.id];
    const nextBadges = profile.badges.includes(rewardLabel)
      ? profile.badges
      : [...profile.badges, rewardLabel];

    const nextProfile = {
      ...profile,
      xp: nextXp,
      level: computeLevel(nextXp),
      streak: profile.streak + 1,
      completedLessons: nextCompletedLessons,
      badges: nextBadges
    };

    setProfile(nextProfile);
    setRewardOpen(true);
    setActiveView('progress');
    persist(nextProfile);
  }

  function resetQuiz() {
    setActiveView('lessons');
    setSelectedOption(-1);
    setReveal(false);
    setQuestionIndex(0);
  }

  function renderView() {
    if (!started) {
      return (
        <OnboardingView
          name={name}
          selectedAvatar={selectedAvatar}
          setName={setName}
          setSelectedAvatar={setSelectedAvatar}
          onStart={handleStart}
        />
      );
    }

    if (activeView === 'dashboard') {
      return (
        <DashboardView
          profile={profile}
          featuredModule={featuredModule}
          nextLine={nextLine}
          onGoLessons={() => setActiveView('lessons')}
          onResumeQuiz={startQuiz}
        />
      );
    }

    if (activeView === 'lessons') {
      return (
        <LessonsView
          modules={modules}
          selectedModule={selectedModule}
          onPickModule={setModuleId}
          onStartLesson={startLesson}
          onStartQuiz={startQuiz}
        />
      );
    }

    if (activeView === 'quiz') {
      return (
        <QuizView
          module={selectedModule}
          questionIndex={questionIndex}
          selectedOption={selectedOption}
          reveal={reveal}
          onChoose={setSelectedOption}
          onSubmit={submitAnswer}
          onNext={nextQuestion}
          onReset={resetQuiz}
        />
      );
    }

    if (activeView === 'progress') {
      return <ProgressView profile={profile} modules={modules} />;
    }

    return <ProfileView learner={learner} />;
  }

  return (
    <div className="app-shell" dir="ltr">
      <div className="bg-pattern" aria-hidden="true" />
      <main className="content-wrap">
        {started ? (
          <TopNav
            activeView={activeView}
            onNavigate={setActiveView}
            profile={profile}
            rtlReady
          />
        ) : null}
        {renderView()}
      </main>
      <RewardToast
        open={rewardOpen}
        rewardLabel={selectedModule.rewardLabel}
        xpReward={selectedModule.challenge.xpReward}
        onClose={() => setRewardOpen(false)}
      />
    </div>
  );
}
