import { useState } from 'react';
import ProfileEditor from './components/ProfileEditor';
import RegistrationWizard from './components/RegistrationWizard';
import MultipleInputsDemo from './components/MultipleInputsDemo';
import StudyGuideExercises from './components/StudyGuideExercises';

const VIEWS = [
  { id: 'profile', label: 'Student profile editor', Component: ProfileEditor },
  { id: 'wizard', label: 'Multi-step registration', Component: RegistrationWizard },
  { id: 'multi', label: 'Multiple inputs demo', Component: MultipleInputsDemo },
  { id: 'exercises', label: 'Study guide exercises', Component: StudyGuideExercises },
];

export default function App() {
  const [view, setView] = useState('profile');

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student portal</h1>
        <p>Week 13 · React forms and controlled components</p>
      </header>

      <nav aria-label="Forms">
        <ul className="tabs">
          {VIEWS.map((v) => (
            <li key={v.id}>
              <button
                type="button"
                className={v.id === view ? 'tab active' : 'tab'}
                aria-current={v.id === view ? 'page' : undefined}
                onClick={() => setView(v.id)}
              >
                {v.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <main>
        {/* Both stay mounted (just hidden) so switching tabs keeps your data */}
        {VIEWS.map(({ id, Component }) => (
          <div key={id} hidden={id !== view}>
            <Component />
          </div>
        ))}
      </main>
    </div>
  );
}
