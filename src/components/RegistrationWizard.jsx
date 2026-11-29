import { useState, useRef, useEffect } from 'react';
import Field from './Field';
import RadioGroup from './RadioGroup';

const STEPS = ['Personal info', 'Account setup', 'Preferences'];
const ROLES = ['Student', 'TA', 'Instructor'];
const ROLE_OPTIONS = ROLES.map((r) => ({ value: r, label: r }));
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL = {
  name: '',
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
  role: 'Student',
  newsletter: false,
};

// One validator per step. Each returns an errors object ({} = valid).
const validators = [
  (f) => {
    const errs = {};
    if (f.name.trim().length < 2) errs.name = 'Enter your name (at least 2 characters).';
    if (!EMAIL_RE.test(f.email.trim())) errs.email = 'Enter a valid email address.';
    return errs;
  },
  (f) => {
    const errs = {};
    if (f.username.length < 3) errs.username = 'Username must be at least 3 characters.';
    else if (/\s/.test(f.username)) errs.username = 'Username cannot contain spaces.';
    if (f.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    if (!f.confirmPassword) errs.confirmPassword = 'Confirm your password.';
    else if (f.confirmPassword !== f.password) errs.confirmPassword = 'Passwords do not match.';
    return errs;
  },
  (f) => {
    const errs = {};
    if (!ROLES.includes(f.role)) errs.role = 'Choose a role.';
    return errs;
  },
];

export default function RegistrationWizard() {
  // All steps share ONE form object, so Previous never loses data
  const [form, setForm] = useState(INITIAL);
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState({});
  const [done, setDone] = useState(false);

  const headingRef = useRef(null);
  const shouldFocus = useRef(false);

  // Derived, not stored: errors for the current step
  const errors = validators[step](form);
  const stepValid = Object.keys(errors).length === 0;
  const isLast = step === STEPS.length - 1;

  // Move focus to the step heading after Next / Previous (screen readers)
  useEffect(() => {
    if (shouldFocus.current) {
      headingRef.current?.focus();
      shouldFocus.current = false;
    }
  }, [step, done]);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  // Only show an error once the user has visited that field
  const showError = (name) => (touched[name] ? errors[name] : undefined);

  const goBack = () => {
    shouldFocus.current = true;
    setStep((s) => s - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!stepValid) return;

    if (!isLast) {
      shouldFocus.current = true;
      setStep((s) => s + 1);
      return;
    }

    // Final submit: log the full form object (as the challenge asks).
    // Real apps never log or send a password like this.
    const payload = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
    };
    delete payload.confirmPassword;
    console.log(payload);

    shouldFocus.current = true;
    setDone(true);
  };

  const reset = () => {
    setForm(INITIAL);
    setTouched({});
    setStep(0);
    setDone(false);
    shouldFocus.current = true;
  };

  if (done) {
    return (
      <section className="panel wizard" aria-labelledby="wizard-heading">
        <h2 id="wizard-heading" ref={headingRef} tabIndex={-1}>
          Registration complete
        </h2>
        <p>
          Thanks, {form.name.trim()}! The account <strong>{form.username}</strong> is
          ready. The full form object was written to the browser console (press F12 and
          open the Console tab).
        </p>
        <div className="buttons">
          <button type="button" className="btn primary" onClick={reset}>
            Start over
          </button>
        </div>
      </section>
    );
  }

  return (
    <form className="panel wizard" onSubmit={handleSubmit} noValidate aria-labelledby="wizard-heading">
      <ol className="stepper" aria-label="Registration progress">
        {STEPS.map((label, i) => (
          <li
            key={label}
            className={i === step ? 'current' : i < step ? 'complete' : undefined}
            aria-current={i === step ? 'step' : undefined}
          >
            {label}
          </li>
        ))}
      </ol>

      <p className="step-count">
        Step {step + 1} of {STEPS.length}
      </p>
      <h2 id="wizard-heading" ref={headingRef} tabIndex={-1}>
        {STEPS[step]}
      </h2>

      {step === 0 && (
        <>
          <Field
            id="rw-name"
            name="name"
            label="Name"
            required
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={showError('name')}
          />
          <Field
            id="rw-email"
            name="email"
            label="Email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={showError('email')}
          />
        </>
      )}

      {step === 1 && (
        <>
          <Field
            id="rw-username"
            name="username"
            label="Username"
            required
            autoComplete="username"
            hint="At least 3 characters, no spaces."
            value={form.username}
            onChange={handleChange}
            onBlur={handleBlur}
            error={showError('username')}
          />
          <Field
            id="rw-password"
            name="password"
            label="Password"
            type="password"
            required
            autoComplete="new-password"
            hint="At least 8 characters."
            value={form.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={showError('password')}
          />
          <Field
            id="rw-confirm"
            name="confirmPassword"
            label="Confirm password"
            type="password"
            required
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            error={showError('confirmPassword')}
          />
        </>
      )}

      {step === 2 && (
        <>
          <RadioGroup
            id="rw-role"
            name="role"
            legend="Role"
            required
            options={ROLE_OPTIONS}
            value={form.role}
            onChange={handleChange}
            error={errors.role}
          />

          <label className="check">
            <input
              type="checkbox"
              name="newsletter"
              checked={form.newsletter}
              onChange={handleChange}
            />
            Subscribe to the newsletter
          </label>

          <section className="summary" aria-labelledby="summary-heading">
            <h3 id="summary-heading">Review your details</h3>
            <dl>
              <div>
                <dt>Name</dt>
                <dd>{form.name.trim()}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{form.email.trim()}</dd>
              </div>
              <div>
                <dt>Username</dt>
                <dd>{form.username}</dd>
              </div>
              <div>
                <dt>Password</dt>
                <dd>••••••••</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{form.role}</dd>
              </div>
              <div>
                <dt>Newsletter</dt>
                <dd>{form.newsletter ? 'Yes' : 'No'}</dd>
              </div>
            </dl>
          </section>
        </>
      )}

      <div className="buttons">
        <button type="button" className="btn" onClick={goBack} disabled={step === 0}>
          Previous
        </button>
        <button type="submit" className="btn primary" disabled={!stepValid}>
          {isLast ? 'Submit' : 'Next'}
        </button>
      </div>

      {!stepValid && (
        <p className="hint">Fill in every field correctly to continue.</p>
      )}
    </form>
  );
}
