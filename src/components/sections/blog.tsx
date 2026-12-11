'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import BlogCard from '@/components/blog-card';
import SectionHeading from '@/components/sections/section-heading';
import { StaggerContainer, StaggerItem } from '@/components/ui/motion';
import { blogSummaries } from '@/lib/blog-summaries';

const BlogSection = () => {
  const latestPosts = blogSummaries.slice(0, 3);

  return (
    <section id="blog" className="section-pad bg-white">
      <div className="page-shell">
        <SectionHeading
          eyebrow="07 — Journal"
          title={
            <>
              Notes from <span className="text-primary-ink">the work.</span>
            </>
          }
          description="What we are learning about software, AI and running a technology business — written by the people doing the work."
        />

        <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {latestPosts.map((post) => (
            <StaggerItem key={post.slug} className="h-full">
              <BlogCard post={post} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">Three latest articles from the journal.</p>
          <Link
            href="/blogs"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border px-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-primary-ink hover:bg-primary-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:ring-offset-2"
          >
            View all articles
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
