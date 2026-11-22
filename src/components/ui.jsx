// Every section starts on column 1, the same left edge as the hero. Heading and its short
// intro share a line on desktop and stack on phones
export function SectionHeading({ id, title, intro, className = '' }) {
  return (
    <header className={`col-span-full flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4 ${className}`}>
      <h2 id={id} className="display m-0 text-[1.375rem] text-text">
        {title}
      </h2>
      {intro && <p className="m-0 max-w-[56ch] text-text-2">{intro}</p>}
    </header>
  );
}
