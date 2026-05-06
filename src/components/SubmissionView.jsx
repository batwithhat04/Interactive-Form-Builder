import { flattenQuestions } from '../utils/questionUtils';

const TYPE_LABELS = {
  short_answer: 'Short Answer',
  true_false: 'True / False',
};

/**
 * SubmissionView Component
 * Renders the final, flattened list of all questions and their nested 
 * structure after the user decides they are done building the form.
 */
const SubmissionView = ({ questions, onBack, onClear }) => {
  const flat = flattenQuestions(questions);

  return (
    <div className="submission-view">
      <div className="submission-header">
        <div className="submission-icon">🎉</div>
        <h2>Awesome, your form is ready!</h2>
        <p className="submission-subtitle">
          Take a look at how your questions are organized below.
        </p>
      </div>

      <div className="submission-list">
        {flat.length === 0 ? (
          <p className="empty-msg">Oops, it seems you haven't added any questions yet.</p>
        ) : (
          flat.map((q) => (
            <div
              key={q.id}
              className="submission-item"
              style={{ paddingLeft: `${q.depth * 28 + 16}px` }}
            >
              <div className="submission-item-inner">
                <span className="sub-label">
                  {'└'.repeat(q.depth > 0 ? 1 : 0)} {q.label}
                </span>
                <div className="sub-content">
                  <p className="sub-text">
                    {q.text || <em className="no-text">— Missing question text —</em>}
                  </p>
                  <div className="sub-meta">
                    <span className="meta-badge type-badge">
                      {TYPE_LABELS[q.type]}
                    </span>
                    {q.type === 'true_false' && q.answer && (
                      <span
                        className={`meta-badge answer-badge ${
                          q.answer === 'true' ? 'answer-true' : 'answer-false'
                        }`}
                      >
                        Answer: {q.answer === 'true' ? 'True' : 'False'}
                      </span>
                    )}
                    {q.type === 'short_answer' && q.answerText && (
                      <span className="meta-badge answer-text-badge">
                        Answer: {q.answerText}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="submission-actions">
        <button className="btn-back" onClick={onBack}>
          ← Back to Editing
        </button>
        <button className="btn-clear" onClick={onClear}>
          🗑 Start Over
        </button>
      </div>
    </div>
  );
};

export default SubmissionView;
