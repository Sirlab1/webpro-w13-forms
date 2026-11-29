// Radio buttons are controlled with `checked`, not `value`
export default function RadioGroup({
  id,
  name,
  legend,
  options,
  value,
  onChange,
  error,
  required,
}) {
  return (
    <fieldset
      className="radio-group"
      role="radiogroup"
      aria-required={required ? 'true' : undefined}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <legend>
        {legend}
        {required && <span className="req" aria-hidden="true"> *</span>}
      </legend>

      <div className="radio-row">
        {options.map((opt) => (
          <label key={opt.value} className="radio">
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={onChange}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>

      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </fieldset>
  );
}
