import emailjs from '@emailjs/browser';

// EmailJS configuration - using environment variables for security
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_fso7dav';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_uwlj2z6';
const EMAILJS_CONFIRMATION_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_CONFIRMATION_TEMPLATE_ID || 'template_uwlj2z6';
const EMAILJS_CANCELLATION_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_CANCELLATION_TEMPLATE_ID || 'template_uwlj2z6';
const EMAILJS_COMPLETION_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_COMPLETION_TEMPLATE_ID || 'template_uwlj2z6';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'w9JV0Tn1X2xghY9bx';

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

// Test EmailJS connection
const testEmailJSConnection = async (): Promise<boolean> => {
  try {
    // Simple test to verify EmailJS is working
    const testParams = {
      to_name: 'Test',
      to_email: 'test@example.com',
      message: 'Test connection'
    };
    
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      testParams
    );
    return true;
  } catch (error) {
    return false;
  }
};

export const emailServiceSimple = {
  // Send booking confirmation to customer
  async sendBookingConfirmation(bookingData: any): Promise<boolean> {
    try {
      // Match EmailJS template variables exactly
      const templateParams = {
        name: bookingData.to_name || 'Customer',
        email: bookingData.to_email || 'customer@example.com',
        booking_time: `${bookingData.interview_date || 'N/A'} at ${bookingData.interview_time || 'N/A'}`,
        // Include other template variables that might be needed
        to_name: bookingData.to_name || 'Customer',
        to_email: bookingData.to_email || 'customer@example.com',
        from_name: 'Team Skillenx',
        reply_to: 'skillenx25@gmail.com'
      };

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );

      return true;
    } catch (error) {
      return false;
    }
  },

  // Send admin notification
  async sendAdminNotification(adminData: any): Promise<boolean> {
    try {
      
      const templateParams = {
        name: 'SkillenX Admin',
        email: 'skillenx25@gmail.com',
        customer_name: adminData.customer_name || 'N/A',
        customer_email: adminData.customer_email || 'N/A',
        booking_id: adminData.booking_id || 'N/A',
        interview_date: adminData.interview_date || 'N/A',
        interview_time: adminData.interview_time || 'N/A',
        experience_level: adminData.experience_level || 'N/A',
        industry: adminData.industry || 'N/A',
        position: adminData.position || 'N/A',
        company: adminData.company || 'Not specified',
        notes: adminData.notes || 'No additional notes',
        payment_screenshot_url: adminData.payment_screenshot_url || 'No screenshot provided',
        from_name: 'SkillenX Booking System',
        reply_to: adminData.customer_email || 'skillenx25@gmail.com'
      };

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );

      return true;
    } catch (error) {
      return false;
    }
  },

  // Send booking confirmation email when admin confirms booking
  async sendBookingConfirmedEmail(bookingData: any): Promise<boolean> {
    try {
      // Check if EmailJS is properly configured
      if (!EMAILJS_SERVICE_ID || !EMAILJS_CONFIRMATION_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
        return false;
      }
      
      const templateParams = {
        name: bookingData.userName || 'Customer',
        email: bookingData.userEmail || 'customer@example.com',
        booking_time: `${bookingData.preferredDate ? new Date(bookingData.preferredDate).toLocaleDateString() : 'N/A'} at ${bookingData.preferredTime || 'N/A'}`,
        // Include other template variables that might be needed
        to_name: bookingData.userName || 'Customer',
        to_email: bookingData.userEmail || 'customer@example.com',
        from_name: 'SkillenX Team',
        reply_to: 'skillenx25@gmail.com'
      };

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_CONFIRMATION_TEMPLATE_ID,
        templateParams
      );

      return true;
    } catch (error) {
      return false;
    }
  },

  // Send booking cancellation email when admin cancels booking
  async sendBookingCancelledEmail(bookingData: any): Promise<boolean> {
    try {
      const templateParams = {
        name: bookingData.userName || 'Customer',
        email: bookingData.userEmail || 'customer@example.com',
        booking_time: `${bookingData.preferredDate ? new Date(bookingData.preferredDate).toLocaleDateString() : 'N/A'} at ${bookingData.preferredTime || 'N/A'}`,
        // Include other template variables that might be needed
        to_name: bookingData.userName || 'Customer',
        to_email: bookingData.userEmail || 'customer@example.com',
        from_name: 'SkillenX Team',
        reply_to: 'skillenx25@gmail.com'
      };

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_CANCELLATION_TEMPLATE_ID,
        templateParams
      );

      return true;
    } catch (error) {
      return false;
    }
  },

  // Send completion email when interview is marked as completed
  async sendInterviewCompletedEmail(bookingData: any): Promise<boolean> {
    try {
      const templateParams = {
        name: bookingData.userName || 'Customer',
        email: bookingData.userEmail || 'customer@example.com',
        booking_time: `${bookingData.preferredDate ? new Date(bookingData.preferredDate).toLocaleDateString() : 'N/A'} at ${bookingData.preferredTime || 'N/A'}`,
        // Include other template variables that might be needed
        to_name: bookingData.userName || 'Customer',
        to_email: bookingData.userEmail || 'customer@example.com',
        from_name: 'SkillenX Team',
        reply_to: 'skillenx25@gmail.com'
      };

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_COMPLETION_TEMPLATE_ID,
        templateParams
      );

      return true;
    } catch (error) {
      return false;
    }
  }
};

export default emailServiceSimple;
