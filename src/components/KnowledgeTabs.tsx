import Link from 'next/link';
import OutlineIcon from './OutlineIcon';

// Switch between the two halves of «المعرفة»: the written library and the videos.

const tabs = [
  { key: 'articles', label: 'أدلة ومقالات', href: '/knowledge/articles', icon: 'book' as const },
  { key: 'videos', label: 'فيديوهات', href: '/knowledge/videos', icon: 'spark' as const },
];

export default function KnowledgeTabs({ current }: { current: 'articles' | 'videos' }) {
  return (
    <nav aria-label="أقسام المعرفة" className="mb-10 flex justify-center">
      <ul className="inline-flex gap-1 p-1.5 bg-cream border border-line-soft rounded-full">
        {tabs.map((t) => {
          const active = t.key === current;
          return (
            <li key={t.key}>
              <Link
                href={t.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/30 ${active ? 'bg-purple-500 text-white shadow-md shadow-purple-200' : 'text-mid hover:text-purple-600'}`}
              >
                <OutlineIcon name={t.icon} className="w-4 h-4" />
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
