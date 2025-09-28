import { Button } from "@/components/ui/button";
import solutionIcons from "@/assets/solution-icons.jpg";

const SolutionSection = () => {
  const solutions = [
    {
      title: "AI Resume Builder",
      description: "Get ATS-friendly resumes instantly. Our AI analyzes job descriptions and optimizes your resume for maximum impact.",
      icon: "🤖",
      features: ["ATS-optimized formatting", "Industry-specific keywords", "Real-time suggestions"]
    },
    {
      title: "Mock Interviews", 
      description: "Book real interviews with alumni. Practice with industry professionals who know what employers want.",
      icon: "🎯",
      features: ["1-on-1 sessions with alumni", "Industry-specific scenarios", "Detailed feedback reports"]
    },
    {
      title: "Internships",
      description: "Access curated student-friendly opportunities. Get matched with internships that fit your skills and career goals.",
      icon: "💼", 
      features: ["Curated opportunities", "Skill-based matching", "Application tracking"]
    }
  ];

  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-success/10 text-success border border-success/20 mb-6">
            ✅ The SkillenX Solution
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How SkillenX helps you
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We've built the complete career platform that addresses every challenge students face
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {solutions.map((solution, index) => (
            <div 
              key={index}
              className="group relative bg-gradient-card rounded-xl p-8 shadow-md hover:shadow-hero transition-smooth border border-border hover:border-secondary/20 hover:-translate-y-1"
            >
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full mb-4 group-hover:bg-secondary/20 transition-smooth">
                  <span className="text-3xl">{solution.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {solution.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {solution.description}
                </p>
              </div>
              
              <ul className="space-y-2 mb-6">
                {solution.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              {/* Learn More button removed */}
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <img 
            src={solutionIcons} 
            alt="SkillenX solution features: AI resume builder, mock interviews, and internship opportunities"
            className="w-full max-w-2xl mx-auto mb-8 rounded-lg shadow-lg"
          />
          {/* Get Started Today CTA removed */}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;