import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useResumeSubmissions } from "@/hooks/useFirestore";
import { Upload, FileText, X } from "lucide-react";

interface ResumeSubmissionFormProps {
  onClose?: () => void;
  defaultEmail?: string;
  defaultName?: string;
}

const ResumeSubmissionForm = ({ onClose, defaultEmail = "", defaultName = "" }: ResumeSubmissionFormProps) => {
  const [formData, setFormData] = useState({
    name: defaultName,
    email: defaultEmail,
    phone: "",
    university: "",
    graduationYear: "",
    fieldOfStudy: "",
    company: "",
    position: "",
    jobDescription: "",
    experience: "beginner" as "beginner" | "intermediate" | "advanced",
    notes: "",
  });
  
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();
  const { submitResume, loading } = useResumeSubmissions();

  const handleInputChange = (field: string, value: string) => {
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
      setResumeFile(file);
    }
  };

  const removeFile = () => {
    setResumeFile(null);
  };

  const uploadFile = async (file: File): Promise<string> => {
    // For now, we'll simulate file upload
    // In production, you'd upload to Firebase Storage or your preferred service
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`https://storage.example.com/resumes/${Date.now()}_${file.name}`);
      }, 2000);
    });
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

    if (!resumeFile) {
      toast({
        title: "Error",
        description: "Please upload your resume",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);

    try {
      // Upload resume file
      const resumeUrl = await uploadFile(resumeFile);
      
      // Submit to database
      await submitResume({
        userId: `temp_${Date.now()}`, // In production, use actual user ID
        userEmail: formData.email,
        userName: formData.name,
        originalResumeUrl: resumeUrl,
        jobDescription: formData.jobDescription,
        company: formData.company,
        position: formData.position,
        status: 'pending',
      });
      
      toast({
        title: "Success!",
        description: "Your resume has been submitted. We'll get back to you within 24 hours!",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        university: "",
        graduationYear: "",
        fieldOfStudy: "",
        company: "",
        position: "",
        jobDescription: "",
        experience: "beginner",
        notes: "",
      });
      setResumeFile(null);
      
      if (onClose) onClose();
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

  return (
    <div className="max-w-2xl mx-auto p-6 bg-background rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Resume Tailoring Service</h2>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      
      <p className="text-muted-foreground mb-6">
        Upload your resume and job details. We'll tailor it specifically for the position you're applying to.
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
              placeholder="University/College"
              value={formData.university}
              onChange={(e) => handleInputChange('university', e.target.value)}
              disabled={loading || isUploading}
            />
            <Input
              placeholder="Graduation Year"
              value={formData.graduationYear}
              onChange={(e) => handleInputChange('graduationYear', e.target.value)}
              disabled={loading || isUploading}
            />
            <Input
              placeholder="Field of Study"
              value={formData.fieldOfStudy}
              onChange={(e) => handleInputChange('fieldOfStudy', e.target.value)}
              disabled={loading || isUploading}
            />
          </div>
        </div>

        {/* Job Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Job Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              placeholder="Company Name"
              value={formData.company}
              onChange={(e) => handleInputChange('company', e.target.value)}
              disabled={loading || isUploading}
            />
            <Input
              placeholder="Position/Job Title"
              value={formData.position}
              onChange={(e) => handleInputChange('position', e.target.value)}
              disabled={loading || isUploading}
            />
          </div>
          
          <Select 
            value={formData.experience} 
            onValueChange={(value) => handleInputChange('experience', value)}
            disabled={loading || isUploading}
          >
            <SelectTrigger>
              <SelectValue placeholder="Experience Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">Beginner (0-2 years)</SelectItem>
              <SelectItem value="intermediate">Intermediate (2-5 years)</SelectItem>
              <SelectItem value="advanced">Advanced (5+ years)</SelectItem>
            </SelectContent>
          </Select>

          <Textarea
            placeholder="Job Description (paste the job posting here for better tailoring)"
            value={formData.jobDescription}
            onChange={(e) => handleInputChange('jobDescription', e.target.value)}
            disabled={loading || isUploading}
            rows={4}
          />
        </div>

        {/* Resume Upload */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Resume Upload</h3>
          
          {!resumeFile ? (
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <input
                type="file"
                id="resume-upload"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
                disabled={loading || isUploading}
              />
              <label htmlFor="resume-upload" className="cursor-pointer">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Click to upload your resume (PDF, DOC, DOCX)
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Maximum file size: 5MB
                </p>
              </label>
            </div>
          ) : (
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium">{resumeFile.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={removeFile}
                disabled={loading || isUploading}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Additional Notes */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Additional Notes</h3>
          <Textarea
            placeholder="Any specific requirements or notes for your resume tailoring?"
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            disabled={loading || isUploading}
            rows={3}
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="hero"
          size="lg"
          className="w-full text-lg px-8 py-4"
          disabled={loading || isUploading || !resumeFile}
        >
          {isUploading ? "Uploading..." : loading ? "Submitting..." : "Submit Resume for Tailoring"}
        </Button>
      </form>
    </div>
  );
};

export default ResumeSubmissionForm;
