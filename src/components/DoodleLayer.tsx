import { memo } from 'react';
import { SectionId } from '../data/sections';

interface DoodleLayerProps {
  activeSection: SectionId;
}

const doodles: Record<SectionId, JSX.Element> = {
  entry: <path d="M10 50 Q 80 10, 150 50 T 290 50" />,
  index: <path d="M20 20 L280 20 L280 80 L20 80 Z M40 40 L120 60 L40 70 Z" />,
  katbotz: <path d="M40 80 C80 20, 220 20, 260 80 M70 60 L100 40 M230 60 L200 40" />,
  'commuter-energies': <path d="M20 75 L120 30 L160 70 L280 25" />,
  gopenai: <path d="M150 10 L190 35 L190 85 L150 110 L110 85 L110 35 Z" />,
  education: <path d="M20 90 L80 30 L150 95 L220 35 L280 90" />,
};

export const DoodleLayer = memo(function DoodleLayer({ activeSection }: DoodleLayerProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 120"
      className="doodle-layer"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {doodles[activeSection]}
    </svg>
  );
});
