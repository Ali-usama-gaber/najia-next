'use client';

import { useEffect, useRef, useState } from 'react';
import type { CornerVideo } from '../data/events';
import { asset } from '../lib/asset';

// ركن «عشر سنوات ناجية»: one card per video, each with its own player that
// opens in place. Starting one video pauses any other. Order: products,
// doctors, then the attendees' voices. #corner-<slug> opens a video directly.

const groups: { key: CornerVideo['group']; title: string; note: string }[] = [
  { key: 'products', title: 'ناجية مبدعة · ناجية منتجة', note: 'عرض المنتجات' },
  { key: 'doctors', title: 'لقاءات الأطباء', note: 'كلمة كل ضيف في فيديو مستقل' },
  { key: 'voices', title: 'آراء وانطباعات الحضور', note: 'أصوات الناجيات في الركن' },
];

function Card({ video, wide, open, onOpen }: { video: CornerVideo; wide?: boolean; open: boolean; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (open) ref.current?.play().catch(() => {});
    else ref.current?.pause();
  }, [open]);

  return (
    <article
      id={`corner-${video.slug}`}
      className={`scroll-mt-28 h-full bg-cream border border-line-soft rounded-[1.5rem] overflow-hidden flex flex-col ${wide ? 'lg:grid lg:grid-cols-[1.35fr_1fr]' : ''}`}
    >
      <div className="relative aspect-video bg-dark">
        {open ? (
          <video
            ref={ref}
            src={asset(video.src)}
            poster={asset(video.poster)}
            controls
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full bg-black"
          />
        ) : (
          <button
            type="button"
            onClick={onOpen}
            aria-label={`تشغيل: ${video.title}`}
            className="group absolute inset-0 w-full h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-purple-500/40"
          >
            <img src={asset(video.poster)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
            <span className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-14 h-14 rounded-full bg-white/95 text-purple-600 flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                <svg className="w-6 h-6 translate-x-[2px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
              </span>
            </span>
            <span className="absolute bottom-3 left-4 text-white text-xs font-bold">{video.duration}</span>
          </button>
        )}
      </div>
      <div className={`p-6 flex-1 flex flex-col ${wide ? 'lg:p-8 lg:justify-center' : ''}`}>
        {video.speaker && (
          <p className="text-xs font-bold text-purple-500 mb-1.5">
            {video.speaker}
            {video.role && <span className="font-semibold text-mid"> · {video.role}</span>}
          </p>
        )}
        <h4 className={`font-extrabold text-dark leading-snug mb-2 ${wide ? 'text-xl lg:text-2xl' : 'text-lg'}`}>{video.title}</h4>
        <p className="text-mid text-sm leading-relaxed">{video.desc}</p>
        {wide && <p className="text-xs font-bold text-purple-500 mt-4">{video.duration} دقيقة</p>}
      </div>
    </article>
  );
}

export default function CornerGallery({ videos }: { videos: CornerVideo[] }) {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const fromHash = () => {
      const slug = window.location.hash.replace('#corner-', '');
      if (videos.some((v) => v.slug === slug)) setOpen(slug);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [videos]);

  return (
    <div className="space-y-14">
      {groups.map((g, gi) => {
        const items = videos.filter((v) => v.group === g.key);
        if (!items.length) return null;
        const wide = g.key !== 'doctors';
        return (
          <div key={g.key}>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 text-sm font-bold flex items-center justify-center flex-shrink-0">{(gi + 1).toLocaleString('ar-SA')}</span>
              <h3 className="text-xl lg:text-2xl font-extrabold text-dark">{g.title}</h3>
              <span className="text-sm text-mid">{g.note}</span>
            </div>
            <div className={wide ? '' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'}>
              {items.map((v) => (
                <Card key={v.slug} video={v} wide={wide} open={open === v.slug} onOpen={() => setOpen(v.slug)} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
