import { PropsWithChildren, WheelEvent, useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { DoodleLayer } from './DoodleLayer';
import { SectionNav } from './SectionNav';
import { JUMP_NAV_MAP, SECTION_MAP, SectionId } from '../data/sections';

const MOBILE_BREAKPOINT = 900;

export function Layout({ children }: PropsWithChildren) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const reduceMotion = useReducedMotion();

  const active = SECTION_MAP[activeIndex];

  useEffect(() => {
    const setBreakpoint = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    setBreakpoint();
    window.addEventListener('resize', setBreakpoint);
    return () => window.removeEventListener('resize', setBreakpoint);
  }, []);

  useEffect(() => {
    const hash = window.location.hash as `#${SectionId}`;
    const hashIndex = SECTION_MAP.findIndex((s) => s.hash === hash);
    if (hashIndex >= 0) setActiveIndex(hashIndex);
  }, []);

  useEffect(() => {
    window.history.replaceState(null, '', active.hash);
  }, [active.hash]);

  const onJump = (index: number) => {
    const bounded = Math.max(0, Math.min(index, SECTION_MAP.length - 1));
    setActiveIndex(bounded);
  };

  const onNext = () => onJump(activeIndex + 1);
  const onPrev = () => onJump(activeIndex - 1);

  const wheelHandler = (event: WheelEvent<HTMLElement>) => {
    if (isMobile) return;
    if (Math.abs(event.deltaY) < 16) return;
    event.preventDefault();
    if (event.deltaY > 0) onNext();
    else onPrev();
  };

  const variants = useMemo(
    () => ({
      enter: { opacity: 0, x: reduceMotion ? 0 : 24 },
      center: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: reduceMotion ? 0 : -24 },
    }),
    [reduceMotion],
  );

  return (
    <main className={isMobile ? 'layout-mobile' : 'layout-desktop'} onWheel={wheelHandler}>
      {!isMobile && (
        <SectionNav
          sections={SECTION_MAP}
          activeIndex={activeIndex}
          onNext={onNext}
          onPrev={onPrev}
          onJump={onJump}
        />
      )}

      <DoodleLayer activeSection={active.id} />

      <motion.section
        id={active.id}
        key={active.id}
        initial="enter"
        animate="center"
        exit="exit"
        variants={variants}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.35, ease: 'easeOut' }}
        aria-label={active.title}
      >
        {children}
        <ul aria-label="Timeline highlights">
          {SECTION_MAP.filter((section) => section.timelineDate).map((section) => (
            <li key={section.id}>
              <a href={section.href} target="_blank" rel="noreferrer">
                {section.title}
              </a>{' '}
              <strong>{section.timelineDate}</strong>
            </li>
          ))}
        </ul>
      </motion.section>

      {isMobile && (
        <section className="mobile-chapters" aria-label="Mobile chapters">
          {SECTION_MAP.map((section) => (
            <article id={section.id} key={section.id}>
              <a href={JUMP_NAV_MAP[section.id]}>{section.title}</a>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
