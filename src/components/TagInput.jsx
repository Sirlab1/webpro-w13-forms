import { useState } from 'react';

const MAX_TAGS = 8;

// Stretch goal: skills as tags. Enter adds a tag, x removes it.
export default function TagInput({ id, label, tags, onChange }) {
  const [draft, setDraft] = useState('');
  const [message, setMessage] = useState('');

  const addTag = () => {
    const tag = draft.trim();
    if (!tag) return;
    if (tags.some((t) => t.toLowerCase() === tag.toLowerCase())) {
      setMessage(`“${tag}” is already added.`);
      return;
    }
    if (tags.length >= MAX_TAGS) {
      setMessage(`You can add up to ${MAX_TAGS} skills.`);
      return;
    }
    onChange([...tags, tag]);
    setDraft('');
    setMessage('');
  };

  const removeTag = (tag) => onChange(tags.filter((t) => t !== tag));

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault(); // Enter must not submit the whole form
      addTag();
    }
  };

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        maxLength={20}
        autoComplete="off"
        aria-describedby={`${id}-hint`}
      />
      <p className="hint" id={`${id}-hint`}>
        Press Enter to add a skill (up to {MAX_TAGS}).
      </p>
      {message && <p className="error" role="status">{message}</p>}

      {tags.length > 0 && (
        <ul className="tags" aria-label="Added skills">
          {tags.map((tag) => (
            <li key={tag}>
              {tag}
              <button
                type="button"
                aria-label={`Remove ${tag}`}
                onClick={() => removeTag(tag)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
