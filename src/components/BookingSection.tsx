import { Button } from "@/components/ui/button";
import { useState } from "react";
import FormModal from "./FormModal";

const BookingSection = () => {
  const [isBookingFormOpen, setIsBookingFormOpen] = useState(false);
  const [isComprehensiveFormOpen, setIsComprehensiveFormOpen] = useState(false);
  
  const steps = [
    {
      number: "1",
      title: "Fill Booking Form",
      description: "Provide your details and select interview slots"
    },
    {
      number: "2", 
      title: "Make Payment",
      description: "Complete payment of ₹99 for your mock interview session"
    },
    {
      number: "3",
      title: "Get Confirmed",
      description: "Receive confirmation email with meeting details within 48 hours"
    }
  ];

  return (
    <section id="booking" className="py-24 bg-background-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How Slot Booking Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Simple 3-step process to book your mock interview with industry professionals
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-card rounded-xl p-8 text-center shadow-md hover:shadow-lg transition-smooth border border-border">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full text-primary-foreground font-bold text-xl mb-6">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-border"></div>
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1">
                    <div className="w-0 h-0 border-l-4 border-l-border border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="bg-gradient-primary rounded-2xl p-8 sm:p-12 text-center shadow-hero">
          <h3 className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-4">
            Ready to boost your career?
          </h3>
          <p className="text-primary-foreground/80 text-lg mb-6 max-w-2xl mx-auto">
            Join hundreds of students who have successfully landed their dream internships and jobs through Nexora
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="hero" 
              size="lg" 
              className="text-lg px-8 py-4"
              onClick={() => setIsBookingFormOpen(true)}
            >
              Book Your Mock Interview Now
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-4 bg-white/10 text-primary-foreground border-white/20 hover:bg-white/20"
              onClick={() => setIsComprehensiveFormOpen(true)}
            >
              Get Started
            </Button>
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

export default BookingSection;