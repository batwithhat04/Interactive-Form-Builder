import { v4 as uuidv4 } from 'uuid';

/**
 * Creates a fresh, empty question object with a unique ID.
 * Ready to be added to the form!
 */
export const createQuestion = () => ({
  id: uuidv4(),
  text: '',
  type: 'short_answer',
  answer: null,       // true_false: 'true' | 'false'
  answerText: '',     // short_answer: user's typed response
  children: [],
});

/**
 * Generates a friendly, readable label for a question based on its position in the tree.
 * For example:
 *   [0]       => "Q1"
 *   [0, 1]    => "Q1.2"
 *   [0, 1, 0] => "Q1.2.1"
 */
export const getLabel = (indexPath) => {
  return 'Q' + indexPath.map((i) => i + 1).join('.');
};

/**
 * Creates a deep copy of our data so we don't accidentally mutate state directly.
 * Handy when loading or formatting data for submission.
 */
export const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

/**
 * Finds a specific question in our tree by its ID and updates it 
 * using the provided `updater` function. It safely recreates the tree structure.
 */
export const updateQuestionById = (questions, id, updater) => {
  return questions.map((q) => {
    if (q.id === id) return updater(q);
    return { ...q, children: updateQuestionById(q.children, id, updater) };
  });
};

/**
 * Traverses the question tree and removes the question with the matching ID,
 * taking all of its child follow-up questions with it.
 */
export const deleteQuestionById = (questions, id) => {
  return questions
    .filter((q) => q.id !== id)
    .map((q) => ({ ...q, children: deleteQuestionById(q.children, id) }));
};

/**
 * Finds a parent question by its ID and tacks on a brand new child question.
 */
export const addChildToQuestion = (questions, parentId) => {
  return questions.map((q) => {
    if (q.id === parentId) {
      return { ...q, children: [...q.children, createQuestion()] };
    }
    return { ...q, children: addChildToQuestion(q.children, parentId) };
  });
};

/**
 * Takes our deeply nested tree of questions and squashes them down into a single,
 * flat list. It also pre-calculates the labels (like "Q1.1") and depth levels 
 * so it's super easy to render the final submission view.
 */
export const flattenQuestions = (questions, prefix = []) => {
  let result = [];
  questions.forEach((q, i) => {
    const path = [...prefix, i];
    const label = getLabel(path);
    result.push({ ...q, label, depth: path.length - 1 });
    if (q.children && q.children.length > 0) {
      result = result.concat(flattenQuestions(q.children, path));
    }
  });
  return result;
};
