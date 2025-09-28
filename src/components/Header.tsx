import { Button } from "@/components/ui/button";
import { useState } from "react";
import FormModal from "./FormModal";

const Header = () => {
  const [isBookingFormOpen, setIsBookingFormOpen] = useState(false);
  const [isComprehensiveFormOpen, setIsComprehensiveFormOpen] = useState(false);

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <img 
              src="/images/logo.png" 
              alt="SkillenX Logo" 
              className="h-8 w-auto mr-3"
            />
            <h1 className="text-2xl font-bold text-foreground">SkillenX</h1>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </a>
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#booking" className="text-muted-foreground hover:text-foreground transition-colors">
              Book Slot
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <a href="#early-access">
              <Button 
                variant="cta" 
                size="sm"
                className="bg-secondary text-secondary-foreground hover:bg-secondary-hover shadow-hero"
              >
                Early Access
              </Button>
            </a>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setIsComprehensiveFormOpen(true)}
            >
              Get Started
            </Button>
            <Button 
              variant="hero" 
              size="sm"
              onClick={() => setIsBookingFormOpen(true)}
            >
              Book a Mock Interview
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
    </header>
  );
};

export default Header;