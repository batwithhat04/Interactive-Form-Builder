import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import QuestionItem from './QuestionItem';
import { useFormState } from '../hooks/useFormState';
import SubmissionView from './SubmissionView';

/**
 * QuestionForm Component
 * The main container for building the form. Handles rendering the list
 * of questions, drag-and-drop reordering, and saving the state.
 */
const QuestionForm = () => {
  const {
    questions,
    submitted,
    submittedData,
    addQuestion,
    deleteQuestion,
    updateQuestion,
    addChild,
    reorderQuestions,
    handleSubmit,
    handleReset,
    clearAll,
  } = useFormState();

  const onDragEnd = (result) => {
    // If dropped outside the list, do nothing
    if (!result.destination) return;
    // If dropped in the same place, do nothing
    if (result.source.index === result.destination.index) return;
    
    reorderQuestions(result.source.index, result.destination.index);
  };

  if (submitted) {
    return (
      <SubmissionView
        questions={submittedData}
        onBack={handleReset}
        onClear={() => { clearAll(); handleReset(); }}
      />
    );
  }

  return (
    <div className="form-wrapper">
      <div className="form-toolbar">
        <span className="toolbar-info">
          {questions.length} question{questions.length !== 1 ? 's' : ''} added
          <span className="storage-badge">☁️ Saved to browser</span>
        </span>
        <button className="btn-clear-toolbar" onClick={clearAll} title="Start over entirely">
          ↻ Start Over
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="questions-root">
          {(provided, snapshot) => (
            <div
              className={`questions-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {questions.map((q, index) => (
                <Draggable key={q.id} draggableId={q.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={`draggable-wrapper ${snapshot.isDragging ? 'is-dragging' : ''}`}
                    >
                      <QuestionItem
                        question={q}
                        indexPath={[index]}
                        onUpdate={updateQuestion}
                        onDelete={deleteQuestion}
                        onAddChild={addChild}
                        dragHandleProps={provided.dragHandleProps}
                      />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {questions.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">👋</div>
          <p>It looks a bit empty here. Let's add your first question!</p>
        </div>
      )}

      <div className="form-footer">
        <button className="btn-add" onClick={addQuestion}>
          + Add a Question
        </button>
        <button
          className="btn-submit"
          onClick={handleSubmit}
          disabled={questions.length === 0}
        >
          Review Form ✨
        </button>
      </div>
    </div>
  );
};

export default QuestionForm;
