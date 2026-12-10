import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SeriesPage from '@/views/SeriesPage';
import VideoPage from '@/views/VideoPage';
import { seriesBySlug, standaloneVideos, videoSeriesList } from '@/data/videos';

// /knowledge/videos/<slug> is either a recorded session cut into clips (a
// series with a playlist) or one standalone video with its own player.

export const dynamicParams = false;

const standaloneBySlug = (slug: string) => standaloneVideos.find((v) => v.slug === slug);

export function generateStaticParams() {
  return [...videoSeriesList.map((s) => ({ slug: s.slug })), ...standaloneVideos.map((v) => ({ slug: v.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const series = seriesBySlug(slug);
  if (series) return { title: series.title, description: series.summary, openGraph: { title: series.title, description: series.summary, images: [series.cover] } };
  const video = standaloneBySlug(slug);
  if (video) return { title: video.title, description: video.desc, openGraph: { title: video.title, description: video.desc, images: [video.poster] } };
  return {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const series = seriesBySlug(slug);
  if (series) return <SeriesPage series={series} />;
  const video = standaloneBySlug(slug);
  if (video) return <VideoPage video={video} />;
  notFound();
}
