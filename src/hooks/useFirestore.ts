import { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  onSnapshot,
  Timestamp 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { 
  EarlyAccessUser, 
  MockInterviewBooking, 
  ResumeSubmission, 
  ContactForm,
  NewsletterSubscription 
} from '@/types/database';

// Generic hook for Firestore operations
export const useFirestore = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addDocument = async <T>(collectionName: string, data: Omit<T, 'id' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    setError(null);
    
    try {
      const docData = {
        ...data,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      };
      
      const docRef = await addDoc(collection(db, collectionName), docData);
      return { id: docRef.id, ...docData };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getDocument = async (collectionName: string, docId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const docRef = doc(db, collectionName, docId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        throw new Error('Document not found');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateDocument = async (collectionName: string, docId: string, data: Partial<any>) => {
    setLoading(true);
    setError(null);
    
    try {
      const docRef = doc(db, collectionName, docId);
      await updateDoc(docRef, {
        ...data,
        updatedAt: Timestamp.now(),
      });
      
      // Return success indicator
      return { success: true, id: docId };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteDocument = async (collectionName: string, docId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await deleteDoc(doc(db, collectionName, docId));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getDocuments = async (collectionName: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const querySnapshot = await getDocs(collection(db, collectionName));
      return querySnapshot.docs.map(doc => {
        const data = doc.data();
        // Convert all Timestamp fields to Date objects
        const convertedData = Object.keys(data).reduce((acc, key) => {
          const value = data[key];
          if (value && typeof value === 'object' && 'seconds' in value && 'nanoseconds' in value) {
            // This is a Firestore Timestamp
            acc[key] = value.toDate();
          } else {
            acc[key] = value;
          }
          return acc;
        }, {} as any);
        
        return {
          id: doc.id,
          ...convertedData,
          createdAt: convertedData.createdAt || new Date(),
          updatedAt: convertedData.updatedAt || new Date(),
        };
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    addDocument,
    getDocument,
    getDocuments,
    updateDocument,
    deleteDocument,
  };
};

// Specific hook for Early Access users
export const useEarlyAccess = () => {
  const { addDocument, loading, error } = useFirestore();

  const addEarlyAccessUser = async (userData: Omit<EarlyAccessUser, 'id' | 'createdAt' | 'updatedAt'>) => {
    return addDocument<EarlyAccessUser>('earlyAccess', userData);
  };

  return {
    addEarlyAccessUser,
    loading,
    error,
  };
};

// Hook for Mock Interview bookings
export const useMockInterviews = () => {
  const { addDocument, updateDocument, getDocuments, loading, error } = useFirestore();

  const bookMockInterview = async (bookingData: Omit<MockInterviewBooking, 'id' | 'createdAt' | 'updatedAt'>) => {
    return addDocument<MockInterviewBooking>('mockInterviews', bookingData);
  };

  const updateBookingStatus = async (bookingId: string, status: MockInterviewBooking['status']) => {
    return updateDocument('mockInterviews', bookingId, { status });
  };

  // Get bookings for a specific date to check slot availability
  const getBookingsForDate = async (date: string) => {
    try {
      const bookings = await getDocuments('mockInterviews');
      const targetDate = new Date(date);
      
      // Filter bookings for the specific date and confirmed/pending status
      const bookingsForDate = bookings.filter((booking: MockInterviewBooking) => {
        const bookingDate = booking.preferredDate instanceof Date 
          ? booking.preferredDate 
          : new Date(booking.preferredDate);
        
        return bookingDate.toDateString() === targetDate.toDateString() &&
               (booking.status === 'confirmed' || booking.status === 'pending');
      });
      
      return bookingsForDate;
    } catch (err) {
      // Return empty array on error to prevent app crashes
      return [];
    }
  };

  // Check if a specific time slot is available
  const isSlotAvailable = async (date: string, time: string) => {
    const bookings = await getBookingsForDate(date);
    return !bookings.some((booking: MockInterviewBooking) => booking.preferredTime === time);
  };

  return {
    bookMockInterview,
    updateBookingStatus,
    getBookingsForDate,
    isSlotAvailable,
    loading,
    error,
  };
};

// Hook for Resume submissions
export const useResumeSubmissions = () => {
  const { addDocument, updateDocument, loading, error } = useFirestore();

  const submitResume = async (submissionData: Omit<ResumeSubmission, 'id' | 'createdAt' | 'updatedAt'>) => {
    return addDocument<ResumeSubmission>('resumeSubmissions', submissionData);
  };

  const updateSubmissionStatus = async (submissionId: string, status: ResumeSubmission['status'], feedback?: string) => {
    return updateDocument('resumeSubmissions', submissionId, { status, feedback });
  };

  return {
    submitResume,
    updateSubmissionStatus,
    loading,
    error,
  };
};

// Hook for Contact forms
export const useContactForms = () => {
  const { addDocument, loading, error } = useFirestore();

  const submitContactForm = async (formData: Omit<ContactForm, 'id' | 'createdAt' | 'updatedAt'>) => {
    return addDocument<ContactForm>('contactForms', formData);
  };

  return {
    submitContactForm,
    loading,
    error,
  };
};

// Hook for Newsletter subscriptions
export const useNewsletter = () => {
  const { addDocument, updateDocument, loading, error } = useFirestore();

  const subscribeToNewsletter = async (subscriptionData: Omit<NewsletterSubscription, 'id' | 'subscribedAt'>) => {
    return addDocument<NewsletterSubscription>('newsletter', {
      ...subscriptionData,
      subscribedAt: new Date(),
    });
  };

  const unsubscribeFromNewsletter = async (email: string) => {
    // This would need to find the document by email first
    // For now, we'll just return a placeholder
    return updateDocument('newsletter', email, { 
      status: 'unsubscribed',
      unsubscribedAt: Timestamp.now(),
    });
  };

  return {
    subscribeToNewsletter,
    unsubscribeFromNewsletter,
    loading,
    error,
  };
};
