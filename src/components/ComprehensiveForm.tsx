import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useEarlyAccess } from "@/hooks/useFirestore";
import { useFileUpload } from "@/hooks/useFileUpload";
import { ChevronRight, ChevronLeft, Upload, FileText, X } from "lucide-react";

interface ComprehensiveFormProps {
  onClose?: () => void;
  defaultEmail?: string;
  defaultName?: string;
}

const ComprehensiveForm = ({ onClose, defaultEmail = "", defaultName = "" }: ComprehensiveFormProps) => {
  const [currentSection, setCurrentSection] = useState(1);
  const [formData, setFormData] = useState({
    // Section 1: Basic Info
    name: defaultName,
    email: defaultEmail,
    phone: "",
    linkedinProfile: "",
    
    // Section 2: Education Details
    university: "",
    degreeAndBranch: "",
    graduationYear: "",
    
    // Section 3: Experience & Skills
    internships: "",
    technicalSkills: "",
    softSkills: "",
    
    // Section 4: Resume Help
    hasExistingResume: "" as "" | "yes-improvement" | "no-fresh",
    preferredResumeStyle: "" as "" | "simple-professional" | "creative-modern" | "ats-friendly",
    resumeFile: null as File | null,
    
    // Section 5: Mock Interview
    interestedInMockInterview: false,
    mockInterviewDomain: [] as string[],
    jobRoleForInterview: "",
    
    // Section 6: Agreement
    consent: false,
    
    // Additional fields
    interests: ['resume-help'],
    source: 'comprehensive-form',
  });
  
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();
  const { addEarlyAccessUser, loading } = useEarlyAccess();
  const { uploadFile, generateFilePath, uploading: fileUploading } = useFileUpload();

  const graduationYears = ["2025", "2026", "2027", "2028"];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          title: "File too large",
          description: "Please upload a file smaller than 5MB",
          variant: "destructive",
        });
        return;
      }
      if (!file.type.includes('pdf') && !file.type.includes('doc') && !file.type.includes('docx')) {
        toast({
          title: "Invalid file type",
          description: "Please upload a PDF or Word document",
          variant: "destructive",
        });
        return;
      }
      setFormData(prev => ({ ...prev, resumeFile: file }));
    }
  };

  const removeFile = () => {
    setFormData(prev => ({ ...prev, resumeFile: null }));
  };


  const nextSection = () => {
    if (currentSection < 6) {
      setCurrentSection(prev => prev + 1);
    }
  };

  const prevSection = () => {
    if (currentSection > 1) {
      setCurrentSection(prev => prev - 1);
    }
  };

  const validateCurrentSection = () => {
    switch (currentSection) {
      case 1:
        return formData.name && formData.email;
      case 2:
        return formData.university && formData.degreeAndBranch && formData.graduationYear;
      case 3:
        return formData.internships && formData.technicalSkills && formData.softSkills;
      case 4:
        return formData.hasExistingResume && formData.preferredResumeStyle;
      case 5:
        // No validation needed for mock interview section since it's optional
        return true;
      case 6:
        return formData.consent;
      default:
        return true;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.consent) {
      toast({
        title: "Error",
        description: "Please agree to the terms and conditions",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);

    try {
      // Upload resume file if provided
      let resumeFileUrl = "";
      if (formData.resumeFile) {
        const filePath = generateFilePath('resume-submissions', formData.email, formData.resumeFile.name);
        resumeFileUrl = await uploadFile(formData.resumeFile, filePath, {
          maxSizeInMB: 5,
          allowedTypes: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
        });
      }

      await addEarlyAccessUser({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        linkedinProfile: formData.linkedinProfile,
        university: formData.university,
        degreeAndBranch: formData.degreeAndBranch,
        graduationYear: formData.graduationYear ? parseInt(formData.graduationYear) : undefined,
        internships: formData.internships,
        technicalSkills: formData.technicalSkills,
        softSkills: formData.softSkills,
        hasExistingResume: formData.hasExistingResume as any,
        preferredResumeStyle: formData.preferredResumeStyle as any,
        resumeFileUrl: resumeFileUrl,
        interestedInMockInterview: formData.interestedInMockInterview,
        mockInterviewDomain: formData.mockInterviewDomain as any,
        paymentScreenshotUrl: "", // No payment required in comprehensive form
        jobRoleForInterview: formData.jobRoleForInterview,
        consent: formData.consent,
        interests: formData.interests,
        source: formData.source,
      });
      
      toast({
        title: "Success!",
        description: formData.interestedInMockInterview 
          ? "Your details have been submitted! Scroll down to book your mock interview."
          : "Your details have been submitted successfully. We'll be in touch soon!",
      });
      
      if (onClose) onClose();
      
      // If interested in mock interview, scroll to booking section
      if (formData.interestedInMockInterview) {
        setTimeout(() => {
          const bookingSection = document.getElementById('booking');
          if (bookingSection) {
            bookingSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 1000);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error?.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const renderSection = () => {
    switch (currentSection) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Basic Information</h2>
              <p className="text-muted-foreground">Let's start with your basic details</p>
            </div>
            
            <div className="space-y-4">
              <Input
                placeholder="Full Name *"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                disabled={loading || isUploading}
                required
              />
              <Input
                type="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                disabled={loading || isUploading}
                required
              />
              <Input
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                disabled={loading || isUploading}
              />
              <Input
                placeholder="LinkedIn Profile URL"
                value={formData.linkedinProfile}
                onChange={(e) => handleInputChange('linkedinProfile', e.target.value)}
                disabled={loading || isUploading}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Education Details</h2>
              <p className="text-muted-foreground">Tell us about your educational background</p>
            </div>
            
            <div className="space-y-4">
              <Input
                placeholder="College / University Name *"
                value={formData.university}
                onChange={(e) => handleInputChange('university', e.target.value)}
                disabled={loading || isUploading}
                required
              />
              <Input
                placeholder="Degree & Branch * (e.g., B.Tech – CSE)"
                value={formData.degreeAndBranch}
                onChange={(e) => handleInputChange('degreeAndBranch', e.target.value)}
                disabled={loading || isUploading}
                required
              />
              <Select 
                value={formData.graduationYear} 
                onValueChange={(value) => handleInputChange('graduationYear', value)}
                disabled={loading || isUploading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Year of Graduation *" />
                </SelectTrigger>
                <SelectContent>
                  {graduationYears.map((year) => (
                    <SelectItem key={year} value={year}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Experience & Skills</h2>
              <p className="text-muted-foreground">Share your experience and skills</p>
            </div>
            
            <div className="space-y-4">
              <Textarea
                placeholder="Internships / Projects Done *"
                value={formData.internships}
                onChange={(e) => handleInputChange('internships', e.target.value)}
                disabled={loading || isUploading}
                rows={4}
                required
              />
              <Input
                placeholder="Technical Skills * (e.g., Python, Java, SQL, AutoCAD, etc.)"
                value={formData.technicalSkills}
                onChange={(e) => handleInputChange('technicalSkills', e.target.value)}
                disabled={loading || isUploading}
                required
              />
              <Input
                placeholder="Soft Skills * (e.g., Leadership, Communication, Problem-Solving)"
                value={formData.softSkills}
                onChange={(e) => handleInputChange('softSkills', e.target.value)}
                disabled={loading || isUploading}
                required
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Resume Help</h2>
              <p className="text-muted-foreground">Let us know how we can help with your resume</p>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-foreground mb-3 block">
                  Do you have an existing resume? *
                </label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="resume-yes"
                      name="hasExistingResume"
                      value="yes-improvement"
                      checked={formData.hasExistingResume === "yes-improvement"}
                      onChange={(e) => handleInputChange('hasExistingResume', e.target.value)}
                      disabled={loading || isUploading}
                      className="h-4 w-4"
                    />
                    <label htmlFor="resume-yes" className="text-sm">Yes, need improvement</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="resume-no"
                      name="hasExistingResume"
                      value="no-fresh"
                      checked={formData.hasExistingResume === "no-fresh"}
                      onChange={(e) => handleInputChange('hasExistingResume', e.target.value)}
                      disabled={loading || isUploading}
                      className="h-4 w-4"
                    />
                    <label htmlFor="resume-no" className="text-sm">No, I need a fresh one</label>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-3 block">
                  Preferred Resume Style *
                </label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="style-simple"
                      name="preferredResumeStyle"
                      value="simple-professional"
                      checked={formData.preferredResumeStyle === "simple-professional"}
                      onChange={(e) => handleInputChange('preferredResumeStyle', e.target.value)}
                      disabled={loading || isUploading}
                      className="h-4 w-4"
                    />
                    <label htmlFor="style-simple" className="text-sm">Simple & Professional</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="style-creative"
                      name="preferredResumeStyle"
                      value="creative-modern"
                      checked={formData.preferredResumeStyle === "creative-modern"}
                      onChange={(e) => handleInputChange('preferredResumeStyle', e.target.value)}
                      disabled={loading || isUploading}
                      className="h-4 w-4"
                    />
                    <label htmlFor="style-creative" className="text-sm">Creative & Modern</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="style-ats"
                      name="preferredResumeStyle"
                      value="ats-friendly"
                      checked={formData.preferredResumeStyle === "ats-friendly"}
                      onChange={(e) => handleInputChange('preferredResumeStyle', e.target.value)}
                      disabled={loading || isUploading}
                      className="h-4 w-4"
                    />
                    <label htmlFor="style-ats" className="text-sm">ATS-Friendly (for placements)</label>
                  </div>
                </div>
              </div>

              {/* File Upload Section - Only show if "Yes, need improvement" is selected */}
              {formData.hasExistingResume === "yes-improvement" && (
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">
                    Upload your existing resume
                  </label>
                  
                  {!formData.resumeFile ? (
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <input
                        type="file"
                        id="resume-upload"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                        disabled={loading || isUploading || fileUploading}
                      />
                      <label htmlFor="resume-upload" className="cursor-pointer">
                        <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          Click to upload your resume
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          PDF, DOC, DOCX (Max 5MB)
                        </p>
                      </label>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-4 bg-background rounded-lg border">
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium">{formData.resumeFile.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {(formData.resumeFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={removeFile}
                        disabled={loading || isUploading || fileUploading}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Mock Interview (Optional)</h2>
              <p className="text-muted-foreground">Interested in mock interviews?</p>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-foreground mb-3 block">
                  Are you interested in Mock Interviews?
                </label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="interview-yes"
                      name="interestedInMockInterview"
                      checked={formData.interestedInMockInterview === true}
                      onChange={() => handleInputChange('interestedInMockInterview', true)}
                      disabled={loading || isUploading}
                      className="h-4 w-4"
                    />
                    <label htmlFor="interview-yes" className="text-sm">Yes</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="interview-no"
                      name="interestedInMockInterview"
                      checked={formData.interestedInMockInterview === false}
                      onChange={() => handleInputChange('interestedInMockInterview', false)}
                      disabled={loading || isUploading}
                      className="h-4 w-4"
                    />
                    <label htmlFor="interview-no" className="text-sm">No</label>
                  </div>
                </div>
              </div>

              {formData.interestedInMockInterview && (
                <div className="space-y-4 p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Ready to Book Your Mock Interview?</h3>
                    <p className="text-muted-foreground mb-4">
                      Complete your application first, then we'll take you to our dedicated booking section where you can:
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-primary font-bold">1</span>
                        </div>
                        <p className="text-sm font-medium">Choose Domain</p>
                        <p className="text-xs text-muted-foreground">Technical, HR, or Both</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-primary font-bold">2</span>
                        </div>
                        <p className="text-sm font-medium">Select Time</p>
                        <p className="text-xs text-muted-foreground">Pick your preferred slot</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-primary font-bold">3</span>
                        </div>
                        <p className="text-sm font-medium">Make Payment</p>
                        <p className="text-xs text-muted-foreground">₹199 for your session</p>
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="hero"
                      size="lg"
                      className="w-full max-w-md"
                      onClick={() => {
                        // Close the comprehensive form
                        if (onClose) onClose();
                        // Scroll to booking section
                        setTimeout(() => {
                          const bookingSection = document.getElementById('booking');
                          if (bookingSection) {
                            bookingSection.scrollIntoView({ behavior: 'smooth' });
                          }
                        }, 300);
                      }}
                      disabled={loading || isUploading}
                    >
                      Book Mock Interview Now
                    </Button>
                    
                    <p className="text-xs text-muted-foreground mt-3">
                      You'll be taken to our booking section after completing this form
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Agreement</h2>
              <p className="text-muted-foreground">Please review and agree to our terms</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="consent"
                  checked={formData.consent}
                  onCheckedChange={(checked) => handleInputChange('consent', checked)}
                  disabled={loading || isUploading}
                  required
                />
                <label htmlFor="consent" className="text-sm leading-relaxed">
                  ✅ "I agree to share my details for resume & interview preparation. I understand my data will be kept confidential."
                </label>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-background rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Get Your Resume & Interview Ready 🚀</h1>
          <p className="text-muted-foreground">Step {currentSection} of 6</p>
        </div>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            <span className="sr-only">Close</span>
            <svg
              className="h-4 w-4"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M4.22 4.22a.75.75 0 0 1 1.06 0L8 6.94l2.72-2.72a.75.75 0 1 1 1.06 1.06L9.06 8l2.72 2.72a.75.75 0 1 1-1.06 1.06L8 9.06l-2.72 2.72a.75.75 0 1 1-1.06-1.06L6.94 8 4.22 5.28a.75.75 0 0 1 0-1.06z"
                fill="currentColor"
              />
            </svg>
          </Button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          <span>Basic Info</span>
          <span>Education</span>
          <span>Experience</span>
          <span>Resume Help</span>
          <span>Mock Interview</span>
          <span>Agreement</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentSection / 6) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {renderSection()}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            type="button"
            variant="outline"
            onClick={prevSection}
            disabled={currentSection === 1 || loading || isUploading || fileUploading}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          {currentSection < 6 ? (
            <Button
              type="button"
              onClick={nextSection}
              disabled={!validateCurrentSection() || loading || isUploading || fileUploading}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button
              type="submit"
              variant="hero"
              disabled={!validateCurrentSection() || loading || isUploading || fileUploading}
            >
              {isUploading ? "Submitting..." : loading ? "Processing..." : "Submit Application"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ComprehensiveForm;
