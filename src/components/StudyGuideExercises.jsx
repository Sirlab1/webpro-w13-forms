import { useState } from 'react';
import Field from './Field';

/* ---------- Exercise 1: bio field with a live counter ---------- */
function BioField() {
  const MAX = 200;
  const [bio, setBio] = useState('');
  const remaining = MAX - bio.length;
  const low = remaining < 20;

  return (
    <div className="field">
      <label htmlFor="ex1-bio">Bio</label>
      <textarea
        id="ex1-bio"
        value={bio}
        onChange={(e) => setBio(e.target.value.slice(0, MAX))}
        rows={4}
        placeholder="Your bio"
        aria-describedby="ex1-count"
      />
      <p id="ex1-count" className={low ? 'counter low' : 'counter'}>
        {bio.length} / {MAX}
        {low ? ` (${remaining} left)` : ''}
      </p>
    </div>
  );
}

/* ---------- Exercise 2: contact form ---------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: '', email: '', message: '' };

function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [thanksName, setThanksName] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!EMAIL_RE.test(form.email.trim())) errs.email = 'Enter a valid email address';
    if (!form.message.trim()) errs.message = 'Message is required';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setThanksName(form.name.trim()); // keep the name for the thank-you message
    setForm(EMPTY);                  // reset the form
    setErrors({});
  };

  if (thanksName) {
    return (
      <div role="status">
        <p>Thank you, {thanksName}! We&apos;ll be in touch.</p>
        <div className="buttons">
          <button type="button" className="btn" onClick={() => setThanksName(null)}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field
        id="cf-name"
        name="name"
        label="Name"
        required
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <Field
        id="cf-email"
        name="email"
        label="Email"
        type="email"
        required
        value={form.email}
        onChange={handleChange}
        error={errors.email}
      />
      <Field
        as="textarea"
        id="cf-message"
        name="message"
        label="Message"
        required
        rows={4}
        value={form.message}
        onChange={handleChange}
        error={errors.message}
      />
      <div className="buttons">
        <button type="submit" className="btn primary">
          Send
        </button>
      </div>
    </form>
  );
}

/* ---------- Exercise 3: skill picker ---------- */
const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python'];
const MAX_SKILLS = 3;

function SkillPicker() {
  const [selected, setSelected] = useState([]);
  const tooMany = selected.length > MAX_SKILLS;

  const toggle = (skill, checked) => {
    setSelected((prev) =>
      checked ? [...prev, skill] : prev.filter((s) => s !== skill)
    );
  };

  return (
    <fieldset className="radio-group">
      <legend>Choose your skills</legend>
      <p className={tooMany ? 'counter low' : 'counter'}>
        Selected: {selected.length} / {MAX_SKILLS}
      </p>
      {tooMany && (
        <p className="error" role="alert">
          Please select at most 3 skills.
        </p>
      )}
      <div className="radio-row">
        {SKILLS.map((skill) => (
          <label key={skill} className="radio">
            <input
              type="checkbox"
              checked={selected.includes(skill)}
              onChange={(e) => toggle(skill, e.target.checked)}
            />
            <span>{skill}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/* ---------- The three exercises together ---------- */
export default function StudyGuideExercises() {
  return (
    <div className="exercises">
      <section className="panel" aria-labelledby="ex1-heading">
        <h2 id="ex1-heading">Exercise 1 · Bio with a character counter</h2>
        <BioField />
      </section>

      <section className="panel" aria-labelledby="ex2-heading">
        <h2 id="ex2-heading">Exercise 2 · Contact form</h2>
        <ContactForm />
      </section>

      <section className="panel" aria-labelledby="ex3-heading">
        <h2 id="ex3-heading">Exercise 3 · Skill picker</h2>
        <SkillPicker />
      </section>
    </div>
  );
}
