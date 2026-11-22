import { useEffect, useState } from 'react';

const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

function Navigation({ onOpenCV }) {
  const [active, setActive] = useState('');

  // Highlight the section being read: the last one whose top has passed a line 30% down the
  // screen. Above Projects (the hero) nothing is highlighted; at the very bottom of the page
  // Contact is, since it is too short to reach the line on tall screens.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = '';
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (atBottom) current = sections[sections.length - 1].id;
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const linkClass = (id) =>
    `relative inline-flex items-center min-h-11 px-3 text-note font-medium no-underline transition-colors duration-150 ${
      active === id
        ? 'text-text after:absolute after:inset-x-3 after:bottom-2 after:h-px after:bg-text'
        : 'text-text-2 hover:text-text'
    }`;

  // Desktop: the sections sit beside View CV. Phones: they drop to a row of their own under
  // the name, always visible, so there is no menu to open
  const links = sections.map(({ id, label }) => (
    <li key={id}>
      <a href={`#${id}`} className={linkClass(id)} aria-current={active === id ? 'true' : undefined}>
        {label}
      </a>
    </li>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-rules bg-ground">
      <nav aria-label="Main" className="wrap">
        <div className="flex h-[var(--nav-h)] items-center gap-2">
          <a href="#top" className="display mr-auto inline-flex min-h-11 items-center text-[0.8125rem] text-text no-underline">
            Charlie De Buriatte
          </a>
          <ul className="m-0 hidden list-none items-center p-0 md:flex">{links}</ul>
          <button type="button" onClick={onOpenCV} className="btn-primary md:ml-3">
            View CV
          </button>
        </div>
        <ul className="-mx-3 my-0 flex list-none justify-between p-0 pb-1 md:hidden">{links}</ul>
      </nav>
    </header>
  );
}

export default Navigation;
