import { KeyboardEvent } from 'react';
import { SectionMeta } from '../data/sections';

interface SectionNavProps {
  sections: SectionMeta[];
  activeIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onJump: (index: number) => void;
}

export function SectionNav({ sections, activeIndex, onNext, onPrev, onJump }: SectionNavProps) {
  const current = sections[activeIndex];
  const progress = ((activeIndex + 1) / sections.length) * 100;

  const onKeyNavigate = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      onNext();
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onPrev();
    }
  };

  return (
    <nav
      aria-label="Section navigation"
      className="section-nav"
      onKeyDown={onKeyNavigate}
      tabIndex={0}
    >
      <p className="keyboard-hint" id="keyboard-hint">Keyboard: ←/→ to switch chapters</p>
      <div className="section-controls" role="group" aria-describedby="keyboard-hint">
        <button type="button" aria-label="Previous section" onClick={onPrev}>
          ArrowLeft
        </button>
        <div className="section-status" aria-live="polite">
          <span>{String(activeIndex + 1).padStart(2, '0')}</span>
          <span>{current.title}</span>
        </div>
        <button type="button" aria-label="Next section" onClick={onNext}>
          ArrowRight
        </button>
      </div>
      <ol className="section-dots" aria-label="Jump to section">
        {sections.map((section, index) => (
          <li key={section.id}>
            <button
              type="button"
              onClick={() => onJump(index)}
              aria-current={index === activeIndex ? 'true' : undefined}
              aria-label={`Go to ${section.title}`}
            >
              {String(index + 1).padStart(2, '0')}
            </button>
          </li>
        ))}
      </ol>
      <div className="progress" aria-label="Section progress">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>
    </nav>
  );
}
