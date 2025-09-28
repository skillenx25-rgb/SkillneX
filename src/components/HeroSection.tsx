import { Button } from "@/components/ui/button";
import { useState } from "react";
import heroIllustration from "@/assets/hero-illustration.jpg";
import FormModal from "./FormModal";

const HeroSection = () => {
  const [isBookingFormOpen, setIsBookingFormOpen] = useState(false);
  const [isComprehensiveFormOpen, setIsComprehensiveFormOpen] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-hero py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-secondary/10 text-secondary border border-secondary/20 mb-6">
              👉 From Skills to Success
            </div>
            
            <h2 className="text-2xl font-semibold text-white/90 mb-4">
              Welcome to SkillenX
            </h2>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              From Skills to{" "}
              <span className="text-secondary">Success</span>
            </h1>
            
            <p className="text-xl text-white/80 mb-8 max-w-2xl">
              AI resumes, alumni mock interviews, and real internships — all in one place.
              Get the career edge you need to succeed.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                variant="hero" 
                size="lg" 
                className="text-lg px-8 py-4"
                onClick={() => setIsBookingFormOpen(true)}
              >
                Book a Mock Interview
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-4 bg-white/10 text-white border-white/20 hover:bg-white/20"
                onClick={() => setIsComprehensiveFormOpen(true)}
              >
                Get Started
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative z-10">
              <img 
                src={heroIllustration} 
                alt="Career growth and success illustration"
                className="w-full h-auto max-w-md mx-auto lg:max-w-full rounded-lg shadow-hero"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-secondary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
      <FormModal 
        isOpen={isComprehensiveFormOpen} 
        onClose={() => setIsComprehensiveFormOpen(false)}
        type="comprehensive"
      />
      <FormModal 
        isOpen={isBookingFormOpen} 
        onClose={() => setIsBookingFormOpen(false)}
        type="booking"
      />
    </section>
  );
};

export default HeroSection;