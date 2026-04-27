import React from 'react';

export default function QuizView({ module, questionIndex, selectedOption, reveal, onChoose, onSubmit, onNext, onReset }) {
  const questions = module.challenge.questions;
  const question = questions[questionIndex];
  const atEnd = questionIndex === questions.length - 1;

  if (!question) {
    return (
      <section className="panel">
        <h2>Challenge not available</h2>
        <p>This module challenge will unlock soon.</p>
        <button type="button" className="ghost" onClick={onReset}>
          Back to Lessons
        </button>
      </section>
    );
  }

  return (
    <section className="panel quiz-panel" aria-label="interactive challenge">
      <p className="eyebrow">Quiz challenge</p>
      <h2>{module.title}</h2>
      <p>
        Question {questionIndex + 1} of {questions.length}
      </p>

      <article className="question-card">
        <h3>{question.prompt}</h3>
        <div className="option-grid">
          {question.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const className = isSelected ? 'option-btn is-selected' : 'option-btn';
            return (
              <button
                key={option}
                type="button"
                className={className}
                onClick={() => onChoose(idx)}
                disabled={reveal}
              >
                {option}
              </button>
            );
          })}
        </div>
      </article>

      <div className="hero-actions">
        {!reveal ? (
          <button type="button" className="cta" onClick={onSubmit} disabled={selectedOption < 0}>
            Check Answer
          </button>
        ) : (
          <button type="button" className="cta" onClick={onNext}>
            {atEnd ? 'Claim Reward' : 'Next Question'}
          </button>
        )}
        <button type="button" className="ghost" onClick={onReset}>
          Exit Challenge
        </button>
      </div>

      {reveal ? (
        <p className={selectedOption === question.answer ? 'feedback success' : 'feedback error'}>
          {selectedOption === question.answer ? question.insight : 'Not quite. Try next question with the hint in lesson steps.'}
        </p>
      ) : null}
    </section>
  );
}
