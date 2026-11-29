import { useState } from 'react';
import Field from './Field';

export default function MultipleInputsDemo() {
  const [form, setForm] = useState({ name: '', email: '', studentId: '' });

  // One handler for every input: e.target.name picks the state key
  const handleChange = (e) => {
    const { name, value } = e.target; // name attribute of the input
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="panel wizard" aria-labelledby="multi-heading">
      <h2 id="multi-heading">Multiple inputs, one handler</h2>
      <p className="note">
        The name attribute of each input matches a key in the state object.
      </p>

      <form noValidate onSubmit={(e) => e.preventDefault()}>
        <Field id="mi-name" name="name" label="Name" value={form.name} onChange={handleChange} />
        <Field id="mi-email" name="email" label="Email" type="email" value={form.email} onChange={handleChange} />
        <Field id="mi-studentId" name="studentId" label="Student ID" value={form.studentId} onChange={handleChange} />
      </form>

      <section className="summary" aria-label="Current state">
        <h3>Current state</h3>
        <pre>{JSON.stringify(form, null, 2)}</pre>
      </section>
    </section>
  );
}
