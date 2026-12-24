import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { Button } from "@/components/ui/button";
import SEO from '../components/shared/SEO';
import {
  localBusinessSchema,
  blogPostSchema,
  faqSchema,
  breadcrumbSchema,
} from '@/components/seo/SEOHead';
import { blogPostPath } from '@/data/blog-posts';

export default function BlogPost({ post }) {
  // Posts open mid-scroll otherwise: the router keeps the list's scroll position.
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [post.slug]);

  const schema = [
    localBusinessSchema,
    blogPostSchema(post),
    ...(post.faqs?.length ? [faqSchema(post.faqs)] : []),
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Blog', url: '/blog' },
      { name: post.title, url: blogPostPath(post) },
    ]),
  ];

  return (
    <>
      <SEO
        title={post.seoTitle}
        description={post.metaDescription}
        canonical={blogPostPath(post)}
        ogImage={post.image}
        schema={schema}
      />
      {post.image && (
        <div className="w-full h-96 overflow-hidden bg-muted flex items-center justify-center">
          <img src={post.image} alt={post.title} className="w-full h-full object-contain" />
        </div>
      )}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-primary border border-secondary/50 hover:bg-muted px-4 py-2 rounded-lg text-sm font-semibold mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        <span className="block w-fit bg-secondary/10 text-primary text-xs font-bold px-3 py-1 rounded-full border border-secondary/30 mb-4">
          {post.category}
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight mb-3">{post.title}</h1>
        <p className="text-muted-foreground text-sm mb-8">{post.date} · Soakd Pressure Washing</p>

        <p className="text-base leading-relaxed text-foreground mb-8">{post.intro}</p>

        <div className="space-y-8">
          {post.sections.map((sec, i) => (
            <div key={i}>
              <h2 className="text-xl font-bold text-primary mb-3">{sec.heading}</h2>
              {sec.body && <p className="text-foreground leading-relaxed">{sec.body}</p>}
              {sec.bullets && (
                <ul className="space-y-2 mt-2">
                  {sec.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-foreground text-sm">
                      <span className="text-secondary font-bold mt-1">•</span>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {post.faqs && post.faqs.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-primary mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {post.faqs.map((faq, i) => (
                <div key={i} className="border-l-4 border-secondary pl-5">
                  <h3 className="font-bold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-foreground text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Box */}
        <div className="bg-primary rounded-2xl p-8 text-center mt-12">
          <p className="text-white text-lg font-semibold mb-2">Ready for crystal-clear results?</p>
          <p className="text-white/70 text-sm mb-6">Get your free quote today — we respond within 1 hour!</p>
          <a href="tel:8438266708">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white font-bold px-8">
              <Phone className="w-5 h-5 mr-2" /> Call or Text 843-826-6708
            </Button>
          </a>
        </div>
      </div>
    </>
  );
}
