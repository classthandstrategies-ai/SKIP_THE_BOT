export default function Header() {
  return (
    <header className="text-center py-12 px-4 bg-[--color-blush-paper]">
      <h1
        className="text-[--text-display] leading-[--leading-display] tracking-[--tracking-display] font-normal"
        style={{
          fontFamily: 'Copernicus, ui-serif, serif',
        }}
      >
        Skip the robot.
      </h1>
      <p
        className="text-[--text-body-lg] leading-[--leading-body-lg] text-[--color-fossil-gray] mt-4"
        style={{
          fontFamily: 'var(--font-copernicus)',
        }}
      >
        Reach a human on customer-service phone lines.
      </p>
    </header>
  );
}
