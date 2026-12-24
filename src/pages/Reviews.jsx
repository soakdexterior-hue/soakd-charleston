import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ExternalLink } from 'lucide-react';
import { Button } from "@/components/ui/button";
import ReviewCard from '../components/shared/ReviewCard';
import CTASection from '../components/shared/CTASection';
import SEO from '../components/shared/SEO';
import { GOOGLE_BUSINESS } from '@/data/business';
import { ALL_REVIEWS } from '@/data/reviews';

export default function Reviews() {
  return (
    <>
      <SEO
        title="Customer Reviews | Soakd Pressure Washing"
        description="Read 200+ five-star reviews from homeowners across Charleston, Summerville, Mount Pleasant and the Lowcountry. See why Soakd is the most trusted exterior cleaning company in Charleston SC."
        canonical="/reviews"
      />
      {/* Hero */}
      <section className="bg-primary py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-secondary font-semibold text-sm tracking-widest uppercase">Testimonials</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            200+ Five-Star Reviews
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Don't just take our word for it. See what homeowners across Charleston, Summerville, Mount Pleasant, and the entire Lowcountry have to say about Soakd Pressure Washing.
          </p>
          {/* Google Review badge */}
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-white font-semibold">5.0 on Google</span>
            <a href={GOOGLE_BUSINESS.reviewUrl} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-secondary/80">
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_REVIEWS.map((r) => (
              <ReviewCard key={r.name} {...r} />
            ))}
          </div>

          {/* Leave a review */}
          <div className="mt-16 text-center">
            <div className="bg-white rounded-2xl p-8 border shadow-sm max-w-lg mx-auto">
              <h3 className="text-xl font-bold text-foreground mb-2">Love Our Work?</h3>
              <p className="text-muted-foreground text-sm mb-6">
                We'd love to hear from you! Leave us a review on Google and help other Charleston homeowners find trusted cleaning services.
              </p>
              <a href={GOOGLE_BUSINESS.reviewUrl} target="_blank" rel="noopener noreferrer">
                <Button className="bg-secondary hover:bg-secondary/90 text-white font-semibold px-8">
                  Leave a Google Review
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-6">Learn More</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/about" className="text-secondary hover:underline font-medium text-sm">About Us</Link>
            <span className="text-border">•</span>
            <Link to="/window-cleaning" className="text-secondary hover:underline font-medium text-sm">Window Cleaning</Link>
            <span className="text-border">•</span>
            <Link to="/pressure-washing" className="text-secondary hover:underline font-medium text-sm">Pressure Washing</Link>
            <span className="text-border">•</span>
            <Link to="/contact" className="text-secondary hover:underline font-medium text-sm">Get a Quote</Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}