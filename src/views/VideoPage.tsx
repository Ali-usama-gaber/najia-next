'use client';

import Link from 'next/link';
import JoinSection from '../components/Join';
import { Disclaimer } from './KnowledgePage';
import { standaloneVideos, type LibraryVideo } from '../data/videos';
import { asset } from '../lib/asset';

// One standalone video: its own page, its own player. An initiative label
// (e.g. «سلسلة معًا التوعوية») is shown only as a tag, never as a playlist.

export function VideoCard({ video }: { video: LibraryVideo }) {
  return (
    <Link
      href={`/knowledge/videos/${video.slug}`}
      className="story-card group h-full flex flex-col bg-cream border border-line-soft rounded-[1.5rem] overflow-hidden hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/60 hover:-translate-y-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/30"
    >
      <span className="relative block aspect-video bg-dark overflow-hidden">
        <img src={asset(video.poster)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
        <span className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent" />
        {video.label && <span className="absolute top-4 right-4 bg-gold-400 text-dark text-xs font-bold px-3 py-1 rounded-full">{video.label}</span>}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-14 h-14 rounded-full bg-white/95 text-purple-600 flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
            <svg className="w-6 h-6 translate-x-[2px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
          </span>
        </span>
        <span className="absolute bottom-3 left-4 text-white text-xs font-bold">{video.duration}</span>
      </span>
      <span className="p-6 flex-1 flex flex-col">
        <span className="text-xs font-bold text-purple-500 mb-1.5">{[video.speaker, video.topic].filter(Boolean).join(' · ')}</span>
        <span className="block font-extrabold text-dark text-lg leading-snug mb-2 group-hover:text-purple-600 transition-colors">{video.title}</span>
        <span className="block text-mid text-sm leading-relaxed mb-4">{video.desc}</span>
        <span className="mt-auto inline-flex items-center gap-2 text-purple-500 text-sm font-bold group-hover:gap-3 transition-all">
          شاهدي الفيديو
          <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </span>
      </span>
    </Link>
  );
}

export default function VideoPage({ video }: { video: LibraryVideo }) {
  const rest = standaloneVideos.filter((v) => v.slug !== video.slug);
  const more = [...rest.filter((v) => v.label && v.label === video.label), ...rest.filter((v) => !v.label || v.label !== video.label)].slice(0, 3);
  return (
    <>
      <header className="relative bg-dark pt-32 lg:pt-36 pb-10 overflow-hidden">
        <img src={asset(video.poster)} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 to-dark" />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-12">
          <nav className="flex flex-wrap items-center gap-2 text-xs mb-6 text-white/70" aria-label="مسار التنقل">
            <Link href="/" className="py-1.5 hover:text-white">الرئيسية</Link><span aria-hidden="true">/</span>
            <Link href="/knowledge/videos" className="py-1.5 hover:text-white">فيديوهات</Link><span aria-hidden="true">/</span>
            <span className="text-gold-200">{video.title}</span>
          </nav>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {video.label && <span className="bg-gold-400 text-dark px-3.5 py-1 rounded-full text-sm font-bold">{video.label}</span>}
            <span className="bg-white/15 text-white px-3.5 py-1 rounded-full text-sm font-bold">{video.topic}</span>
            <span className="bg-white/15 text-white px-3.5 py-1 rounded-full text-sm font-bold">{video.duration}</span>
          </div>
          <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">{video.title}</h1>
        </div>
      </header>

      <section className="bg-dark pb-16 lg:pb-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <video
            key={video.slug}
            src={asset(video.src)}
            poster={asset(video.poster)}
            controls
            preload="metadata"
            playsInline
            className="w-full aspect-video rounded-2xl bg-black shadow-2xl"
          />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-start">
            <p className="text-purple-100 text-base lg:text-lg leading-loose max-w-3xl">{video.desc}</p>
            {video.speaker && (
              <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 min-w-56">
                <span className="block text-xs font-bold text-gold-200 mb-1">المتحدث</span>
                <span className="block text-white font-extrabold">{video.speaker}</span>
                {video.role && <span className="block text-purple-200 text-sm mt-0.5">{video.role}</span>}
              </div>
            )}
          </div>
          {video.tags && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="الوسوم">
              {video.tags.map((t) => <li key={t} className="bg-white/10 text-purple-100 text-xs font-bold px-3 py-1.5 rounded-full">{t}</li>)}
            </ul>
          )}
        </div>
      </section>

      {more.length > 0 && (
        <section className="py-16 lg:py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <h2 className="text-3xl lg:text-4xl font-extrabold text-dark">فيديوهات <span className="text-purple-500">أخرى</span></h2>
              <Link href="/knowledge/videos" className="inline-flex items-center gap-2 text-purple-500 font-bold text-sm hover:gap-3 transition-all">
                كل الفيديوهات
                <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {more.map((v) => <VideoCard key={v.slug} video={v} />)}
            </div>
            <Disclaimer />
          </div>
        </section>
      )}
      <JoinSection />
    </>
  );
}
