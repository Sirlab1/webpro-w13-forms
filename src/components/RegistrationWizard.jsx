import { useState } from 'react';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLES = ['Student', 'TA', 'Instructor'];
const TITLES = ['Personal info', 'Account setup', 'Preferences'];

// One validator per step. {} (no keys) means the step is valid.
const validators = [
  (f) => {
    const errs = {};
    if (f.name.trim().length < 2) errs.name = 'Name is required (min 2 characters).';
    if (!EMAIL_RE.test(f.email)) errs.email = 'Enter a valid email address.';
    return errs;
  },
  (f) => {
    const errs = {};
    if (f.username.length < 3) errs.username = 'Username must be at least 3 characters.';
    else if (/\s/.test(f.username)) errs.username = 'Username cannot contain spaces.';
    if (f.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    if (f.confirmPassword !== f.password || !f.confirmPassword)
      errs.confirmPassword = 'Passwords must match.';
    return errs;
  },
  () => ({}), // step 3: a role is always selected, so it is always valid
];

export default function RegistrationWizard() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [touched, setTouched] = useState({});
  const [form, setForm] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: 'Student',
    newsletter: false,
  });

  const errors = validators[step](form);
  const valid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid) return;
    if (step < 2) {
      setStep(step + 1);
      return;
    }
    console.log(form); // fullFormObject
    setDone(true);
  };

  const textField = (name, label, type = 'text') => {
    const error = touched[name] ? errors[name] : undefined;
    return (
      <div className="field">
        <label htmlFor={name}>{label}</label>
        <input
          id={name}
          name={name}
          type={type}
          value={form[name]}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
        />
        {error && (
          <p className="error" id={`${name}-error`}>
            {error}
          </p>
        )}
      </div>
    );
  };

  if (done) {
    return (
      <section className="panel wizard">
        <h2>Registration complete</h2>
        <p>Thanks, {form.name}! Open the browser console (F12) to see the form object.</p>
      </section>
    );
  }

  return (
    <form className="panel wizard" onSubmit={handleSubmit} noValidate>
      <p className="step-count">Step {step + 1} of 3</p>
      <h2>{TITLES[step]}</h2>

      {step === 0 && (
        <>
          {textField('name', 'Name')}
          {textField('email', 'Email', 'email')}
        </>
      )}

      {step === 1 && (
        <>
          {textField('username', 'Username')}
          {textField('password', 'Password', 'password')}
          {textField('confirmPassword', 'Confirm password', 'password')}
        </>
      )}

      {step === 2 && (
        <>
          <fieldset className="radio-group">
            <legend>Role</legend>
            <div className="radio-row">
              {ROLES.map((role) => (
                <label key={role} className="radio">
                  <input
                    type="radio"
                    name="role"
                    value={role}
                    checked={form.role === role}
                    onChange={handleChange}
                  />
                  <span>{role}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="check">
            <input
              type="checkbox"
              name="newsletter"
              checked={form.newsletter}
              onChange={handleChange}
            />
            Subscribe to the newsletter
          </label>

          <section className="summary">
            <h3>Review your details</h3>
            <dl>
              <div><dt>Name</dt><dd>{form.name}</dd></div>
              <div><dt>Email</dt><dd>{form.email}</dd></div>
              <div><dt>Username</dt><dd>{form.username}</dd></div>
              <div><dt>Password</dt><dd>••••••••</dd></div>
              <div><dt>Role</dt><dd>{form.role}</dd></div>
              <div><dt>Newsletter</dt><dd>{form.newsletter ? 'Yes' : 'No'}</dd></div>
            </dl>
          </section>
        </>
      )}

      <div className="buttons">
        <button
          type="button"
          className="btn"
          onClick={() => setStep(step - 1)}
          disabled={step === 0}
        >
          Previous
        </button>
        <button type="submit" className="btn primary" disabled={!valid}>
          {step === 2 ? 'Submit' : 'Next'}
        </button>
      </div>

      {!valid && <p className="hint">Fill in every field correctly to continue.</p>}
    </form>
  );
}
