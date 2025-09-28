const Footer = () => {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src="/images/logo.png" 
                alt="SkillenX Logo" 
                className="h-8 w-auto mr-3"
              />
              <h3 className="text-2xl font-bold">SkillenX</h3>
            </div>
            <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-md">
              From Skills to Success. Empowering the next generation with AI-powered tools, 
              real industry connections, and meaningful opportunities.
            </p>
            <div className="mt-6">
              <p className="text-primary-foreground/60 text-sm italic">
                "SkillenX — From Skills to Success."
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#features" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#booking" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Book Slot
                </a>
              </li>
              <li>
                <a href="#contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="space-y-4">
              <a 
                href="https://linkedin.com/company/skillenx" 
                className="flex items-center text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn  
              </a>
              
              <a 
                href="https://www.instagram.com/skillenx.in?igsh=aTc2YzdheDVteHZn&utm_source=qr" 
                className="flex items-center text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C3.85 14.81 3.338 13.617 3.338 12.32c0-1.297.512-2.49 1.375-3.366.875-.875 2.026-1.362 3.323-1.362s2.448.487 3.323 1.362c.875.875 1.375 2.069 1.375 3.366 0 1.297-.5 2.49-1.375 3.366-.875.875-2.026 1.362-3.323 1.362zm7.804-9.088c-.784 0-1.18-.633-1.18-1.297 0-.664.396-1.297 1.18-1.297.784 0 1.18.633 1.18 1.297 0 .664-.396 1.297-1.18 1.297z"/>
                </svg>
                Instagram
              </a>
              
              <div className="mt-4">
                <p className="text-sm text-primary-foreground/60 mb-1">Contact Email:</p>
                <a 
                  href="mailto:skillenx25@gmail.com" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  skillenx25@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-primary-foreground/60 text-sm mb-4 md:mb-0">
              © 2025 SkillenX. All rights reserved.
            </p>
            
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;