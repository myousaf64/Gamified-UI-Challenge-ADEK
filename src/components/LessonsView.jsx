import React from 'react';

export default function LessonsView({ modules, selectedModule, onPickModule, onStartLesson, onStartQuiz }) {
  return (
    <section className="lessons-layout" aria-label="lesson explorer">
      <article className="panel lesson-list-panel">
        <h2>Lesson Modules</h2>
        <div className="module-grid">
          {modules.map((module) => {
            const active = selectedModule.id === module.id;
            const stateText = module.placeholder ? 'Coming soon' : 'Available now';
            return (
              <button
                key={module.id}
                type="button"
                className={active ? 'module-card is-active' : 'module-card'}
                onClick={() => onPickModule(module.id)}
              >
                <span className="module-topline">Grade {module.grade} • {module.subject}</span>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <div className="tag-row">
                  <span className="chip">{module.difficulty}</span>
                  <span className="chip">{module.duration}</span>
                  <span className={module.placeholder ? 'chip chip-muted' : 'chip chip-live'}>{stateText}</span>
                </div>
              </button>
            );
          })}
        </div>
      </article>

      <article className="panel lesson-detail-panel" aria-live="polite">
        <p className="eyebrow">Lesson detail</p>
        <h3>{selectedModule.title}</h3>
        <p>{selectedModule.description}</p>
        {selectedModule.placeholder ? (
          <div className="empty-state">
            <p>Full journey for this module is in production. Try the featured Solar System quest now.</p>
            <button type="button" className="cta" onClick={() => onPickModule('g4-sci-solar')}>
              Jump to Solar System
            </button>
          </div>
        ) : (
          <>
            <ol className="step-list">
              {selectedModule.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="hero-actions">
              <button type="button" className="cta" onClick={onStartLesson}>
                Start Lesson
              </button>
              <button type="button" className="ghost" onClick={onStartQuiz}>
                Start Challenge
              </button>
            </div>
          </>
        )}
      </article>
    </section>
  );
}
