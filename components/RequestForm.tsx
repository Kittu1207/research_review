'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { CATEGORY_OPTIONS } from '@/data/mockData';
import { Category, RequestFormData } from '@/types';

type Errors = Partial<Record<keyof RequestFormData, string>>;

export default function RequestForm() {
  const { state, dispatch } = useApp();
  const [form, setForm] = useState<RequestFormData>(state.formData);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof RequestFormData, boolean>>>({});

  function validate(values: RequestFormData): Errors {
    const next: Errors = {};
    if (!values.name.trim()) next.name = 'Name is required.';
    if (!values.company.trim()) next.company = 'Company is required.';
    if (!values.country.trim()) next.country = 'Country is required.';
    if (!values.category) next.category = 'Select a category.';
    return next;
  }

  function handleChange<K extends keyof RequestFormData>(key: K, value: RequestFormData[K]) {
    const next = { ...form, [key]: value };
    setForm(next);
    if (touched[key]) {
      setErrors(validate(next));
    }
  }

  function handleBlur(key: keyof RequestFormData) {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(form));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ name: true, company: true, country: true, category: true });
    if (Object.keys(validationErrors).length > 0) return;
    dispatch({ type: 'SUBMIT_REQUEST', payload: form });
  }

  const fieldClass = (hasError: boolean) =>
    `w-full border-0 border-b bg-transparent px-0.5 py-2.5 font-body text-cream outline-none transition placeholder:text-muted/50 ${
      hasError ? 'border-red-400' : 'border-white/15 focus:border-brass'
    }`;

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16 sm:px-12">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
          New Request
        </p>
        <h1 className="mt-3 font-display text-3xl font-medium text-cream sm:text-4xl">
          Who are we researching?
        </h1>
        <p className="mt-3 text-sm text-muted">
          Enter the subject&apos;s details below. We&apos;ll generate a draft dossier for review.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-7">
        <div>
          <label htmlFor="name" className="mb-1 block font-mono text-xs uppercase tracking-widest text-muted">
            Subject name
          </label>
          <input
            id="name"
            type="text"
            placeholder="e.g. Amara Okafor"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            className={fieldClass(!!errors.name)}
          />
          {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="company" className="mb-1 block font-mono text-xs uppercase tracking-widest text-muted">
            Company / Organization
          </label>
          <input
            id="company"
            type="text"
            placeholder="e.g. Northbridge Group"
            value={form.company}
            onChange={(e) => handleChange('company', e.target.value)}
            onBlur={() => handleBlur('company')}
            className={fieldClass(!!errors.company)}
          />
          {errors.company && <p className="mt-1 text-sm text-red-400">{errors.company}</p>}
        </div>

        <div>
          <label htmlFor="country" className="mb-1 block font-mono text-xs uppercase tracking-widest text-muted">
            Country
          </label>
          <input
            id="country"
            type="text"
            placeholder="e.g. Kenya"
            value={form.country}
            onChange={(e) => handleChange('country', e.target.value)}
            onBlur={() => handleBlur('country')}
            className={fieldClass(!!errors.country)}
          />
          {errors.country && <p className="mt-1 text-sm text-red-400">{errors.country}</p>}
        </div>

        <div>
          <label htmlFor="category" className="mb-1 block font-mono text-xs uppercase tracking-widest text-muted">
            Category
          </label>
          <select
            id="category"
            value={form.category}
            onChange={(e) => handleChange('category', e.target.value as Category)}
            onBlur={() => handleBlur('category')}
            className={`${fieldClass(!!errors.category)} appearance-none`}
          >
            <option value="" disabled className="bg-panel">
              Select a category
            </option>
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c} value={c} className="bg-panel">
                {c}
              </option>
            ))}
          </select>
          {errors.category && <p className="mt-1 text-sm text-red-400">{errors.category}</p>}
        </div>

        <button
          type="submit"
          className="mt-4 w-full rounded-sm bg-brass px-4 py-3 font-mono text-sm uppercase tracking-widest text-paperInk transition hover:bg-brass/90"
        >
          Open case
        </button>
      </form>

      {state.savedReports.length > 0 && (
        <button
          onClick={() => dispatch({ type: 'OPEN_HISTORY' })}
          className="mt-6 text-left font-mono text-xs uppercase tracking-widest text-muted hover:text-cream"
        >
          View {state.savedReports.length} saved report
          {state.savedReports.length === 1 ? '' : 's'} →
        </button>
      )}
    </div>
  );
}
