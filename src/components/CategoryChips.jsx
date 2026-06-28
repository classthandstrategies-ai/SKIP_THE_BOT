const CATEGORIES = [
  'Telecom',
  'Airlines',
  'Banks',
  'Insurance',
  'Delivery/Shipping',
  'Retail/Tech',
  'Utilities',
  'Travel',
  'Healthcare',
  'Government',
];

export default function CategoryChips({ activeCategory, onCategoryChange }) {
  return (
    <div className="px-4 py-6 bg-[--color-blush-paper] flex flex-wrap gap-3">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(activeCategory === category ? null : category)}
          className={`px-4 py-2 text-[--text-caption] leading-[--leading-caption] font-normal transition-colors ${
            activeCategory === category
              ? 'bg-[--color-signal-blue] text-[--color-bone-white]'
              : 'bg-transparent text-[--color-carbon-ink] border border-[--color-carbon-ink]'
          }`}
          style={{
            fontFamily: 'var(--font-helvetica)',
            borderRadius: '0px',
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
