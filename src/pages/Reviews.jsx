import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ExternalLink } from 'lucide-react';
import { Button } from "@/components/ui/button";
import ReviewCard from '../components/shared/ReviewCard';
import CTASection from '../components/shared/CTASection';
import SEO from '../components/shared/SEO';
import { GOOGLE_BUSINESS } from '@/data/business';

// Word-for-word reviews from the Google listing. Never paraphrase or invent one.
const ALL_REVIEWS = [
  { name: "Terry Jarocki", date: 'Google Review', text: "Very professional, friendly, and thorough. I highly recommend this company. The team is hardworking and honest. My windows have never looked better!" },
  { name: "Denis Brooks", date: 'Google Review', text: "Best results of any outside window cleaning EVER and I have lived here 26 years. Professional, prompt and would never use another company……by the way my home is 3 stories." },
  { name: "Ted Skinner", date: 'Google Review', text: "These guys are a force of nature and took my home from the mildew to shine in a day. Very polite and did my neighbors house and driveway after getting jealous of mine." },
  { name: "Dorothy Mohamed", date: 'Google Review', text: "I want to give a big thank you to Soakd for doing such a wonderful job pressure washing my house! They were professional, friendly, and easy to work with from start to finish. My house looks great, and I couldn’t be happier with the results. I highly recommend Soakd to anyone looking for quality service!" },
  { name: "Mason Lukowski", date: 'Google Review', text: "Soaked did an incredible job on my home here in Mount Pleasant. Crew showed up on time and were I have to say very efficient! I shared them with my neighbors and would highly recommend them!" },
  { name: "Dennis Baker", date: 'Google Review', text: "Great work, power washed my driveway and walk path. On time and the job was exceptional. Very professional, they texted me to reassure me that they were on the way and followed up p after the job was done. I have already had neighbors ask how to contact them. Thank You" },
  { name: "kathleen heinrich", date: 'Google Review', text: "Todd did a great job power washing on my exterior siding and concrete driveway! Prettiest house on the block now!" },
  { name: "Lynn Fabrizio", date: 'Google Review', text: "Todd did an excellent job on our window washing, and House power washing. Could not recommend these guys more.. they are polite, on time,  and do a thorough job for a good price." },
  { name: "Wendy Dieterlen", date: 'Google Review', text: "Todd and Jack did a great job. 2 story elevated home soft wash + cleaned all is the windows inside and outside, and pressure washed the driveway and pool deck. Looks like brand new! Definitely recommend them!" },
  { name: "Spencer Wiles", date: 'Google Review', text: "Cody did a fantastic job on my house, windows and gutters. Would definitely recommend" },
  { name: "Alan Richey", date: 'Google Review', text: "Jack and Aj did a great job cleaning our exterior windows here in mount pleasant. I will definitely use them again, our windows have never looked better!" },
  { name: "Searra Sawka", date: 'Google Review', text: "Quick and thorough work! Our patio looks brand new! Will definitely be using their services again in the future :)" },
];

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