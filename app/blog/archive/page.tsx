import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts } from "../posts";
import ArchiveList from "./ArchiveList";

export const metadata: Metadata = {
  title: "Blog Archive | All ZoikoTime Articles & Insights",
  description:
    "Browse every published ZoikoTime article on time tracking, workforce management, timesheets, attendance, governance and product offers.",
  alternates: { canonical: "https://zoikotime.com/blog/archive/" },
};

export default function BlogArchivePage() {
  const posts = getPublishedPosts();

  return (
    <div className="bg-white text-slate-700 dark:bg-slate-950 dark:text-slate-300">
      <header className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white px-4 pb-12 pt-14 sm:px-6 sm:pt-20 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500 dark:text-slate-400">
            <Link href="/blog/" className="hover:text-teal-600">Blog</Link>
            <span className="mx-2">/</span>
            <span>Archive</span>
          </nav>
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px w-5 bg-teal-600" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-600 sm:text-xs">
              Blog Archive
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl dark:text-white">
            All Articles
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-500 dark:text-slate-400">
            Every published ZoikoTime article in one place, newest first. Search or filter by
            topic to find what you need.
          </p>
        </div>
      </header>

      <ArchiveList posts={posts} />
    </div>
  );
}
