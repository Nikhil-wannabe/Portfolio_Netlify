export type SectionId = 'entry' | 'index' | 'katbotz' | 'commuter-energies' | 'gopenai' | 'education';

export interface SectionMeta {
  id: SectionId;
  title: string;
  hash: `#${SectionId}`;
  timelineDate?: string;
  href?: string;
}

export const SECTION_MAP: SectionMeta[] = [
  { id: 'entry', title: 'Entry', hash: '#entry' },
  { id: 'index', title: 'Index', hash: '#index' },
  {
    id: 'katbotz',
    title: 'KatBotz',
    hash: '#katbotz',
    timelineDate: '2025',
    href: 'https://katbotz.example.com',
  },
  {
    id: 'commuter-energies',
    title: 'Commuter Energies',
    hash: '#commuter-energies',
    timelineDate: '2024',
    href: 'https://commuter-energies.example.com',
  },
  {
    id: 'gopenai',
    title: 'GoPenAI',
    hash: '#gopenai',
    timelineDate: '2025',
    href: 'https://gopenai.example.com',
  },
  {
    id: 'education',
    title: 'Education',
    hash: '#education',
    timelineDate: 'Stevens 2024–2026 · SRM 2020–2024',
    href: 'https://www.stevens.edu/',
  },
];

export const JUMP_NAV_MAP = Object.fromEntries(
  SECTION_MAP.map((section) => [section.id, section.hash]),
) as Record<SectionId, `#${SectionId}`>;
