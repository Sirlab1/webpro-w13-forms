import { useState, useRef, useEffect } from 'react';
import Field from './Field';
import RadioGroup from './RadioGroup';
import TagInput from './TagInput';
import ProfileCard from './ProfileCard';
import useObjectUrl from '../hooks/useObjectUrl';

const MAJORS = [
  'Computer Engineering',
  'Software Engineering',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Business Administration',
  'Design',
];
const YEAR_OPTIONS = ['1', '2', '3', '4'].map((y) => ({ value: y, label: y }));
const MAX_BIO = 200;
const MAX_PHOTO_MB = 2;
const FIELD_ORDER = ['name', 'studentId', 'major', 'year', 'bio', 'photo'];
const INITIAL = { name: '', studentId: '', major: '', year: '', bio: '', skills: [] };

function photoError(photo) {
  if (!photo) return 'Choose a profile photo.';
  if (!photo.type.startsWith('image/')) return 'The photo must be an image file (JPG, PNG, WebP).';
  if (photo.size > MAX_PHOTO_MB * 1024 * 1024) return `The photo must be ${MAX_PHOTO_MB} MB or smaller.`;
  return '';
}

// Returns an errors object. An empty object means the form is valid.
function validate(form, photo) {
  const errs = {};
  const id = form.studentId.trim();

  if (!form.name.trim()) errs.name = 'Name is required.';

  if (!id) errs.studentId = 'Student ID is required.';
  else if (!/^\d{10}$/.test(id)) errs.studentId = 'Student ID must be exactly 10 digits.';

  if (!form.major) errs.major = 'Choose a major.';
  if (!form.year) errs.year = 'Choose a year.';

  if (!form.bio.trim()) errs.bio = 'Bio is required.';
  else if (form.bio.length > MAX_BIO) errs.bio = `Bio must be ${MAX_BIO} characters or fewer.`;

  const pe = photoError(photo);
  if (pe) errs.photo = pe;

  return errs;
}

export default function ProfileEditor() {
  const [form, setForm] = useState(INITIAL);
  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const fileRef = useRef(null); // file inputs cannot be controlled by state
  const previewHeadingRef = useRef(null);

  const previewFile = photo && !photoError(photo) ? photo : null;
  const photoPreviewUrl = useObjectUrl(previewFile);

  // After a successful submit, move focus to the preview card
  useEffect(() => {
    if (submitted) previewHeadingRef.current?.focus();
  }, [submitted]);

  // One handler for every text, select and radio field: [name] is a computed key
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handlePhotoChange = () => {
    setPhoto(fileRef.current.files[0] ?? null);
    setErrors((prev) => ({ ...prev, photo: undefined }));
  };

  // Validate a single field when the user leaves it
  const handleBlur = (e) => {
    const { name } = e.target;
    const found = validate(form, photo)[name];
    setErrors((prev) => ({ ...prev, [name]: found }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page reload
    const errs = validate(form, photo);

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      const firstInvalid = FIELD_ORDER.find((key) => errs[key]);
      e.currentTarget.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setSubmitted({
      ...form,
      name: form.name.trim(),
      studentId: form.studentId.trim(),
      bio: form.bio.trim(),
      photo,
    });
  };

  const handleReset = () => {
    setForm(INITIAL);
    setPhoto(null);
    setErrors({});
    setSubmitted(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const bioLength = form.bio.length;
  const overLimit = bioLength > MAX_BIO;

  return (
    <div className="editor">
      <form className="panel" onSubmit={handleSubmit} noValidate aria-labelledby="editor-heading">
        <h2 id="editor-heading">Student profile</h2>
        <p className="note">Fields marked * are required.</p>

        <Field
          id="pe-name"
          name="name"
          label="Full name"
          required
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.name}
        />

        <Field
          id="pe-studentId"
          name="studentId"
          label="Student ID"
          required
          inputMode="numeric"
          hint="10 digits, for example 2024123456"
          value={form.studentId}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.studentId}
        />

        <Field
          as="select"
          id="pe-major"
          name="major"
          label="Major"
          required
          value={form.major}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.major}
        >
          <option value="">Choose a major</option>
          {MAJORS.map((major) => (
            <option key={major} value={major}>
              {major}
            </option>
          ))}
        </Field>

        <RadioGroup
          id="pe-year"
          name="year"
          legend="Year (1–4)"
          required
          options={YEAR_OPTIONS}
          value={form.year}
          onChange={handleChange}
          error={errors.year}
        />

        <Field
          as="textarea"
          id="pe-bio"
          name="bio"
          label="Bio"
          required
          rows={4}
          value={form.bio}
          onChange={handleChange}
          onBlur={handleBlur}
          hint={
            <span className={overLimit ? 'over' : undefined}>
              {bioLength} / {MAX_BIO} characters{overLimit ? ' (too long)' : ''}
            </span>
          }
          error={errors.bio}
        />

        <div className="field">
          <label htmlFor="pe-photo">
            Photo<span className="req" aria-hidden="true"> *</span>
          </label>
          <input
            ref={fileRef}
            id="pe-photo"
            name="photo"
            type="file"
            accept="image/*"
            aria-required="true"
            aria-invalid={errors.photo ? 'true' : undefined}
            aria-describedby={errors.photo ? 'pe-photo-error' : undefined}
            onChange={handlePhotoChange}
            onBlur={handleBlur}
          />
          {photoPreviewUrl && (
            <img className="thumb" src={photoPreviewUrl} alt="Preview of the selected photo" />
          )}
          {errors.photo && (
            <p className="error" id="pe-photo-error">
              {errors.photo}
            </p>
          )}
        </div>

        <TagInput
          id="pe-skills"
          label="Skills (optional)"
          tags={form.skills}
          onChange={(skills) => setForm((prev) => ({ ...prev, skills }))}
        />

        <div className="buttons">
          <button type="submit" className="btn primary">
            Show profile preview
          </button>
          <button type="button" className="btn" onClick={handleReset}>
            Reset form
          </button>
        </div>
      </form>

      <aside className="preview" aria-labelledby="preview-heading">
        <h2 id="preview-heading" ref={previewHeadingRef} tabIndex={-1}>
          Profile preview
        </h2>
        {submitted ? (
          <ProfileCard profile={submitted} />
        ) : (
          <p className="placeholder">Submit the form to see the profile card here.</p>
        )}
      </aside>
    </div>
  );
}
