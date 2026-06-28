export default function SearchBar({ value, onChange }) {
  return (
    <div className="px-4 py-8 bg-[--color-blush-paper]">
      <input
        type="text"
        placeholder="Search companies..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-[--text-body] leading-[--leading-body] text-[--color-carbon-ink] placeholder-[--color-fossil-gray] bg-transparent border-b border-[--color-carbon-ink] border-t-0 border-l-0 border-r-0 pb-2 outline-none focus:outline-none"
        style={{
          fontFamily: 'var(--font-copernicus)',
        }}
      />
    </div>
  );
}
