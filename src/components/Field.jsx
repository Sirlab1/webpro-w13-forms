// A labelled input / select / textarea with an accessible hint and error.
// label + htmlFor, aria-describedby and aria-invalid are wired up here once.
export default function Field({
  id,
  name,
  label,
  as: Control = 'input',
  required,
  hint,
  error,
  children,
  ...rest
}) {
  const hintId = hint ? `${id}-hint` : null;
  const errorId = error ? `${id}-error` : null;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required && <span className="req" aria-hidden="true"> *</span>}
      </label>

      <Control
        id={id}
        name={name}
        aria-required={required ? 'true' : undefined}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        {...rest}
      >
        {children}
      </Control>

      {hint && <p className="hint" id={hintId}>{hint}</p>}
      {error && <p className="error" id={errorId}>{error}</p>}
    </div>
  );
}
