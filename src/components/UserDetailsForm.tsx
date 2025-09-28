import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useEarlyAccess } from "@/hooks/useFirestore";
import { X } from "lucide-react";

interface UserDetailsFormProps {
  onClose?: () => void;
  defaultEmail?: string;
  defaultName?: string;
}

const UserDetailsForm = ({ onClose, defaultEmail = "", defaultName = "" }: UserDetailsFormProps) => {
  const [formData, setFormData] = useState({
    name: defaultName,
    email: defaultEmail,
    phone: "",
    university: "",
    graduationYear: "",
    fieldOfStudy: "",
    experience: "beginner" as "beginner" | "intermediate" | "advanced",
    interests: [] as string[],
    goals: "",
    source: "website-landing-page",
  });
  
  const { toast } = useToast();
  const { addEarlyAccessUser, loading } = useEarlyAccess();

  const interestOptions = [
    "Resume Tailoring",
    "Mock Interviews", 
    "Career Guidance",
    "Job Search",
    "Internship Opportunities",
    "Networking",
    "Skill Development",
    "Industry Insights"
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email) {
      toast({
        title: "Error",
        description: "Please fill in your name and email",
        variant: "destructive",
      });
      return;
    }

    try {
      await addEarlyAccessUser({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        university: formData.university,
        graduationYear: formData.graduationYear ? parseInt(formData.graduationYear) : undefined,
        degreeAndBranch: formData.fieldOfStudy,
        interests: formData.interests,
        source: formData.source,
        consent: true,
      });
      
      toast({
        title: "Success!",
        description: "Your details have been submitted. We'll be in touch soon!",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        university: "",
        graduationYear: "",
        fieldOfStudy: "",
        experience: "beginner",
        interests: [],
        goals: "",
        source: "website-landing-page",
      });
      
      if (onClose) onClose();
    } catch (error) {
      toast({
        title: "Error",
        description: error?.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-background rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Tell Us About Yourself</h2>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      
      <p className="text-muted-foreground mb-6">
        Help us understand your background and career goals so we can provide the best support.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              placeholder="Full Name *"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              disabled={loading}
              required
            />
            <Input
              type="email"
              placeholder="Email Address *"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              disabled={loading}
              required
            />
            <Input
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              disabled={loading}
            />
            <Input
              placeholder="University/College"
              value={formData.university}
              onChange={(e) => handleInputChange('university', e.target.value)}
              disabled={loading}
            />
            <Input
              placeholder="Graduation Year"
              value={formData.graduationYear}
              onChange={(e) => handleInputChange('graduationYear', e.target.value)}
              disabled={loading}
            />
            <Input
              placeholder="Field of Study"
              value={formData.fieldOfStudy}
              onChange={(e) => handleInputChange('fieldOfStudy', e.target.value)}
              disabled={loading}
            />
          </div>
        </div>

        {/* Experience Level */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Experience Level</h3>
          <Select 
            value={formData.experience} 
            onValueChange={(value) => handleInputChange('experience', value)}
            disabled={loading}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select your experience level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">Beginner (0-2 years)</SelectItem>
              <SelectItem value="intermediate">Intermediate (2-5 years)</SelectItem>
              <SelectItem value="advanced">Advanced (5+ years)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Interests */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">What are you interested in?</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {interestOptions.map((interest) => (
              <Button
                key={interest}
                type="button"
                variant={formData.interests.includes(interest) ? "default" : "outline"}
                size="sm"
                onClick={() => handleInterestToggle(interest)}
                disabled={loading}
                className="text-sm"
              >
                {interest}
              </Button>
            ))}
          </div>
        </div>

        {/* Career Goals */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Career Goals</h3>
          <Textarea
            placeholder="Tell us about your career goals and what you hope to achieve..."
            value={formData.goals}
            onChange={(e) => handleInputChange('goals', e.target.value)}
            disabled={loading}
            rows={4}
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="hero"
          size="lg"
          className="w-full text-lg px-8 py-4"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Details"}
        </Button>
      </form>
    </div>
  );
};

export default UserDetailsForm;
