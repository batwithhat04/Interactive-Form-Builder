import { getLabel } from '../utils/questionUtils';

const DEPTH_COLORS = [
  { border: '#6366f1', bg: 'rgba(99,102,241,0.06)', badge: '#6366f1' },
  { border: '#8b5cf6', bg: 'rgba(139,92,246,0.06)', badge: '#8b5cf6' },
  { border: '#a78bfa', bg: 'rgba(167,139,250,0.06)', badge: '#a78bfa' },
  { border: '#c4b5fd', bg: 'rgba(196,181,253,0.06)', badge: '#c4b5fd' },
];

/**
 * QuestionItem Component
 * Renders a single question card. This component is recursive, meaning
 * it can render instances of itself to create deep, nested follow-up questions.
 */
const QuestionItem = ({
  question,
  indexPath,
  onUpdate,
  onDelete,
  onAddChild,
  dragHandleProps,
}) => {
  const label = getLabel(indexPath);
  const depth = indexPath.length - 1;
  const colors = DEPTH_COLORS[Math.min(depth, DEPTH_COLORS.length - 1)];
  const isRoot = depth === 0;

  const handleTypeChange = (e) => onUpdate(question.id, 'type', e.target.value);
  const handleTextChange = (e) => onUpdate(question.id, 'text', e.target.value);
  const handleAnswerChange = (e) => onUpdate(question.id, 'answer', e.target.value);
  const handleAnswerTextChange = (e) => onUpdate(question.id, 'answerText', e.target.value);

  const showChildTrigger =
    question.type === 'true_false' && question.answer === 'true';

  return (
    <div
      className="question-item"
      style={{
        borderLeft: `3px solid ${colors.border}`,
        background: colors.bg,
        marginLeft: depth > 0 ? `${depth * 24}px` : '0',
      }}
    >
      {/* Header row */}
      <div className="question-header">
        <div className="question-header-left">
          {isRoot && dragHandleProps && (
            <span className="drag-handle" {...dragHandleProps} title="Drag to reorder this question">
              ⠿
            </span>
          )}
          <span className="question-label" style={{ background: colors.badge }}>
            {label}
          </span>
          <span className="question-depth-tag">
            {depth === 0 ? 'Main Question' : `Follow-up Level ${depth}`}
          </span>
        </div>
        <button
          className="btn-delete"
          onClick={() => onDelete(question.id)}
          title="Remove this question"
        >
          ✕
        </button>
      </div>

      {/* Text input */}
      <div className="question-body">
        <input
          type="text"
          className="question-input"
          placeholder={`What would you like to ask for ${label}?`}
          value={question.text}
          onChange={handleTextChange}
        />

        {/* Type selector */}
        <select
          className="question-select"
          value={question.type}
          onChange={handleTypeChange}
        >
          <option value="short_answer">Short Answer</option>
          <option value="true_false">True / False</option>
        </select>
      </div>

      {/* True/False answer section */}
      {question.type === 'true_false' && (
        <div className="trueFalse-row">
          <span className="trueFalse-label">If the answer is:</span>
          <label className="radio-label">
            <input
              type="radio"
              name={`answer-${question.id}`}
              value="true"
              checked={question.answer === 'true'}
              onChange={handleAnswerChange}
            />
            True
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name={`answer-${question.id}`}
              value="false"
              checked={question.answer === 'false'}
              onChange={handleAnswerChange}
            />
            False
          </label>
        </div>
      )}

      {/* Short Answer section */}
      {question.type === 'short_answer' && (
        <div className="shortAnswer-row">
          <input
            type="text"
            className="question-input answer-input"
            placeholder="Type a sample answer here..."
            value={question.answerText || ''}
            onChange={handleAnswerTextChange}
          />
        </div>
      )}

      {/* Children */}
      {question.children && question.children.length > 0 && (
        <div className="children-container">
          {question.children.map((child, i) => (
            <QuestionItem
              key={child.id}
              question={child}
              indexPath={[...indexPath, i]}
              onUpdate={onUpdate}
              onDelete={onDelete}
              onAddChild={onAddChild}
            />
          ))}
        </div>
      )}

      {/* Add child button */}
      {showChildTrigger && (
        <button
          className="btn-add-child"
          onClick={() => onAddChild(question.id)}
          style={{ borderColor: colors.border, color: colors.border }}
        >
          + Add a Follow-up Question
        </button>
      )}
    </div>
  );
};

export default QuestionItem;
