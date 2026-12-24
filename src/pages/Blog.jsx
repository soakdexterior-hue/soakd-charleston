import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import SEO from '../components/shared/SEO';
import { BLOG_POSTS, blogPostPath } from '@/data/blog-posts';

function BlogCard({ post }) {
  return (
    <div className="bg-white rounded-2xl border shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      {post.image && (
        <img src={post.image} alt={post.title} className="w-full h-48 object-cover bg-muted" />
      )}
      <div className="border-t-4 border-secondary" />
      <div className="p-6 md:p-8">
        <span className="inline-block bg-secondary/10 text-primary text-xs font-bold px-3 py-1 rounded-full border border-secondary/30 mb-4">
          {post.category}
        </span>
        <h2 className="text-xl font-bold text-primary mb-3 leading-snug">
          <Link to={blogPostPath(post)} className="hover:text-secondary transition-colors">{post.title}</Link>
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3">{post.intro}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{post.date} · Soakd Pressure Washing</span>
          <Button asChild className="bg-primary hover:bg-secondary text-white font-semibold text-sm">
            <Link to={blogPostPath(post)} aria-label={`Read more: ${post.title}`}>
              Read More <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Blog() {
  return (
    <>
      <SEO
        title="Blog | Window Cleaning Tips for Charleston SC Homeowners | Soakd Pressure Washing"
        description="Expert tips, guides and advice for Lowcountry homeowners from Soakd Pressure Washing. Learn when to clean windows, soft vs pressure washing, and more."
        canonical="/blog"
      />

      {/* Hero */}
      <section className="bg-primary py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-secondary font-semibold text-sm tracking-widest uppercase">Expert Advice</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4">The Soakd Blog</h1>
          <p className="text-white/75 max-w-xl mx-auto">
            Tips, guides, and expert advice for Lowcountry homeowners from the team at Soakd Pressure Washing.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="space-y-6">
            {BLOG_POSTS.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}