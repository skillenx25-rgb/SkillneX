const ProblemSection = () => {
  const problems = [
    {
      icon: "❌",
      text: "No industry exposure",
      description: "Students lack real-world industry insights and networking opportunities"
    },
    {
      icon: "❌", 
      text: "Resume rejection due to ATS",
      description: "Most resumes get filtered out by Applicant Tracking Systems"
    },
    {
      icon: "❌",
      text: "No real interview practice", 
      description: "Limited access to mock interviews with industry professionals"
    }
  ];

  return (
    <section className="py-24 bg-background-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why students struggle today?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The modern job market presents unique challenges that traditional education doesn't address
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-8 text-center shadow-md hover:shadow-lg transition-smooth border border-border hover:border-destructive/20"
            >
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {problem.text}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-destructive/10 rounded-full mb-4">
            <span className="text-2xl">😓</span>
          </div>
          <p className="text-lg text-muted-foreground font-medium">
            These challenges leave talented students struggling to break into their dream careers
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;