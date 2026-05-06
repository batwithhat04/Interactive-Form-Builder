import { useState, useEffect } from 'react';
import { createQuestion, updateQuestionById, deleteQuestionById, addChildToQuestion, deepClone } from '../utils/questionUtils';

const STORAGE_KEY = 'dynamic_form_questions';

/**
 * useFormState Hook
 * This custom hook is the brain of our application! It manages the state 
 * of all our questions, handles saving progress to the browser (localStorage),
 * and provides simple helper methods to manipulate the question data.
 */
export const useFormState = () => {
  // Load questions from localStorage if available, or start with one empty question
  const [questions, setQuestions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? deepClone(JSON.parse(saved)) : [createQuestion()];
    } catch {
      return [createQuestion()];
    }
  });

  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState([]);

  // Whenever our questions change, auto-save them to the browser!
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
  }, [questions]);

  // Adds a brand new question at the bottom of the form
  const addQuestion = () => {
    setQuestions((prev) => [...prev, createQuestion()]);
  };

  // Removes a question and all of its follow-up sub-questions
  const deleteQuestion = (id) => {
    setQuestions((prev) => deleteQuestionById(prev, id));
  };

  // Updates a specific field on a question (like its text, type, or answer)
  const updateQuestion = (id, field, value) => {
    setQuestions((prev) =>
      updateQuestionById(prev, id, (q) => {
        const updated = { ...q, [field]: value };
        // Reset answer & children when type changes away from true_false
        if (field === 'type' && value !== 'true_false') {
          updated.answer = null;
          updated.children = [];
        }
        // Reset answerText when switching to true_false
        if (field === 'type' && value === 'true_false') {
          updated.answerText = '';
        }
        // Reset children when answer changes to false
        if (field === 'answer' && value === 'false') {
          updated.children = [];
        }
        return updated;
      })
    );
  };

  // Appends a new sub-question to a parent
  const addChild = (parentId) => {
    setQuestions((prev) => addChildToQuestion(prev, parentId));
  };

  // Rearranges parent questions when the user drags and drops them
  const reorderQuestions = (sourceIndex, destinationIndex) => {
    setQuestions((prev) => {
      const result = Array.from(prev);
      const [removed] = result.splice(sourceIndex, 1);
      result.splice(destinationIndex, 0, removed);
      return result;
    });
  };

  const handleSubmit = () => {
    setSubmittedData(deepClone(questions));
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmittedData([]);
  };

  const clearAll = () => {
    const fresh = [createQuestion()];
    setQuestions(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  };

  return {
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
  };
};
