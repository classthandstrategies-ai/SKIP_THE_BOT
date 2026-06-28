import { useState } from 'react';

export default function SuggestForm() {
  const [companyName, setCompanyName] = useState('');
  const [trick, setTrick] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate inputs
    if (!companyName.trim() || !trick.trim()) {
      console.warn('Form submission blocked: empty fields');
      setValidationError(true);
      setTimeout(() => setValidationError(false), 3000);
      return;
    }

    // Clear validation error on successful submission
    setValidationError(false);
    setCompanyName('');
    setTrick('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="px-4 py-8 bg-[--color-blush-paper]">
      <h2
        className="text-[--text-subheading] leading-[--leading-subheading] tracking-[--tracking-subheading] font-normal mb-6"
        style={{ fontFamily: 'Copernicus, ui-serif, serif' }}
      >
        Suggest a trick
      </h2>

      <div className="mb-6">
        <label
          className="block text-[--text-caption] font-normal italic mb-2"
          style={{ fontFamily: 'Copernicus, ui-serif, serif' }}
          htmlFor="company-name"
        >
          Company Name
        </label>
        <input
          id="company-name"
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder="e.g., Comcast"
          className="w-full text-[--text-body] leading-[--leading-body] text-[--color-carbon-ink] placeholder-[--color-fossil-gray] bg-transparent border-b border-[--color-carbon-ink] border-t-0 border-l-0 border-r-0 pb-2 outline-none focus:outline-none"
          style={{ fontFamily: 'var(--font-copernicus)' }}
        />
      </div>

      <div className="mb-6">
        <label
          className="block text-[--text-caption] font-normal italic mb-2"
          style={{ fontFamily: 'Copernicus, ui-serif, serif' }}
          htmlFor="trick"
        >
          Trick
        </label>
        <textarea
          id="trick"
          value={trick}
          onChange={(e) => setTrick(e.target.value)}
          placeholder="Describe the trick to reach a human..."
          className="w-full text-[--text-body] leading-[--leading-body] text-[--color-carbon-ink] placeholder-[--color-fossil-gray] bg-transparent border-b border-[--color-carbon-ink] border-t-0 border-l-0 border-r-0 pb-2 outline-none focus:outline-none resize-none"
          rows="4"
          style={{ fontFamily: 'var(--font-copernicus)' }}
        />
      </div>

      {validationError && (
        <div className="mb-6 p-3 bg-[#fff5f5] border border-red-400">
          <p
            className="text-[--text-caption] text-red-600"
            style={{ fontFamily: 'var(--font-helvetica)' }}
          >
            Please fill in all fields before submitting.
          </p>
        </div>
      )}

      {submitted && (
        <div className="mb-6 p-3 bg-[#fffaf8] border border-[--color-carbon-ink]">
          <p
            className="text-[--text-caption] text-[--color-carbon-ink]"
            style={{ fontFamily: 'var(--font-helvetica)' }}
          >
            Thanks! Suggestions aren't stored yet.
          </p>
        </div>
      )}

      <button
        type="submit"
        className="px-6 py-3 bg-[--color-carbon-ink] text-[--color-bone-white] font-normal italic text-[--text-caption]"
        style={{
          fontFamily: 'Copernicus, ui-serif, serif',
          borderRadius: '0px',
        }}
      >
        Submit
      </button>
    </form>
  );
}
