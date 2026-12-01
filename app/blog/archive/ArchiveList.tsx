"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { type BlogPost, formatPostDate, postHref } from "../posts";

export default function ArchiveList({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts],
  );

  const q = query.trim().toLowerCase();
  const visible = posts.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)),
  );

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Controls */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-teal-600 bg-teal-600 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-teal-600 hover:text-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles…"
          aria-label="Search articles"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-teal-600 md:w-72 dark:border-slate-700 dark:bg-slate-900"
        />
      </div>

      <p className="mt-6 border-b border-slate-200 pb-3 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
        {visible.length} {visible.length === 1 ? "article" : "articles"}
      </p>

      {/* Grid */}
      {visible.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visible.map((post) => (
            <article
              key={post.slug}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500/40"
            >
              <div className="relative h-52 w-full overflow-hidden sm:h-56">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-wider text-teal-600 sm:text-xs">
                  {post.category}
                </p>
                <h2 className="mt-3 text-base font-semibold leading-6 text-slate-900 sm:text-lg dark:text-white">
                  <Link
                    href={postHref(post.slug)}
                    className="after:absolute after:inset-0 group-hover:text-teal-600"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">{post.excerpt}</p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5 text-[11px] text-slate-400 sm:text-xs dark:text-slate-500">
                  {post.publishedAt && (
                    <>
                      <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                      <span>•</span>
                    </>
                  )}
                  <span>{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-slate-200 py-14 text-center dark:border-slate-800">
          <p className="font-semibold text-slate-700 dark:text-slate-300">No articles found</p>
          <p className="mt-1 text-sm text-slate-500">Try a different search or topic.</p>
        </div>
      )}
    </section>
  );
}
