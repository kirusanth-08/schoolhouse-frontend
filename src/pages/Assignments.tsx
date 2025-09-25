import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Calendar, Plus, X, FileEdit, Trash2, Upload, FileUp, Download } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { useAuth } from '@/contexts/AuthContext';

// Type definitions
interface Assignment {
  id: number;
  title: string;
  subject: string;
  dueDate: string;
  status: 'active' | 'overdue' | 'completed';
  submissions: number;
  totalStudents: number;
  description?: string;
  points?: number;
  createdAt?: string;
}

interface SubmissionFormData {
  file: File | null;
  comments: string;
}

interface CreateEditAssignmentFormProps {
  onClose: () => void;
  onAssignmentCreated: (assignment: Assignment) => void;
  onAssignmentUpdated?: (assignment: Assignment) => void;
  initialData?: Partial<Assignment>;
  isEditing?: boolean;
}

// Form component for creating/editing assignments
const CreateEditAssignmentForm: React.FC<CreateEditAssignmentFormProps> = ({ 
  onClose, 
  onAssignmentCreated, 
  onAssignmentUpdated,
  initialData = {}, 
  isEditing = false 
}) => {
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    description: '',
    dueDate: new Date().toISOString().split('T')[0],
    points: 100,
    ...initialData
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newAssignment: Assignment = {
        id: isEditing && initialData.id ? initialData.id : Math.floor(Math.random() * 1000) + 100,
        title: formData.title,
        subject: formData.subject,
        description: formData.description || '',
        dueDate: formData.dueDate,
        points: formData.points || 100,
        status: 'active',
        submissions: initialData.submissions || 0,
        totalStudents: initialData.totalStudents || 25,
        createdAt: isEditing && initialData.createdAt ? initialData.createdAt : new Date().toISOString(),
      };
      
      if (isEditing && onAssignmentUpdated) {
        onAssignmentUpdated(newAssignment);
      } else {
        onAssignmentCreated(newAssignment);
      }
      
      toast({
        title: 'Success',
        description: `Assignment ${isEditing ? 'updated' : 'created'} successfully!`,
      });
      onClose();
    } catch (error) {
      console.error('Error saving assignment:', error);
      toast({
        title: 'Error',
        description: `Failed to ${isEditing ? 'update' : 'create'} assignment. Please try again.`,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'points' ? Number(value) : value
    }));
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleOverlayClick}
    >
      <div className="bg-background p-6 rounded-lg w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {isEditing ? 'Edit' : 'Create New'} Assignment
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="title" className="block text-sm font-medium">
              Title <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              className="w-full p-2 border rounded-md"
              value={formData.title}
              onChange={handleChange}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="subject" className="block text-sm font-medium">
                Subject <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                className="w-full p-2 border rounded-md"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="dueDate" className="block text-sm font-medium">
                Due Date <span className="text-destructive">*</span>
              </label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                required
                className="w-full p-2 border rounded-md"
                value={formData.dueDate}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="description" className="block text-sm font-medium">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              className="w-full p-2 border rounded-md"
              value={formData.description || ''}
              onChange={handleChange}
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="points" className="block text-sm font-medium">
              Points
            </label>
            <input
              type="number"
              id="points"
              name="points"
              min="0"
              step="1"
              className="w-full p-2 border rounded-md"
              value={formData.points}
              onChange={handleChange}
            />
          </div>
          
          <div className="flex justify-end space-x-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {isEditing ? 'Updating...' : 'Creating...'}
                </span>
              ) : isEditing ? 'Update Assignment' : 'Create Assignment'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Assignments: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  
  // State for assignment management
  const [showForm, setShowForm] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  
  // State for submission form
  const [submittingAssignment, setSubmittingAssignment] = useState<Assignment | null>(null);
  const [submissionForm, setSubmissionForm] = useState<SubmissionFormData>({
    file: null,
    comments: ''
  });
  
  const isTeacherOrAdmin = user?.role === 'teacher' || user?.role === 'admin';
  
  // Sample assignments data
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: 1,
      title: 'Algebra Problem Set 3',
      subject: 'Mathematics',
      dueDate: '2024-01-20',
      status: 'active',
      submissions: 18,
      totalStudents: 25,
      description: 'Complete problems 1-20 on page 45',
      points: 100,
      createdAt: '2024-01-01T10:00:00Z'
    },
    {
      id: 2,
      title: 'History Essay',
      subject: 'History',
      dueDate: '2024-01-15',
      status: 'overdue',
      submissions: 22,
      totalStudents: 25,
      description: 'Write a 5-page essay on the Industrial Revolution',
      points: 150,
      createdAt: '2023-12-20T14:30:00Z'
    },
    {
      id: 3,
      title: 'Science Project',
      subject: 'Science',
      dueDate: '2024-02-01',
      status: 'active',
      submissions: 5,
      totalStudents: 25,
      description: 'Create a model of the solar system',
      points: 200,
      createdAt: '2024-01-05T09:15:00Z'
    }
  ]);

  // Handle assignment creation/update
  const handleAssignmentCreated = useCallback((assignment: Assignment) => {
    setAssignments(prev => {
      const existingIndex = prev.findIndex(a => a.id === assignment.id);
      if (existingIndex >= 0) {
        // Update existing assignment
        const updated = [...prev];
        updated[existingIndex] = assignment;
        return updated;
      } else {
        // Add new assignment
        return [assignment, ...prev];
      }
    });
    setShowForm(false);
    setEditingAssignment(null);
  }, []);

  // Handle assignment deletion
  const handleDeleteAssignment = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this assignment?')) {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        setAssignments(prev => prev.filter(a => a.id !== id));
        toast({
          title: 'Success',
          description: 'Assignment deleted successfully!',
        });
      } catch (error) {
        console.error('Error deleting assignment:', error);
        toast({
          title: 'Error',
          description: 'Failed to delete assignment. Please try again.',
          variant: 'destructive',
        });
      }
    }
  };

  // Handle file selection for submission
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSubmissionForm(prev => ({
        ...prev,
        file: e.target.files![0]
      }));
    }
  };

  // Handle submission form changes
  const handleSubmissionFormChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSubmissionForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle assignment submission
  const handleSubmitAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!submissionForm.file) {
      toast({
        title: 'Error',
        description: 'Please select a file to upload',
        variant: 'destructive',
      });
      return;
    }
    
    try {
      // In a real app, you would upload the file here
      console.log('Submitting assignment:', {
        assignmentId: submittingAssignment?.id,
        ...submissionForm,
        fileName: submissionForm.file?.name,
        fileSize: submissionForm.file?.size,
      });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: 'Success',
        description: 'Assignment submitted successfully!',
      });
      
      // Reset form and close modal
      setSubmissionForm({ file: null, comments: '' });
      setSubmittingAssignment(null);
      
      // Update the assignment to show the new submission
      if (submittingAssignment) {
        setAssignments(prev => prev.map(a => 
          a.id === submittingAssignment.id 
            ? { ...a, submissions: a.submissions + 1 } 
            : a
        ));
      }
    } catch (error) {
      console.error('Error submitting assignment:', error);
      toast({
        title: 'Error',
        description: 'Failed to submit assignment. Please try again.',
        variant: 'destructive',
      });
    }
  };

  // Get status color for badges
  const getStatusColor = (status: 'active' | 'overdue' | 'completed') => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  // Handle edit click
  const handleEditClick = (assignment: Assignment) => {
    setEditingAssignment(assignment);
    setShowForm(true);
  };

  // Handle submit button click
  const handleSubmitClick = (assignment: Assignment) => {
    setSubmittingAssignment(assignment);
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Assignments</h1>
          <p className="text-muted-foreground">
            {isTeacherOrAdmin ? 'Manage and track assignments' : 'View and submit assignments'}
          </p>
        </div>
        
        {isTeacherOrAdmin && (
          <Button onClick={() => {
            setEditingAssignment(null);
            setShowForm(true);
          }}>
            <Plus className="mr-2 h-4 w-4" />
            Create Assignment
          </Button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <FileText className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{assignments.length}</p>
                <p className="text-sm text-muted-foreground">Total Assignments</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-8 h-8 text-warning" />
              <div>
                <p className="text-2xl font-bold">
                  {assignments.filter(a => a.status === 'active').length}
                </p>
                <p className="text-sm text-muted-foreground">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <FileUp className="w-8 h-8 text-success" />
              <div>
                <p className="text-2xl font-bold">
                  {assignments.reduce((sum, a) => sum + a.submissions, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Total Submissions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Assignments List */}
      <Card>
        <CardHeader>
          <CardTitle>Assignments</CardTitle>
          <CardDescription>
            {isTeacherOrAdmin 
              ? 'Manage and track all assignments' 
              : 'View and submit your assignments'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {assignments.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-2 text-sm font-medium">No assignments</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {isTeacherOrAdmin 
                    ? 'Get started by creating a new assignment.' 
                    : 'No assignments have been created yet.'}
                </p>
                {isTeacherOrAdmin && (
                  <Button className="mt-4" onClick={() => setShowForm(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    New Assignment
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {assignments.map((assignment) => (
                  <Card 
                    key={assignment.id} 
                    className={`transition-colors ${selectedAssignment?.id === assignment.id ? 'border-primary' : ''}`}
                    onClick={() => setSelectedAssignment(assignment)}
                  >
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium">{assignment.title}</h3>
                            <Badge 
                              variant="outline" 
                              className={getStatusColor(assignment.status)}
                            >
                              {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {assignment.subject} • Due {formatDate(assignment.dueDate)}
                          </p>
                          {assignment.description && (
                            <p className="text-sm mt-2 text-muted-foreground">
                              {assignment.description}
                            </p>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {isTeacherOrAdmin ? (
                            <>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEditClick(assignment);
                                }}
                              >
                                <FileEdit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="text-destructive hover:text-destructive"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteAssignment(assignment.id);
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </>
                          ) : (
                            <Button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSubmitClick(assignment);
                              }}
                            >
                              <Upload className="mr-2 h-4 w-4" />
                              Submit
                            </Button>
                          )}
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4" />
                          <span>{assignment.points || 0} points</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span>
                            {assignment.submissions} of {assignment.totalStudents} submitted
                          </span>
                          <div className="h-2 w-20 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary" 
                              style={{ 
                                width: `${(assignment.submissions / assignment.totalStudents) * 100}%` 
                              }} 
                            />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Create/Edit Assignment Form Modal */}
      {showForm && (
        <CreateEditAssignmentForm
          onClose={() => {
            setShowForm(false);
            setEditingAssignment(null);
          }}
          onAssignmentCreated={handleAssignmentCreated}
          onAssignmentUpdated={handleAssignmentCreated}
          initialData={editingAssignment || {}}
          isEditing={!!editingAssignment}
        />
      )}

      {/* Submission Form Modal */}
      {submittingAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-background p-6 rounded-lg w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                Submit Assignment: {submittingAssignment.title}
              </h2>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => {
                  setSubmittingAssignment(null);
                  setSubmissionForm({ file: null, comments: '' });
                }}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <form onSubmit={handleSubmitAssignment} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="file" className="block text-sm font-medium">
                  Upload File <span className="text-destructive">*</span>
                </label>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:bg-accent/50">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                      <p className="mb-2 text-sm text-muted-foreground">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PDF, DOC, DOCX (MAX. 10MB)
                      </p>
                    </div>
                    <input 
                      id="file" 
                      type="file" 
                      className="hidden" 
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                    />
                  </label>
                </div>
                {submissionForm.file && (
                  <div className="mt-2 flex items-center text-sm text-muted-foreground">
                    <FileText className="mr-2 h-4 w-4 flex-shrink-0" />
                    <span className="truncate">{submissionForm.file.name}</span>
                    <span className="ml-2 text-xs">
                      ({(submissionForm.file.size / 1024).toFixed(1)} KB)
                    </span>
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="comments" className="block text-sm font-medium">
                  Comments (Optional)
                </label>
                <textarea
                  id="comments"
                  name="comments"
                  rows={3}
                  className="w-full p-2 border rounded-md"
                  placeholder="Add any additional comments..."
                  value={submissionForm.comments}
                  onChange={handleSubmissionFormChange}
                />
              </div>
              
              <div className="flex justify-end space-x-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSubmittingAssignment(null);
                    setSubmissionForm({ file: null, comments: '' });
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  Submit Assignment
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;
