import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useFirestore } from "@/hooks/useFirestore";
import { emailServiceSimple } from "@/services/emailServiceSimple";
import { useToast } from "@/hooks/use-toast";
import { Download, Eye, FileText, Image, Lock, Shield, CheckCircle, XCircle, Clock } from "lucide-react";

const AdminDashboard = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [resumes, setResumes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [dataError, setDataError] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);
  const { getDocuments, updateDocument } = useFirestore();
  const { toast } = useToast();

  // Admin password - should be set via environment variable in production
  const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "skillenx2025";

  useEffect(() => {
    // Check if already authenticated
    const authStatus = localStorage.getItem('admin_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      loadData();
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      localStorage.setItem('admin_authenticated', 'true');
      setAuthError("");
      loadData();
    } else {
      setAuthError("Invalid password. Access denied.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin_authenticated');
    setPassword("");
    setBookings([]);
    setResumes([]);
  };

  const updateBookingStatus = async (bookingId: string, newStatus: 'pending' | 'confirmed' | 'cancelled' | 'completed') => {
    if (updatingStatus === bookingId) {
      return; // Prevent multiple clicks
    }

    try {
      setUpdatingStatus(bookingId);
      
      // Find the booking to get its data
      const booking = bookings.find(b => b.id === bookingId);
      if (!booking) {
        toast({
          title: "Error",
          description: "Booking not found",
          variant: "destructive"
        });
        return;
      }

      // Update local state first for immediate feedback
      setBookings(prev => prev.map(booking => 
        booking.id === bookingId ? { ...booking, status: newStatus } : booking
      ));

      // Try to update database (non-blocking)
      updateDocument('mockInterviews', bookingId, { status: newStatus })
        .then(result => {
          // Database update successful - no notification needed
        })
        .catch(dbError => {
          // Show warning only for real database issues, not configuration problems
          const errorMessage = dbError?.message || 'Unknown database error';
          if (!errorMessage.includes('your-project-id') && 
              !errorMessage.includes('your-api-key') && 
              !errorMessage.includes('Firebase not initialized')) {
            toast({
              title: "Database Warning",
              description: "Status updated locally, but database sync failed. Please check your Firebase configuration.",
              variant: "destructive"
            });
          }
        });

      // Send appropriate email based on status change
      let emailSent = false;
      let emailMessage = '';

      if (newStatus !== 'pending') {
        try {
          switch (newStatus) {
            case 'confirmed':
              emailSent = await emailServiceSimple.sendBookingConfirmedEmail(booking);
              emailMessage = 'Confirmation email sent to customer';
              break;
            
            case 'cancelled':
              emailSent = await emailServiceSimple.sendBookingCancelledEmail(booking);
              emailMessage = 'Cancellation email sent to customer';
              break;
            
            case 'completed':
              emailSent = await emailServiceSimple.sendInterviewCompletedEmail(booking);
              emailMessage = 'Completion email sent to customer';
              break;
          }
        } catch (emailError) {
          emailSent = false;
          emailMessage = `Status updated, but email could not be sent: ${emailError.message || 'Unknown error'}`;
        }
      } else {
        emailMessage = 'Booking status reset to pending';
      }

      // Show success message
      toast({
        title: `Booking ${newStatus} successfully!`,
        description: newStatus === 'pending' ? emailMessage : (emailSent ? emailMessage : 'Status updated, but email could not be sent'),
        variant: newStatus === 'pending' ? "default" : (emailSent ? "default" : "destructive")
      });

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update booking status. Please try again.",
        variant: "destructive"
      });
    } finally {
      setUpdatingStatus(null);
    }
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const [bookingsData, earlyAccessData] = await Promise.all([
        getDocuments('mockInterviews'),
        getDocuments('earlyAccess')
      ]);
      
      // Filter for resume submissions (users who have resume-related data)
      const resumeSubmissions = earlyAccessData.filter(user => 
        user.hasExistingResume === 'yes-improvement' || 
        user.resumeFileUrl || 
        user.preferredResumeStyle
      );
      
      setBookings(bookingsData);
      setResumes(resumeSubmissions);
    } catch (error) {
      setDataError(error instanceof Error ? error.message : 'Failed to load data');
      // Set empty arrays on error to prevent blank page
      setBookings([]);
      setResumes([]);
    } finally {
      setLoading(false);
    }
  };

  const downloadBase64File = (base64String: string, filename: string) => {
    try {
      // Remove data URL prefix if present
      const base64 = base64String.replace(/^data:.*,/, '');
      const byteCharacters = atob(base64);
      const byteNumbers = new Array(byteCharacters.length);
      
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray]);
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      // Error downloading file - silent fail
    }
  };

  const viewBase64File = (base64String: string) => {
    try {
      // Detect file type and extension
      const getFileInfo = (base64: string) => {
        // Check if it's already a data URL
        if (base64.includes('data:')) {
          const mimeMatch = base64.match(/data:([^;]+);/);
          const mimeType = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
          const extension = mimeType === 'application/pdf' ? 'pdf' : 
                           mimeType.includes('word') ? 'docx' :
                           mimeType.includes('image') ? 'png' : 'pdf';
          return { mimeType, extension };
        }
        
        // Check for PDF
        if (base64.startsWith('JVBERi0') || 
            base64.includes('%PDF') || 
            base64.startsWith('UklGR') ||
            base64.substring(0, 4) === 'JVBER') {
          return { mimeType: 'application/pdf', extension: 'pdf' };
        }
        
        // Check for Word documents
        if (base64.includes('PK') && (base64.includes('word/') || base64.includes('.docx'))) {
          return { mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', extension: 'docx' };
        }
        
        // Check for images
        if (base64.includes('iVBORw0KGgo') || base64.includes('/9j/') || base64.includes('R0lGOD')) {
          return { mimeType: 'image/png', extension: 'png' };
        }
        
        // Default to PDF
        return { mimeType: 'application/pdf', extension: 'pdf' };
      };

      const { mimeType, extension } = getFileInfo(base64String);
      
      // Create a proper data URL
      const dataUrl = base64String.startsWith('data:') 
        ? base64String 
        : `data:${mimeType};base64,${base64String}`;

      // For images, show inline preview
      if (mimeType.startsWith('image/')) {
        const newWindow = window.open();
        if (newWindow) {
          newWindow.document.write(`
            <html>
              <head><title>Image Viewer</title></head>
              <body style="margin:0; padding:20px; background:#f5f5f5;">
                <div style="max-width:800px; margin:0 auto; background:white; padding:20px; border-radius:8px; box-shadow:0 2px 10px rgba(0,0,0,0.1);">
                  <h2 style="margin-bottom:20px;">File Preview</h2>
                  <img src="${dataUrl}" style="max-width:100%; height:auto; border:1px solid #ddd; border-radius:4px;" />
                </div>
              </body>
            </html>
          `);
        }
        return;
      }

      // For PDFs and other files, force download
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `resume.${extension}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (error) {
      // Fallback: try to download as PDF
      try {
        const dataUrl = base64String.startsWith('data:') 
          ? base64String 
          : `data:application/pdf;base64,${base64String}`;
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = 'resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (fallbackError) {
        // Silent fallback - user will see no action taken
      }
    }
  };

  // Login form
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-2xl">Admin Access</CardTitle>
            <p className="text-muted-foreground">Enter password to access admin dashboard</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Input
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full"
                  required
                />
                {authError && (
                  <p className="text-sm text-destructive mt-2">{authError}</p>
                )}
              </div>
              <Button type="submit" className="w-full">
                <Lock className="h-4 w-4 mr-2" />
                Access Dashboard
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading admin data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">View and manage user submissions</p>
            {dataError && (
              <div className="mt-2 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                <p className="text-sm text-destructive">Error loading data: {dataError}</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={loadData}
                  className="mt-2"
                >
                  Retry
                </Button>
              </div>
            )}
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <Lock className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Mock Interview Bookings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Mock Interview Bookings ({bookings.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {bookings.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">No mock interview bookings yet.</p>
                  </div>
                ) : (
                  bookings.map((booking) => (
                  <div key={booking.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">{booking.userName}</h3>
                        <p className="text-sm text-muted-foreground">{booking.userEmail}</p>
                      </div>
                      <Badge variant={
                        booking.status === 'pending' ? 'secondary' : 
                        booking.status === 'confirmed' ? 'default' :
                        booking.status === 'completed' ? 'default' : 'destructive'
                      }>
                        {booking.status === 'pending' && <Clock className="h-3 w-3 mr-1" />}
                        {booking.status === 'confirmed' && <CheckCircle className="h-3 w-3 mr-1" />}
                        {booking.status === 'completed' && <CheckCircle className="h-3 w-3 mr-1" />}
                        {booking.status === 'cancelled' && <XCircle className="h-3 w-3 mr-1" />}
                        {booking.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mb-3">
                      <p>Date: {booking.preferredDate instanceof Date ? booking.preferredDate.toLocaleDateString() : String(booking.preferredDate)}</p>
                      <p>Time: {booking.preferredTime}</p>
                      <p>Industry: {booking.industry}</p>
                      <p>Position: {booking.position}</p>
                    </div>
                    {booking.paymentScreenshot && (
                      <div className="flex gap-2 mb-3">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => viewBase64File(booking.paymentScreenshot)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View Screenshot
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadBase64File(booking.paymentScreenshot, `payment_${booking.id}.png`)}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    )}
                    
                    {/* Status Update Buttons */}
                    <div className="flex gap-2 flex-wrap">
                      {booking.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            variant="default"
                            onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                            disabled={updatingStatus === booking.id}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            {updatingStatus === booking.id ? 'Updating...' : 'Confirm'}
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                            disabled={updatingStatus === booking.id}
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            {updatingStatus === booking.id ? 'Updating...' : 'Cancel'}
                          </Button>
                        </>
                      )}
                      
                      {booking.status === 'confirmed' && (
                        <Button
                          size="sm"
                          variant="default"
                          onClick={() => updateBookingStatus(booking.id, 'completed')}
                          disabled={updatingStatus === booking.id}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          {updatingStatus === booking.id ? 'Updating...' : 'Mark Completed'}
                        </Button>
                      )}
                      
                      {(booking.status === 'cancelled' || booking.status === 'completed') && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateBookingStatus(booking.id, 'pending')}
                          disabled={updatingStatus === booking.id}
                        >
                          <Clock className="h-4 w-4 mr-1" />
                          {updatingStatus === booking.id ? 'Updating...' : 'Reset to Pending'}
                        </Button>
                      )}
                    </div>
                  </div>
                ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Resume Submissions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Resume Help Requests ({resumes.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {resumes.length === 0 ? (
                  <div className="text-center py-8">
                    <Image className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">No resume submissions yet.</p>
                  </div>
                ) : (
                  resumes.map((resume) => (
                  <div key={resume.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">{resume.name}</h3>
                        <p className="text-sm text-muted-foreground">{resume.email}</p>
                      </div>
                      <Badge variant="default">
                        Resume Help
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mb-3">
                      <p>University: {resume.university || 'Not specified'}</p>
                      <p>Degree: {resume.degreeAndBranch || 'Not specified'}</p>
                      <p>Resume Status: {resume.hasExistingResume === 'yes-improvement' ? 'Needs Improvement' : 'Fresh Resume Needed'}</p>
                      <p>Style: {resume.preferredResumeStyle || 'Not specified'}</p>
                    </div>
                    {resume.resumeFileUrl && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => viewBase64File(resume.resumeFileUrl)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Download Resume
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => downloadBase64File(resume.resumeFileUrl, `resume_${resume.id}.pdf`)}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    )}
                  </div>
                ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
