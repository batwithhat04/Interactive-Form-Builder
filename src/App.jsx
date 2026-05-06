import QuestionForm from './components/QuestionForm';
import './App.css';

/**
 * App Component
 * This is the root of our application. It sets up a welcoming header,
 * highlights some key features, and renders the main QuestionForm.
 */
function App() {
  return (
    <div className="app">
      {/* Friendly Hero Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-icon">✨</div>
          <div>
            <h1 className="header-title">Interactive Form Builder</h1>
            <p className="header-subtitle">
              Craft beautiful, nested questionnaires with follow-up questions and easy drag-and-drop.
            </p>
          </div>
        </div>
        <div className="header-features">
          <span className="feature-chip">Auto-numbering</span>
          <span className="feature-chip">Deep Nesting</span>
          <span className="feature-chip">Drag & Drop</span>
          <span className="feature-chip">Auto-saves</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="app-main">
        <QuestionForm />
      </main>

      {/* Simple Footer */}
      <footer className="app-footer">
        <p>Crafted with React + Vite · Auto-saves to your browser · Drag & drop ready</p>
      </footer>
    </div>
  );
}

export default App;
