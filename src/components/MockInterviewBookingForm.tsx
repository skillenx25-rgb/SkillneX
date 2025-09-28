import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMockInterviews } from "@/hooks/useFirestore";
import { useFileUpload } from "@/hooks/useFileUpload";
import { emailServiceSimple } from "@/services/emailServiceSimple";
import { Calendar, Clock, Upload, FileText, X, CreditCard } from "lucide-react";

interface MockInterviewBookingFormProps {
  onClose?: () => void;
  defaultEmail?: string;
  defaultName?: string;
}

const MockInterviewBookingForm = ({ onClose, defaultEmail = "", defaultName = "" }: MockInterviewBookingFormProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Info
    name: defaultName,
    email: defaultEmail,
    phone: "",
    
    // Interview Details
    experience: "beginner" as "beginner" | "intermediate" | "advanced",
    industry: "",
    position: "",
    company: "",
    preferredDate: "",
    preferredTime: "",
    timezone: "Asia/Kolkata",
    notes: "",
    
    // Payment
    paymentScreenshot: null as File | null,
    
    // Status
    status: "pending" as "pending" | "confirmed" | "completed" | "cancelled",
  });
  
  const [isUploading, setIsUploading] = useState(false);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [checkingAvailability, setCheckingAvailability] = useState(false);
  const { toast } = useToast();
  const { bookMockInterview, getBookingsForDate, isSlotAvailable, loading } = useMockInterviews();
  const { uploadFile, generateFilePath, uploading: fileUploading } = useFileUpload();

  const timeSlots = [
    "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM"
  ];

  // Function to check if a date is Saturday (6) or Sunday (0)
  const isWeekend = (dateString: string) => {
    const date = new Date(dateString);
    const dayOfWeek = date.getDay();
    return dayOfWeek === 0 || dayOfWeek === 6; // Sunday = 0, Saturday = 6
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // If date changes, check slot availability
    if (field === 'preferredDate' && value) {
      checkSlotAvailability(value);
    }
  };

  // Check slot availability for a specific date
  const checkSlotAvailability = async (date: string) => {
    if (!date) return;
    
    setCheckingAvailability(true);
    try {
      const bookings = await getBookingsForDate(date);
      const bookedTimes = bookings.map((booking: any) => booking.preferredTime);
      setBookedSlots(bookedTimes);
    } catch (error) {
      // Handle error silently to prevent console spam
      setBookedSlots([]);
    } finally {
      setCheckingAvailability(false);
    }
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
      if (!file.type.includes('image') && !file.type.includes('pdf')) {
        toast({
          title: "Invalid file type",
          description: "Please upload an image or PDF file",
          variant: "destructive",
        });
        return;
      }
      setFormData(prev => ({ ...prev, paymentScreenshot: file }));
    }
  };

  const removeFile = () => {
    setFormData(prev => ({ ...prev, paymentScreenshot: null }));
  };

  const uploadPaymentScreenshot = async (file: File): Promise<string> => {
    const filePath = generateFilePath('payment-screenshots', formData.email, file.name);
    return await uploadFile(file, filePath, {
      maxSizeInMB: 5,
      allowedTypes: ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']
    });
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        // Basic validation with email format check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return formData.name && formData.email && emailRegex.test(formData.email) && formData.phone;
      case 2:
        return formData.experience && formData.industry && formData.position && 
               formData.preferredDate && formData.preferredTime;
      case 3:
        return formData.paymentScreenshot;
      default:
        return true;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if the selected slot is still available
    if (formData.preferredDate && formData.preferredTime) {
      const isAvailable = await isSlotAvailable(formData.preferredDate, formData.preferredTime);
      if (!isAvailable) {
        toast({
          title: "Slot No Longer Available",
          description: "This time slot has been booked by someone else. Please select another slot.",
          variant: "destructive",
        });
        // Refresh availability
        checkSlotAvailability(formData.preferredDate);
        return;
      }
    }
    
    setIsUploading(true);

    try {
      // Upload payment screenshot
      let paymentScreenshotUrl = "";
      if (formData.paymentScreenshot) {
        paymentScreenshotUrl = await uploadPaymentScreenshot(formData.paymentScreenshot);
      }

      // Create booking
      const bookingResult = await bookMockInterview({
        userId: `temp_${Date.now()}`, // In production, use actual user ID
        userEmail: formData.email,
        userName: formData.name,
        preferredDate: new Date(formData.preferredDate),
        preferredTime: formData.preferredTime,
        timezone: formData.timezone,
        experience: formData.experience,
        industry: formData.industry,
        position: formData.position,
        company: formData.company,
        notes: formData.notes,
        status: formData.status,
        paymentScreenshot: paymentScreenshotUrl, // Base64 encoded file data
      });

      // Send confirmation email to customer
      try {
        await emailServiceSimple.sendBookingConfirmation({
          to_name: formData.name,
          to_email: formData.email,
          booking_id: bookingResult.id || `booking_${Date.now()}`,
          interview_date: formData.preferredDate,
          interview_time: formData.preferredTime,
          experience_level: formData.experience,
          industry: formData.industry,
          position: formData.position,
          company: formData.company,
          notes: formData.notes,
          status: formData.status,
        });

        // Send admin notification
        await emailServiceSimple.sendAdminNotification({
          admin_name: "SkillenX Team",
          customer_name: formData.name,
          customer_email: formData.email,
          booking_id: bookingResult.id || `booking_${Date.now()}`,
          interview_date: formData.preferredDate,
          interview_time: formData.preferredTime,
          experience_level: formData.experience,
          industry: formData.industry,
          position: formData.position,
          company: formData.company,
          notes: formData.notes,
          payment_screenshot_url: paymentScreenshotUrl,
        });
      } catch (emailError) {
        // Email sending failed, but booking was successful - continue silently
      }
      
      toast({
        title: "Booking Successful!",
        description: "Your mock interview has been booked. You'll receive a confirmation email shortly with further details.",
      });
      
      if (onClose) onClose();
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: error?.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Personal Information</h2>
              <p className="text-muted-foreground">Let's start with your basic details</p>
            </div>
            
            <div className="space-y-4">
              <Input
                placeholder="Full Name *"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                disabled={loading || isUploading || fileUploading}
                required
              />
              <Input
                type="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                disabled={loading || isUploading || fileUploading}
                required
              />
              <Input
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                disabled={loading || isUploading || fileUploading}
                required
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Interview Details</h2>
              <p className="text-muted-foreground">Tell us about your interview preferences</p>
            </div>
            
            <div className="space-y-4">
              <Select 
                value={formData.experience} 
                onValueChange={(value) => handleInputChange('experience', value)}
                disabled={loading || isUploading || fileUploading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Experience Level *" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner (0-2 years)</SelectItem>
                  <SelectItem value="intermediate">Intermediate (2-5 years)</SelectItem>
                  <SelectItem value="advanced">Advanced (5+ years)</SelectItem>
                </SelectContent>
              </Select>

              <Input
                placeholder="Industry * (e.g., Software, Finance, Healthcare)"
                value={formData.industry}
                onChange={(e) => handleInputChange('industry', e.target.value)}
                disabled={loading || isUploading || fileUploading}
                required
              />
              
              <Input
                placeholder="Position/Job Title * (e.g., Software Engineer, Data Analyst)"
                value={formData.position}
                onChange={(e) => handleInputChange('position', e.target.value)}
                disabled={loading || isUploading || fileUploading}
                required
              />
              
              <Input
                placeholder="Company (Optional)"
                value={formData.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
                disabled={loading || isUploading || fileUploading}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Preferred Date * (Weekends Only)
                  </label>
                  <Input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => {
                      const selectedDate = e.target.value;
                      if (selectedDate && !isWeekend(selectedDate)) {
                        toast({
                          title: "Invalid Date",
                          description: "Please select a Saturday or Sunday for your interview slot.",
                          variant: "destructive",
                        });
                        return;
                      }
                      handleInputChange('preferredDate', selectedDate);
                    }}
                    disabled={loading || isUploading || fileUploading}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Only Saturday and Sunday slots are available
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Preferred Time *
                    {checkingAvailability && (
                      <span className="text-xs text-muted-foreground ml-2">(Checking availability...)</span>
                    )}
                  </label>
                  <Select 
                    value={formData.preferredTime} 
                    onValueChange={(value) => handleInputChange('preferredTime', value)}
                    disabled={loading || isUploading || fileUploading || checkingAvailability}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => {
                        const isBooked = bookedSlots.includes(time);
                        return (
                          <SelectItem 
                            key={time} 
                            value={time}
                            disabled={isBooked}
                            className={isBooked ? "opacity-50 cursor-not-allowed" : ""}
                          >
                            {time} {isBooked ? "(Booked)" : ""}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                  {bookedSlots.length > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {bookedSlots.length} slot(s) already booked for this date
                    </p>
                  )}
                </div>
              </div>

              <Textarea
                placeholder="Additional notes or specific areas you'd like to focus on during the interview"
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                disabled={loading || isUploading || fileUploading}
                rows={3}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Payment</h2>
              <p className="text-muted-foreground">Complete your booking with payment</p>
            </div>
            
            <div className="bg-primary/10 p-6 rounded-lg">
              <div className="flex items-center justify-center mb-4">
                <CreditCard className="h-8 w-8 text-primary mr-2" />
                <h3 className="text-xl font-semibold text-primary">Mock Interview - ₹99</h3>
              </div>
              
              <div className="text-center mb-6">
                <p className="text-sm text-muted-foreground mb-4">
                  Please scan the QR code below to make payment, then upload the screenshot.
                </p>
                
                {/* QR Code for payment */}
                <div className="bg-white p-4 rounded-lg border-2 border-dashed border-border text-center mb-4 max-w-xs mx-auto">
                  <img 
                    src="/qr-code.jpg" 
                    alt="Payment QR Code - Scan to pay ₹99" 
                    className="w-32 h-32 mx-auto mb-2 object-contain"
                  />
                  <p className="text-xs text-muted-foreground">Scan to pay ₹99</p>
                </div>
              </div>

              {!formData.paymentScreenshot ? (
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <input
                    type="file"
                    id="payment-upload"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    disabled={loading || isUploading || fileUploading}
                  />
                  <label htmlFor="payment-upload" className="cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Upload Payment Screenshot *
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Maximum file size: 5MB
                    </p>
                  </label>
                </div>
              ) : (
                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">{formData.paymentScreenshot.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(formData.paymentScreenshot.size / 1024 / 1024).toFixed(2)} MB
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
          <h1 className="text-2xl font-bold text-foreground">Book Mock Interview</h1>
          <p className="text-muted-foreground">Step {currentStep} of 3</p>
        </div>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          <span>Personal Info</span>
          <span>Interview Details</span>
          <span>Payment</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / 3) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {renderStep()}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            type="button"
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1 || loading || isUploading || fileUploading}
          >
            Previous
          </Button>

          {currentStep < 3 ? (
            <Button
              type="button"
              onClick={nextStep}
              disabled={!validateCurrentStep() || loading || isUploading || fileUploading}
            >
              Next
            </Button>
          ) : (
            <Button
              type="submit"
              variant="hero"
              disabled={!validateCurrentStep() || loading || isUploading || fileUploading}
            >
              {isUploading || fileUploading ? "Processing..." : loading ? "Booking..." : "Complete Booking"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default MockInterviewBookingForm;
