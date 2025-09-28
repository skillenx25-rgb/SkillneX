import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useEarlyAccess } from "@/hooks/useFirestore";
import FormModal from "./FormModal";

const EarlyAccessSection = () => {
  const [isBookingFormOpen, setIsBookingFormOpen] = useState(false);
  const [isResumeFormOpen, setIsResumeFormOpen] = useState(false);
  const { loading } = useEarlyAccess();

  return (
    <section id="early-access" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-card rounded-2xl p-8 sm:p-12 shadow-hero border border-border">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-accent/10 text-accent border border-accent/20 mb-6">
              🚀 Limited Early Access
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Be the first to experience SkillenX
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our exclusive early access program and get priority access to all features, 
              plus special launch pricing and personalized career guidance.
            </p>
            <div className="space-y-2 mb-8">
              <p className="text-lg font-semibold text-foreground">GET YOUR RESUMES TAILORED FOR FREE</p>
              <p className="text-lg font-semibold text-foreground">MOCK INTERVIEWS AT 99 RUPEES</p>
            </div>
            
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Button 
                variant="outline"
                size="lg"
                className="text-lg px-8 py-4"
                onClick={() => setIsResumeFormOpen(true)}
                disabled={loading}
              >
                Upload Resume
              </Button>
              <Button 
                variant="hero"
                size="lg"
                className="text-lg px-8 py-4"
                onClick={() => setIsBookingFormOpen(true)}
                disabled={loading}
              >
                Book a Mock Interview
              </Button>
            </div>
            
            <div className="mt-8 flex items-center justify-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-success rounded-full mr-2"></div>
                No commitment
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-success rounded-full mr-2"></div>
                Priority support
              </div>
            </div>
          </div>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {/* <div>
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Students helped</div>
            </div> *
            <div>
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Success rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Partner companies</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Support available</div>
            </div>*/}
          </div>
        </div>
        <FormModal 
          isOpen={isResumeFormOpen} 
          onClose={() => setIsResumeFormOpen(false)}
          type="resume"
        />
        <FormModal 
          isOpen={isBookingFormOpen} 
          onClose={() => setIsBookingFormOpen(false)}
          type="booking"
        />
      </div>
    </section>
  );
};

export default EarlyAccessSection;