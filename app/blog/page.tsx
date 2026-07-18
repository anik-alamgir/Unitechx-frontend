"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/constants/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Stagger";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BlogPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const featured = BLOG_POSTS[0];

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((p) => {
      const matchCategory = category === "All" || p.category === category;
      const matchQuery = p.title.toLowerCase().includes(query.toLowerCase());
      return matchCategory && matchQuery;
    });
  }, [category, query]);

  return (
    <>
      <section className="pt-40 pb-16 mesh-bg text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold uppercase">Blog</span>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Insights from the <span className="gradient-text">UNITECH team</span>
          </h1>
        </div>
      </section>

      <section className="pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn>
            <a href={`/blog/${featured.slug}`} className="group block rounded-xl4 overflow-hidden border border-border bg-white shadow-soft hover:shadow-soft-lg transition-all duration-300 md:grid md:grid-cols-2">
              <div className="relative aspect-video md:aspect-auto">
                <Image src={featured.image} alt={featured.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span className="text-xs font-semibold text-primary uppercase tracking-wide">Featured · {featured.category}</span>
                <h2 className="mt-3 text-2xl font-semibold leading-tight">{featured.title}</h2>
                <p className="mt-3 text-sm text-text-secondary">{featured.excerpt}</p>
                <p className="mt-4 text-xs text-text-secondary">{featured.date} · {featured.readTime} read</p>
              </div>
            </a>
          </FadeIn>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-12">
            <div className="flex flex-wrap gap-3">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium border transition-colors",
                    category === cat ? "bg-primary text-white border-primary" : "bg-white border-border text-text-secondary hover:border-primary"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-9 pr-4 py-2.5 rounded-full border border-border text-sm focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <StaggerItem key={post.slug}>
                <a href={`/blog/${post.slug}`} className="group block rounded-xl3 overflow-hidden border border-border bg-white shadow-soft hover:shadow-soft-lg transition-all duration-300">
                  <div className="relative aspect-video overflow-hidden">
                    <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wide">{post.category}</span>
                    <h3 className="mt-2 font-semibold leading-snug">{post.title}</h3>
                    <p className="mt-2 text-sm text-text-secondary">{post.excerpt}</p>
                    <p className="mt-4 text-xs text-text-secondary">{post.date} · {post.readTime} read</p>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="py-20 bg-bg-secondary">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-semibold">Get insights straight to your inbox</h2>
            <p className="mt-3 text-text-secondary text-sm">No spam — just thoughtful engineering and design content, monthly.</p>
            <form className="mt-6 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input type="email" required placeholder="you@company.com" className="flex-1 px-4 py-3 rounded-full border border-border text-sm focus:outline-none focus:border-primary" />
              <Button type="submit">Subscribe</Button>
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
