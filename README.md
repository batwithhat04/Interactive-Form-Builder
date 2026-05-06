# 🧩 Dynamic Question Builder

A dynamic, nested form builder built with **React + Vite** where users can create parent/child questions with auto-numbering, drag-and-drop reordering, local storage persistence, and a hierarchical submission view.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Add Parent Questions** | Click "Add New Question" to add dynamically |
| **Question Types** | Short Answer or True / False |
| **Nested Sub-Questions** | True/False → Answer "True" → unlocks child questions (infinitely recursive) |
| **Auto-Numbering** | Q1, Q1.1, Q1.1.1, Q2 … automatically |
| **Delete** | Remove any question (and all its children) |
| **Drag & Drop Reordering** | Reorder parent questions via drag handle (powered by `@hello-pangea/dnd`) |
| **Local Storage Persistence** | Form auto-saves on every change — no progress lost on refresh |
| **Submission View** | Hierarchical review of all questions on submit |
| **Responsive Design** | Works on mobile and desktop |

---

## 🚀 Setup & Run Instructions

### Prerequisites
- **Node.js** v18+ — [Download here](https://nodejs.org/)
- **npm** v9+

### 1. Clone / Enter the project directory
```bash
cd path/to/Infollion
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

The app will be available at **http://localhost:5173/**

### 4. Build for production (optional)
```bash
npm run build
```
Output will be in the `dist/` folder.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── QuestionForm.jsx      # Main form with DnD context
│   ├── QuestionItem.jsx      # Recursive question component
│   └── SubmissionView.jsx    # Hierarchical results view
├── hooks/
│   └── useFormState.js       # State management + localStorage
├── utils/
│   └── questionUtils.js      # Pure helper functions (CRUD, numbering)
├── App.jsx                   # Root component + layout
├── App.css                   # All component styles
├── index.css                 # Global styles + design tokens
└── main.jsx                  # React entry point
```

---

## 🎮 How to Use

1. **Add a question** → Click `+ Add New Question`
2. **Enter text** → Type your question in the input field
3. **Choose type** → Select `Short Answer` or `True / False` from the dropdown
4. **Branch on True** → If True/False, select **True** as the answer to reveal `+ Add Sub-Question`
5. **Nest deeper** → Sub-questions can also be True/False and have their own children
6. **Reorder** → Drag the `⠿` handle on parent questions to reorder them
7. **Delete** → Click the `✕` button on any question to remove it (and its children)
8. **Submit** → Click `Submit Form →` to see a full hierarchical review
9. **Auto-save** → All changes are saved to localStorage automatically

---

## 🛠 Tech Stack

- **React 19** + **Vite 8**
- **@hello-pangea/dnd** — Drag and drop (maintained fork of react-beautiful-dnd)
- **uuid** — Unique IDs for questions
- **Vanilla CSS** — Custom dark theme design system
- **Google Fonts (Inter)** — Typography

---

## 📦 Dependencies

```json
{
  "@hello-pangea/dnd": "^18.x",
  "uuid": "^11.x",
  "react": "^19.x",
  "react-dom": "^19.x"
}
```
