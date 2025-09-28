import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import ResumeSubmissionForm from "./ResumeSubmissionForm";
import UserDetailsForm from "./UserDetailsForm";
import ComprehensiveForm from "./ComprehensiveForm";
import MockInterviewBookingForm from "./MockInterviewBookingForm";

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'resume' | 'details' | 'comprehensive' | 'booking';
  defaultEmail?: string;
  defaultName?: string;
}

const FormModal = ({ isOpen, onClose, type, defaultEmail, defaultName }: FormModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="sr-only">
            {type === 'resume' ? 'Resume Submission' : 
             type === 'details' ? 'User Details' : 
             type === 'comprehensive' ? 'Comprehensive Form' : 
             'Mock Interview Booking'}
          </DialogTitle>
        </DialogHeader>
        
        {type === 'resume' ? (
          <ResumeSubmissionForm 
            onClose={onClose} 
            defaultEmail={defaultEmail}
            defaultName={defaultName}
          />
        ) : type === 'details' ? (
          <UserDetailsForm 
            onClose={onClose} 
            defaultEmail={defaultEmail}
            defaultName={defaultName}
          />
        ) : type === 'comprehensive' ? (
          <ComprehensiveForm 
            onClose={onClose} 
            defaultEmail={defaultEmail}
            defaultName={defaultName}
          />
        ) : (
          <MockInterviewBookingForm 
            onClose={onClose} 
            defaultEmail={defaultEmail}
            defaultName={defaultName}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default FormModal;
