import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import {
  BookOpen,
  Calendar,
  GraduationCap,
  TrendingUp,
  FileText,
  Edit3,
  LayoutDashboard,
  Upload,
  X,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Tag,
  Search,
  Filter,
  Calendar as CalendarIcon,
  User,
  StickyNote,
  Pin,
  Edit2,
  Trash2,
  Plus,
  Clock,
  Library,
  DollarSign,
  CheckCircle,
  AlertCircle,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';

interface Grade {
  subject: string;
  grade: string;
  percentage: number;
  status: 'excellent' | 'good' | 'average' | 'needs-improvement';
}

interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: Date;
  status: 'pending' | 'submitted' | 'graded';
  grade?: string;
}

interface EnrollmentRequest {
  id: string;
  course: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: Date;
}

interface BlogNote {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  mood: 'happy' | 'neutral' | 'thoughtful' | 'excited' | 'stressed';
  likes: number;
  isBookmarked: boolean;
}

interface PersonalNote {
  id: string;
  title: string;
  content: string;
  subject: string;
  createdAt: Date;
  updatedAt: Date;
  isPinned: boolean;
}

interface StudentDashboardProps {
  viewAsParent?: boolean;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ viewAsParent = false }) => {
  const { user } = useAuth() || {};
  const [studentData, setStudentData] = useState<any>(null);
  const { childId } = useParams<{ childId: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedTab, setSelectedTab] = useState<'overview' | 'grades' | 'assignments' | 'enrollment' | 'notes'>('overview');
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [submissionText, setSubmissionText] = useState('');
  const [submissionFile, setSubmissionFile] = useState<File | null>(null);

  // Blog Notes State
  const [blogNotes, setBlogNotes] = useState<BlogNote[]>([
    {
      id: '1',
      title: 'My First Week at School',
      content: 'Today marks the end of my first week at this amazing school. The teachers are incredibly supportive, and I\'ve already made some great friends. Math class is challenging but I\'m excited to learn calculus this semester. Looking forward to joining the debate club next week!',
      tags: ['school', 'first-week', 'excitement', 'friends'],
      createdAt: new Date('2024-09-01'),
      updatedAt: new Date('2024-09-01'),
      mood: 'excited',
      likes: 12,
      isBookmarked: true
    },
    {
      id: '2',
      title: 'Physics Lab Experiment',
      content: 'Conducted an amazing experiment on electromagnetic induction today. The way the magnetic field created electricity was mind-blowing! Dr. Johnson explained the concepts so clearly. I think I want to pursue engineering after seeing how physics applies to real-world problems.',
      tags: ['physics', 'lab', 'science', 'career'],
      createdAt: new Date('2024-09-03'),
      updatedAt: new Date('2024-09-03'),
      mood: 'thoughtful',
      likes: 8,
      isBookmarked: false
    },
    {
      id: '3',
      title: 'Preparing for Math Test',
      content: 'Big calculus test coming up next week. Been studying derivatives and integrals. The concepts are starting to click, but I need more practice with word problems. Planning to join the study group tomorrow.',
      tags: ['math', 'test', 'study', 'calculus'],
      createdAt: new Date('2024-09-05'),
      updatedAt: new Date('2024-09-05'),
      mood: 'stressed',
      likes: 5,
      isBookmarked: true
    }
  ]);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [editingNote, setEditingNote] = useState<BlogNote | null>(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteTags, setNoteTags] = useState('');
  const [noteMood, setNoteMood] = useState<BlogNote['mood']>('neutral');
  const [noteSearchTerm, setNoteSearchTerm] = useState('');
  const [selectedMoodFilter, setSelectedMoodFilter] = useState<string>('all');
  const [notesSubTab, setNotesSubTab] = useState<'blog' | 'personal'>('blog');

  // Personal Notes State
  const [personalNotes, setPersonalNotes] = useState<PersonalNote[]>([
    {
      id: '1',
      title: 'Math Formula Notes',
      content: 'Quadratic formula: x = (-b ± √(b²-4ac)) / 2a\nRemember to check discriminant first!',
      subject: 'Mathematics',
      createdAt: new Date('2024-09-02'),
      updatedAt: new Date('2024-09-02'),
      isPinned: true
    },
    {
      id: '2',
      title: 'Physics Lab Safety',
      content: 'Always wear safety goggles\nCheck equipment before use\nReport any accidents immediately',
      subject: 'Physics',
      createdAt: new Date('2024-09-04'),
      updatedAt: new Date('2024-09-04'),
      isPinned: false
    }
  ]);
  const [showPersonalNoteModal, setShowPersonalNoteModal] = useState(false);
  const [editingPersonalNote, setEditingPersonalNote] = useState<PersonalNote | null>(null);
  const [personalNoteTitle, setPersonalNoteTitle] = useState('');
  const [personalNoteContent, setPersonalNoteContent] = useState('');
  const [personalNoteSubject, setPersonalNoteSubject] = useState('');
  const [personalNoteSearchTerm, setPersonalNoteSearchTerm] = useState('');

  // Handle URL parameters for tab selection
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['overview', 'grades', 'assignments', 'enrollment', 'notes'].includes(tabParam)) {
      setSelectedTab(tabParam as 'overview' | 'grades' | 'assignments' | 'enrollment' | 'notes');
    }
  }, [searchParams]);

  useEffect(() => {
    if (viewAsParent && childId) {
      // Fetch student data based on childId when in parent view mode
      const fetchStudentData = async () => {
        try {
          // In a real app, you would fetch this data from your API
          const response = await fetch(`/api/students/${childId}`);
          if (response.ok) {
            const data = await response.json();
            setStudentData(data);
          } else {
            console.error('Failed to fetch student data');
            navigate('/dashboard'); // Redirect to parent dashboard if student not found
          }
        } catch (error) {
          console.error('Error fetching student data:', error);
          navigate('/dashboard');
        }
      };

      fetchStudentData();
    }
  }, [viewAsParent, childId, navigate]);

  // Use student data based on view mode
  const student = viewAsParent && studentData ? {
    name: studentData.name || 'Student Name',
    grade: studentData.grade || 'N/A',
    gpa: studentData.gpa || 'N/A',
    attendance: studentData.attendance || 'N/A',
    nextClass: studentData.nextClass || 'No upcoming classes',
    nextClassTime: studentData.nextClassTime || '',
    assignmentsDue: studentData.assignmentsDue || 0,
    messages: studentData.messages || 0,
    profilePicture: studentData.profilePicture || 'https://randomuser.me/api/portraits/lego/5.jpg',
  } : {
    name: user?.name || 'Student Name',
    grade: '10th Grade',
    gpa: '3.8',
    attendance: '95%',
    nextClass: 'Mathematics',
    nextClassTime: '10:00 AM',
    assignmentsDue: 2,
    messages: 3,
    profilePicture: 'https://randomuser.me/api/portraits/lego/5.jpg',
  };

  // Mock data
  const grades: Grade[] = [
    { subject: 'Mathematics', grade: 'A', percentage: 92, status: 'excellent' },
    { subject: 'Physics', grade: 'B+', percentage: 87, status: 'good' },
    { subject: 'Chemistry', grade: 'A-', percentage: 90, status: 'excellent' },
    { subject: 'English', grade: 'B', percentage: 83, status: 'good' },
    { subject: 'History', grade: 'C+', percentage: 76, status: 'average' },
  ];

  const assignments: Assignment[] = [
    {
      id: '1',
      title: 'Calculus Problem Set 5',
      subject: 'Mathematics',
      dueDate: new Date('2024-09-15'),
      status: 'pending',
    },
    {
      id: '2',
      title: 'Physics Lab Report',
      subject: 'Physics',
      dueDate: new Date('2024-09-20'),
      status: 'submitted',
    },
    {
      id: '3',
      title: 'Shakespeare Essay',
      subject: 'English',
      dueDate: new Date('2024-09-10'),
      status: 'graded',
      grade: 'B+',
    },
  ];

  const enrollmentRequests: EnrollmentRequest[] = [
    {
      id: '1',
      course: 'Advanced Computer Science',
      status: 'pending',
      submittedAt: new Date('2024-09-01'),
    },
    {
      id: '2',
      course: 'Art History',
      status: 'approved',
      submittedAt: new Date('2024-08-28'),
    },
    {
      id: '3',
      course: 'Advanced Physics',
      status: 'rejected',
      submittedAt: new Date('2024-08-25'),
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-success';
      case 'good': return 'bg-primary';
      case 'average': return 'bg-warning';
      case 'needs-improvement': return 'bg-destructive';
      case 'approved': return 'bg-success';
      case 'pending': return 'bg-warning';
      case 'rejected': return 'bg-destructive';
      case 'submitted': return 'bg-primary';
      case 'graded': return 'bg-success';
      default: return 'bg-muted';
    }
  };

  const handleSubmitAssignment = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setShowSubmissionModal(true);
  };

  const submitAssignment = () => {
    if (!submissionText.trim() && !submissionFile) {
      toast.error('Please provide either text submission or upload a file');
      return;
    }

    // Update assignment status to submitted
    const updatedAssignments = assignments.map(a => 
      a.id === selectedAssignment?.id 
        ? { ...a, status: 'submitted' as const }
        : a
    );
    
    toast.success('Assignment submitted successfully!');
    setShowSubmissionModal(false);
    setSelectedAssignment(null);
    setSubmissionText('');
    setSubmissionFile(null);
  };

  const handleEnrollmentRequest = () => {
    navigate('/dashboard/enrollment');
  };

  // Blog Notes Functions
  const handleCreateNote = () => {
    setEditingNote(null);
    setNoteTitle('');
    setNoteContent('');
    setNoteTags('');
    setNoteMood('neutral');
    setShowNoteModal(true);
  };

  const handleEditNote = (note: BlogNote) => {
    setEditingNote(note);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setNoteTags(note.tags.join(', '));
    setNoteMood(note.mood);
    setShowNoteModal(true);
  };

  const handleSaveNote = () => {
    if (!noteTitle.trim() || !noteContent.trim()) {
      toast.error('Please provide both title and content');
      return;
    }

    const tags = noteTags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    const now = new Date();

    if (editingNote) {
      setBlogNotes(prev => prev.map(note => 
        note.id === editingNote.id 
          ? { ...note, title: noteTitle, content: noteContent, tags, mood: noteMood, updatedAt: now }
          : note
      ));
      toast.success('Note updated successfully!');
    } else {
      const newNote: BlogNote = {
        id: Date.now().toString(),
        title: noteTitle,
        content: noteContent,
        tags,
        createdAt: now,
        updatedAt: now,
        mood: noteMood,
        likes: 0,
        isBookmarked: false
      };
      setBlogNotes(prev => [newNote, ...prev]);
      toast.success('Note created successfully!');
    }

    setShowNoteModal(false);
  };

  const toggleBookmark = (noteId: string) => {
    setBlogNotes(prev => prev.map(note => 
      note.id === noteId ? { ...note, isBookmarked: !note.isBookmarked } : note
    ));
  };

  const toggleLike = (noteId: string) => {
    setBlogNotes(prev => prev.map(note => 
      note.id === noteId ? { ...note, likes: note.likes + 1 } : note
    ));
  };

  const getMoodEmoji = (mood: BlogNote['mood']) => {
    switch (mood) {
      case 'happy': return '😊';
      case 'excited': return '🎉';
      case 'thoughtful': return '🤔';
      case 'stressed': return '😰';
      default: return '😐';
    }
  };

  const getMoodColor = (mood: BlogNote['mood']) => {
    switch (mood) {
      case 'happy': return 'text-yellow-500';
      case 'excited': return 'text-purple-500';
      case 'thoughtful': return 'text-blue-500';
      case 'stressed': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };


  const filteredBlogNotes = blogNotes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(noteSearchTerm.toLowerCase()) ||
                         note.content.toLowerCase().includes(noteSearchTerm.toLowerCase()) ||
                         note.tags.some(tag => tag.toLowerCase().includes(noteSearchTerm.toLowerCase()));
    const matchesMood = selectedMoodFilter === 'all' || note.mood === selectedMoodFilter;
    return matchesSearch && matchesMood;
  });

  // Personal Notes Functions
  const createPersonalNote = () => {
    if (!personalNoteTitle.trim()) {
      toast.error('Please enter a note title');
      return;
    }

    const newNote: PersonalNote = {
      id: Date.now().toString(),
      title: personalNoteTitle.trim(),
      content: personalNoteContent.trim(),
      subject: personalNoteSubject.trim() || 'General',
      createdAt: new Date(),
      updatedAt: new Date(),
      isPinned: false
    };

    setPersonalNotes([newNote, ...personalNotes]);
    setPersonalNoteTitle('');
    setPersonalNoteContent('');
    setPersonalNoteSubject('');
    setShowPersonalNoteModal(false);
    toast.success('Personal note created successfully!');
  };

  const updatePersonalNote = () => {
    if (!editingPersonalNote || !personalNoteTitle.trim()) {
      toast.error('Please enter a note title');
      return;
    }

    const updatedNotes = personalNotes.map(note =>
      note.id === editingPersonalNote.id
        ? {
            ...note,
            title: personalNoteTitle.trim(),
            content: personalNoteContent.trim(),
            subject: personalNoteSubject.trim() || 'General',
            updatedAt: new Date()
          }
        : note
    );

    setPersonalNotes(updatedNotes);
    setEditingPersonalNote(null);
    setPersonalNoteTitle('');
    setPersonalNoteContent('');
    setPersonalNoteSubject('');
    toast.success('Personal note updated successfully!');
  };

  const deletePersonalNote = (noteId: string) => {
    setPersonalNotes(personalNotes.filter(note => note.id !== noteId));
    toast.success('Personal note deleted successfully!');
  };

  const togglePinPersonalNote = (noteId: string) => {
    const updatedNotes = personalNotes.map(note =>
      note.id === noteId ? { ...note, isPinned: !note.isPinned } : note
    );
    setPersonalNotes(updatedNotes);
  };

  const startEditPersonalNote = (note: PersonalNote) => {
    setEditingPersonalNote(note);
    setPersonalNoteTitle(note.title);
    setPersonalNoteContent(note.content);
    setPersonalNoteSubject(note.subject);
    setShowPersonalNoteModal(true);
  };

  const filteredPersonalNotes = personalNotes.filter(note =>
    note.title.toLowerCase().includes(personalNoteSearchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(personalNoteSearchTerm.toLowerCase()) ||
    note.subject.toLowerCase().includes(personalNoteSearchTerm.toLowerCase())
  ).sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });

  const overallGPA = grades.reduce((acc, grade) => acc + grade.percentage, 0) / grades.length;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'grades', label: 'Grades', icon: TrendingUp },
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'enrollment', label: 'Enrollment', icon: BookOpen },
    { id: 'notes', label: 'My Blog', icon: Edit3 },
  ];

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-success" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Overall GPA</p>
                <p className="text-2xl font-bold">{(overallGPA / 100 * 4).toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-primary" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Pending Assignments</p>
                <p className="text-2xl font-bold">{assignments.filter(a => a.status === 'pending').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Library className="h-8 w-8 text-librarian" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Library Books</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-financial" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Fee Status</p>
                <Badge variant="outline" className="text-success border-success">Paid</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-border">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as any)}
                className={`
                  flex items-center py-2 px-1 border-b-2 font-medium text-sm transition-colors
                  ${selectedTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                  }
                `}
              >
                <Icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {selectedTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Grades */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Recent Grades
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {grades.slice(0, 3).map((grade, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium">{grade.subject}</p>
                        <div className="flex items-center mt-1">
                          <Progress value={grade.percentage} className="flex-1 mr-3" />
                          <span className="text-sm text-muted-foreground">{grade.percentage}%</span>
                        </div>
                      </div>
                      <Badge className={`ml-4 ${getStatusColor(grade.status)} text-white`}>
                        {grade.grade}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Assignments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Upcoming Assignments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {assignments.filter(a => a.status === 'pending').map((assignment) => (
                    <div key={assignment.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium">{assignment.title}</p>
                        <p className="text-sm text-muted-foreground">{assignment.subject}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          Due: {assignment.dueDate.toLocaleDateString()}
                        </p>
                        <Badge variant="outline" className="text-warning border-warning">
                          Pending
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {selectedTab === 'grades' && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>All Grades</CardTitle>
                  <CardDescription>Your academic performance across all subjects</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {grades.map((grade, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{grade.subject}</h4>
                      <div className="flex items-center mt-2">
                        <Progress value={grade.percentage} className="flex-1 mr-4" />
                        <span className="text-sm text-muted-foreground w-12">{grade.percentage}%</span>
                      </div>
                    </div>
                    <div className="ml-6 text-right">
                      <Badge className={`${getStatusColor(grade.status)} text-white text-lg px-3 py-1`}>
                        {grade.grade}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1 capitalize">
                        {grade.status.replace('-', ' ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {selectedTab === 'assignments' && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Assignments</CardTitle>
                  <CardDescription>Track your assignments and submissions</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assignments.map((assignment) => (
                  <div key={assignment.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{assignment.title}</h4>
                      <p className="text-sm text-muted-foreground">{assignment.subject}</p>
                      <p className="text-sm text-muted-foreground">
                        Due: {assignment.dueDate.toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      {assignment.status === 'pending' && (
                        <Button 
                          size="sm" 
                          onClick={() => handleSubmitAssignment(assignment)}
                          className="bg-primary hover:bg-primary-dark"
                        >
                          <Upload className="w-4 h-4 mr-1" />
                          Add Submission
                        </Button>
                      )}
                      {assignment.grade && (
                        <Badge className="bg-success text-white">
                          Grade: {assignment.grade}
                        </Badge>
                      )}
                      <Badge 
                        variant="outline" 
                        className={`${getStatusColor(assignment.status)} text-white border-none`}
                      >
                        {assignment.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                        {assignment.status === 'submitted' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {assignment.status === 'graded' && <GraduationCap className="w-3 h-3 mr-1" />}
                        {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {selectedTab === 'enrollment' && (
          <Card>
            <CardHeader>
              <CardTitle>Course Enrollment</CardTitle>
              <CardDescription>Manage your course enrollment requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button 
                  className="w-full bg-primary hover:bg-primary-dark" 
                  onClick={handleEnrollmentRequest}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Request New Course Enrollment
                </Button>
                
                <div className="space-y-3">
                  {enrollmentRequests.map((request) => (
                    <div key={request.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-semibold">{request.course}</h4>
                        <p className="text-sm text-muted-foreground">
                          Submitted: {request.submittedAt.toLocaleDateString()}
                        </p>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`${getStatusColor(request.status)} text-white border-none`}
                      >
                        {request.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                        {request.status === 'approved' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {request.status === 'rejected' && <AlertCircle className="w-3 h-3 mr-1" />}
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedTab === 'notes' && (
          <div className="space-y-6">
            {/* Notes Sub-Navigation */}
            <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
              <Button
                variant={notesSubTab === 'blog' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setNotesSubTab('blog')}
                className="flex items-center gap-2"
              >
                <Edit3 className="w-4 h-4" />
                Personal Blog
              </Button>
              <Button
                variant={notesSubTab === 'personal' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setNotesSubTab('personal')}
                className="flex items-center gap-2"
              >
                <StickyNote className="w-4 h-4" />
                Study Notes
              </Button>
            </div>

            {/* Blog Section */}
            {notesSubTab === 'blog' && (
              <div className="space-y-6">
                {/* Blog Header */}
                <div className="glass-card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        My Personal Blog
                      </h2>
                      <p className="text-muted-foreground">Share your thoughts, experiences, and reflections</p>
                    </div>
                    <Button 
                      onClick={handleCreateNote}
                      className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                    >
                      <Edit3 className="w-4 h-4 mr-2" />
                      Write New Post
                    </Button>
                  </div>
              
              {/* Search and Filter */}
              <div className="flex gap-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Search your posts..."
                    value={noteSearchTerm}
                    onChange={(e) => setNoteSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select 
                  value={selectedMoodFilter}
                  onChange={(e) => setSelectedMoodFilter(e.target.value)}
                  className="px-3 py-2 border border-input rounded-md bg-background text-foreground"
                >
                  <option value="all">All Moods</option>
                  <option value="happy">😊 Happy</option>
                  <option value="excited">🎉 Excited</option>
                  <option value="thoughtful">🤔 Thoughtful</option>
                  <option value="stressed">😰 Stressed</option>
                  <option value="neutral">😐 Neutral</option>
                </select>
              </div>
            </div>

            {/* Blog Posts */}
            <div className="space-y-6">
              {filteredBlogNotes.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <Edit3 className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <h3 className="text-lg font-semibold mb-2">No posts yet</h3>
                    <p className="text-muted-foreground mb-4">
                      {noteSearchTerm || selectedMoodFilter !== 'all' 
                        ? 'No posts match your search criteria'
                        : 'Start your blogging journey by writing your first post!'}
                    </p>
                    <Button onClick={handleCreateNote} variant="outline">
                      <Edit3 className="w-4 h-4 mr-2" />
                      Write Your First Post
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                filteredBlogNotes.map((note) => (
                  <Card key={note.id} className="glass-card hover:shadow-xl transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`text-2xl ${getMoodColor(note.mood)}`}>
                              {getMoodEmoji(note.mood)}
                            </span>
                            <CardTitle className="text-xl">{note.title}</CardTitle>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <CalendarIcon className="w-3 h-3" />
                              {note.createdAt.toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              You
                            </div>
                            {note.updatedAt > note.createdAt && (
                              <span className="text-xs bg-accent/20 px-2 py-1 rounded">Updated</span>
                            )}
                          </div>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEditNote(note)}
                        >
                          <Edit3 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground leading-relaxed mb-4">
                        {note.content}
                      </p>
                      
                      {/* Tags */}
                      {note.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {note.tags.map((tag, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              <Tag className="w-3 h-3 mr-1" />
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                      
                      {/* Actions */}
                      <div className="flex items-center justify-between pt-3 border-t border-border/50">
                        <div className="flex items-center gap-4">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => toggleLike(note.id)}
                            className="text-muted-foreground hover:text-red-500"
                          >
                            <Heart className="w-4 h-4 mr-1" />
                            {note.likes}
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-muted-foreground hover:text-blue-500"
                          >
                            <MessageCircle className="w-4 h-4 mr-1" />
                            Comment
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="text-muted-foreground hover:text-green-500"
                          >
                            <Share2 className="w-4 h-4 mr-1" />
                            Share
                          </Button>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => toggleBookmark(note.id)}
                          className={note.isBookmarked ? 'text-yellow-500' : 'text-muted-foreground hover:text-yellow-500'}
                        >
                          <Bookmark className={`w-4 h-4 ${note.isBookmarked ? 'fill-current' : ''}`} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
              </div>
            )}

            {/* Personal Notes Section */}
            {notesSubTab === 'personal' && (
              <div className="space-y-6">
                {/* Personal Notes Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Study Notes</h2>
                    <p className="text-muted-foreground">Organize your academic notes and study materials</p>
                  </div>
                  <Button 
                    onClick={() => setShowPersonalNoteModal(true)}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Note
                  </Button>
                </div>

                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Search your notes..."
                    value={personalNoteSearchTerm}
                    onChange={(e) => setPersonalNoteSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Personal Notes Grid */}
                {filteredPersonalNotes.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <StickyNote className="w-12 h-12 text-muted-foreground/50 mb-4" />
                      <h3 className="text-lg font-semibold mb-2">
                        {personalNotes.length === 0 ? 'No notes yet' : 'No matching notes'}
                      </h3>
                      <p className="text-muted-foreground text-center max-w-md">
                        {personalNotes.length === 0 
                          ? 'Create your first study note to get started organizing your academic materials.'
                          : 'Try adjusting your search terms to find what you\'re looking for.'}
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredPersonalNotes.map((note) => (
                      <Card key={note.id} className="hover:shadow-md transition-shadow relative">
                        {note.isPinned && (
                          <Pin className="absolute top-2 right-2 w-4 h-4 text-yellow-500 fill-current" />
                        )}
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <CardTitle className="text-lg truncate">{note.title}</CardTitle>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge variant="secondary" className="text-xs">
                                  {note.subject}
                                </Badge>
                                <div className="flex items-center text-xs text-muted-foreground">
                                  <Clock className="w-3 h-3 mr-1" />
                                  {note.updatedAt.toLocaleDateString()}
                                </div>
                              </div>
                            </div>
                            <div className="flex space-x-1 ml-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0"
                                onClick={() => togglePinPersonalNote(note.id)}
                              >
                                <Pin className={`w-3 h-3 ${note.isPinned ? 'text-yellow-500 fill-current' : 'text-muted-foreground'}`} />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0"
                                onClick={() => startEditPersonalNote(note)}
                              >
                                <Edit2 className="w-3 h-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 text-destructive"
                                onClick={() => deletePersonalNote(note.id)}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>
                        {note.content && (
                          <CardContent>
                            <p className="text-sm text-muted-foreground whitespace-pre-wrap line-clamp-4">
                              {note.content}
                            </p>
                          </CardContent>
                        )}
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Assignment Submission Modal */}
      {showSubmissionModal && selectedAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Submit Assignment</CardTitle>
              <CardDescription>{selectedAssignment.title} - {selectedAssignment.subject}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Assignment Text</label>
                <Textarea 
                  placeholder="Enter your assignment text here..."
                  value={submissionText}
                  onChange={(e) => setSubmissionText(e.target.value)}
                  className="mt-1"
                  rows={4}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Upload File (Optional)</label>
                <Input 
                  type="file"
                  onChange={(e) => setSubmissionFile(e.target.files?.[0] || null)}
                  className="mt-1"
                  accept=".pdf,.doc,.docx,.txt,.jpg,.png"
                />
                {submissionFile && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Selected: {submissionFile.name}
                  </p>
                )}
              </div>
              <div className="flex gap-2 justify-end">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowSubmissionModal(false);
                    setSelectedAssignment(null);
                    setSubmissionText('');
                    setSubmissionFile(null);
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={submitAssignment}
                  className="bg-primary hover:bg-primary-dark"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Assignment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Blog Note Modal */}
      {showNoteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>{editingNote ? 'Edit Post' : 'Write New Post'}</CardTitle>
              <CardDescription>Share your thoughts and experiences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Post Title *</label>
                <Input 
                  placeholder="Give your post a catchy title..."
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  className="mt-1"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Mood</label>
                  <select 
                    value={noteMood}
                    onChange={(e) => setNoteMood(e.target.value as BlogNote['mood'])}
                    className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-foreground"
                  >
                    <option value="happy">😊 Happy</option>
                    <option value="excited">🎉 Excited</option>
                    <option value="thoughtful">🤔 Thoughtful</option>
                    <option value="stressed">😰 Stressed</option>
                    <option value="neutral">😐 Neutral</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Tags</label>
                  <Input 
                    placeholder="school, study, friends (comma separated)"
                    value={noteTags}
                    onChange={(e) => setNoteTags(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium">Content *</label>
                <Textarea 
                  placeholder="What's on your mind? Share your thoughts, experiences, or reflections..."
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  className="mt-1"
                  rows={8}
                />
              </div>
              
              <div className="flex gap-2 justify-end">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowNoteModal(false);
                    setEditingNote(null);
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleSaveNote}
                  className="bg-gradient-to-r from-primary to-primary/80"
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  {editingNote ? 'Update Post' : 'Publish Post'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Personal Notes Modal */}
      {showPersonalNoteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>{editingPersonalNote ? 'Edit Note' : 'Create New Note'}</CardTitle>
              <CardDescription>
                {editingPersonalNote ? 'Update your study note' : 'Add a new study note to your collection'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title *</label>
                <Input
                  placeholder="Enter note title"
                  value={personalNoteTitle}
                  onChange={(e) => setPersonalNoteTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Subject</label>
                <Input
                  placeholder="e.g., Mathematics, Physics"
                  value={personalNoteSubject}
                  onChange={(e) => setPersonalNoteSubject(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Content</label>
                <Textarea
                  placeholder="Enter your note content..."
                  rows={6}
                  value={personalNoteContent}
                  onChange={(e) => setPersonalNoteContent(e.target.value)}
                />
              </div>
            </CardContent>
            <div className="flex justify-end gap-2 p-6 pt-0">
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowPersonalNoteModal(false);
                  setEditingPersonalNote(null);
                  setPersonalNoteTitle('');
                  setPersonalNoteContent('');
                  setPersonalNoteSubject('');
                }}
              >
                Cancel
              </Button>
              <Button 
                onClick={editingPersonalNote ? updatePersonalNote : createPersonalNote}
                className="bg-gradient-to-r from-blue-500 to-blue-600"
              >
                <StickyNote className="w-4 h-4 mr-2" />
                {editingPersonalNote ? 'Update Note' : 'Create Note'}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;