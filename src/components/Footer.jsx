export default function Footer() {
  return (
    <footer className="border-t border-[--color-carbon-ink] px-4 py-8 bg-[--color-blush-paper]">
      <div className="text-center">
        <p
          className="text-[--text-nano] leading-[--leading-nano] text-[--color-fossil-gray] mb-4"
          style={{ fontFamily: 'var(--font-helvetica)' }}
        >
          Tips are community-sourced and may be outdated — verify before relying on them.
        </p>
        <p
          className="text-[--text-nano] leading-[--leading-nano] text-[--color-fossil-gray]"
          style={{ fontFamily: 'var(--font-helvetica)' }}
        >
          Skip the Bot © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
