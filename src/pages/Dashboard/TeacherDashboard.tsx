import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AddClassForm } from '@/components/AddClassForm';
import { RecentGrades } from '@/components/RecentGrades';
import { Plus } from 'lucide-react';
import {
  GraduationCap,
  Users,
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  UserCheck,
  MessageSquare,
  BookOpen,
  TrendingUp,
  X,
  Trash2,
} from 'lucide-react';

interface Class {
  id: number;
  subject: string;
  time: string;
  room: string;
  students: number;
  status?: string;
  maxStudents?: number;
  schedule?: string;
  description?: string;
}

interface BaseGrade {
  id: number;
  student: string;
  assignment: string;
  class: string;
  grade: string;
  score: number;
  feedback: string;
}

interface PendingGrade extends BaseGrade {
  submitted: string;
}

interface RecentGrade extends BaseGrade {
  date: string;
  submitted?: string;
}

type Grade = PendingGrade | RecentGrade;

const TeacherDashboard = () => {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'classes' | 'assignments' | 'grades'>('overview');
  const [showAddClassForm, setShowAddClassForm] = useState(false);
  const [showGradeForm, setShowGradeForm] = useState(false);
  const [editingGrade, setEditingGrade] = useState<Grade | null>(null);
  const [classes, setClasses] = useState<Class[]>([
    { id: 1, subject: 'Mathematics - Calculus', time: '09:00 AM', room: 'Room 101', students: 28 },
    { id: 2, subject: 'Mathematics - Algebra', time: '11:30 AM', room: 'Room 103', students: 25 },
    { id: 3, subject: 'Statistics', time: '02:00 PM', room: 'Room 105', students: 22 },
  ]);

  // Mock data
  const [teacherStats, setTeacherStats] = useState({
    totalClasses: 6,
    totalStudents: 142,
    pendingGrades: 3, // Matches initial pending grades count
    upcomingClasses: 3,
  });

  // Recent grades data
  const [recentGrades, setRecentGrades] = useState<RecentGrade[]>([
    {
      id: 4,
      student: 'John Doe',
      assignment: 'Math Quiz 1',
      class: 'Mathematics',
      date: '2024-09-10',
      grade: 'A',
      score: 95,
      feedback: 'Excellent work!'
    },
    {
      id: 5,
      student: 'Jane Smith',
      assignment: 'Science Project',
      class: 'Physics',
      date: '2024-09-09',
      grade: 'B+',
      score: 88,
      feedback: 'Good effort, but needs more detail in the methodology.'
    },
    {
      id: 6,
      student: 'Alex Johnson',
      assignment: 'History Essay',
      class: 'World History',
      date: '2024-09-08',
      grade: 'A-',
      score: 90,
      feedback: 'Well-researched and well-written.'
    }
  ]);

  const todayClasses = classes;

  const recentAssignments = [
    { id: 1, title: 'Calculus Problem Set 5', class: 'Mathematics - Calculus', submitted: 24, total: 28, dueDate: '2024-09-15' },
    { id: 2, title: 'Algebra Quiz 3', class: 'Mathematics - Algebra', submitted: 21, total: 25, dueDate: '2024-09-12' },
    { id: 3, title: 'Statistics Project', class: 'Statistics', submitted: 18, total: 22, dueDate: '2024-09-20' },
  ];

  const [pendingGrades, setPendingGrades] = useState<PendingGrade[]>([
    { 
      id: 1, 
      student: 'Alice Johnson', 
      assignment: 'Calculus Test 2', 
      class: 'Mathematics - Calculus', 
      submitted: '2024-09-05',
      grade: '',
      score: 0,
      feedback: ''
    },
    { 
      id: 2, 
      student: 'Bob Smith', 
      assignment: 'Algebra Quiz 4', 
      class: 'Mathematics - Algebra', 
      submitted: '2024-09-04',
      grade: 'B',
      score: 85,
      feedback: 'Good work, but show more steps in your solutions.'
    },
    { 
      id: 3, 
      student: 'Charlie Brown', 
      assignment: 'Statistics Homework', 
      class: 'Statistics', 
      submitted: '2024-09-03',
      grade: '',
      score: 0,
      feedback: ''
    }
  ]);

  const handleEditGrade = (grade: Grade) => {
    // Create a deep copy of the grade to avoid reference issues
    const gradeCopy = JSON.parse(JSON.stringify(grade));
    setEditingGrade(gradeCopy);
    setShowGradeForm(true);
  };

  const handleDeleteGrade = (id: number) => {
    if (window.confirm('Are you sure you want to delete this grade entry?')) {
      // Remove from pending grades if exists
      setPendingGrades(prevGrades => prevGrades.filter(grade => grade.id !== id));
      // Remove from recent grades if exists
      setRecentGrades(prevGrades => prevGrades.filter(grade => grade.id !== id));
    }
  };

  const calculateGrade = (score: number): string => {
    const numericScore = Number(score);
    if (isNaN(numericScore)) return 'N/A';
    if (numericScore >= 90) return 'A';
    if (numericScore >= 80) return 'B';
    if (numericScore >= 70) return 'C';
    if (numericScore >= 60) return 'D';
    return 'F';
  };

  const handleSaveGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGrade) return;

    const score = Number(editingGrade.score) || 0;
    const grade = calculateGrade(score);
    const date = new Date().toISOString().split('T')[0];

    // Create a base grade object with common properties
    const baseGrade = {
      id: editingGrade.id,
      student: editingGrade.student,
      assignment: editingGrade.assignment,
      class: editingGrade.class,
      grade,
      score,
      feedback: editingGrade.feedback || ''
    };

    // Check if this is a pending grade (has 'submitted' property)
    const isPendingGrade = 'submitted' in editingGrade && editingGrade.submitted !== undefined;

    if (isPendingGrade) {
      // For pending grades, update in pendingGrades and move to recentGrades if graded
      const updatedPendingGrade: PendingGrade = {
        ...baseGrade,
        submitted: (editingGrade as PendingGrade).submitted
      };

      setPendingGrades(prev => 
        prev.map(g => g.id === updatedPendingGrade.id ? updatedPendingGrade : g)
      );

      // If this was a new grade being added (from pending to recent)
      if (grade) {
        const newRecentGrade: RecentGrade = {
          ...baseGrade,
          date,
          submitted: (editingGrade as PendingGrade).submitted
        };
        setRecentGrades(prev => [newRecentGrade, ...prev]);
      }
    } else {
      // For recent grades, just update in recentGrades
      const updatedRecentGrade: RecentGrade = {
        ...baseGrade,
        date: (editingGrade as RecentGrade).date || date
      };

      setRecentGrades(prev => 
        prev.map(g => g.id === updatedRecentGrade.id ? updatedRecentGrade : g)
      );
    }

    setShowGradeForm(false);
    setEditingGrade(null);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: GraduationCap },
    { id: 'classes', label: 'Today\'s Classes', icon: Calendar },
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'grades', label: 'Pending Grades', icon: TrendingUp },
  ];

  // Handle adding a new class
  const handleAddClass = (newClass: Omit<Class, 'id'>) => {
    console.log('Adding new class:', newClass);
    // Generate a unique ID for the new class
    const newClassWithId = {
      ...newClass,
      id: Math.max(0, ...classes.map(c => c.id)) + 1,
      students: 0, // New class starts with 0 students
      time: newClass.schedule || 'TBD' // Use schedule as time or default to TBD
    };
    
    setClasses(prev => [...prev, newClassWithId]);
    setShowAddClassForm(false);
    
    // Update the total classes count
    teacherStats.totalClasses += 1;
    teacherStats.upcomingClasses += 1;
  };

  // Handle Add Class button click
  const handleAddClassClick = () => {
    console.log('Add Class button clicked');
    setShowAddClassForm(true);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  // Handle modal close
  const handleCloseModal = () => {
    setShowAddClassForm(false);
    document.body.style.overflow = 'unset'; // Re-enable scrolling
  };

  return (
    <div className="space-y-6 relative">
      {/* Add Class Modal */}
      {showAddClassForm && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto"
          style={{ backdropFilter: 'blur(4px)' }}
          onClick={handleCloseModal}
        >
          <div 
            className="bg-background rounded-lg p-6 w-full max-w-md shadow-2xl border border-border"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Add New Class</h2>
              <button 
                onClick={handleCloseModal}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <AddClassForm 
              onClose={handleCloseModal}
              onClassAdded={handleAddClass}
            />
          </div>
        </div>
      )}
      {/* Teacher Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-teacher" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Classes</p>
                <p className="text-2xl font-bold">{teacherStats.totalClasses}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-student" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{teacherStats.totalStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-warning" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Pending Grades</p>
                <p className="text-2xl font-bold">{teacherStats.pendingGrades}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-primary" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Today's Classes</p>
                <p className="text-2xl font-bold">{teacherStats.upcomingClasses}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-border">
        <div className="flex justify-between items-center mb-4">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id as 'overview' | 'classes' | 'assignments' | 'grades')}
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
          
          <div className="flex items-center">
            {selectedTab === 'classes' && (
              <Button 
                onClick={handleAddClassClick}
                size="sm"
                className="ml-4"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Class
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Add Class Button - Moved to be always visible in the classes tab */}
      {selectedTab === 'classes' && (
        <div className="flex justify-end mb-4">
          <Button 
            onClick={handleAddClassClick}
            className="ml-auto"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Class
          </Button>
        </div>
      )}
      
      {/* Tab Content */}
      <div className="mt-6">
        {selectedTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Today's Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todayClasses.map((classItem) => (
                    <div key={classItem.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium">{classItem.subject}</p>
                        <p className="text-sm text-muted-foreground">{classItem.room} • {classItem.students} students</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{classItem.time}</p>
                        <Badge variant="outline" className="text-primary border-primary">
                          <Clock className="w-3 h-3 mr-1" />
                          Scheduled
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common teaching tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 flex-col">
                    <UserCheck className="w-6 h-6 mb-2" />
                    Take Attendance
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <TrendingUp className="w-6 h-6 mb-2" />
                    Enter Grades
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <FileText className="w-6 h-6 mb-2" />
                    Upload Assignment
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <MessageSquare className="w-6 h-6 mb-2" />
                    Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {selectedTab === 'classes' && (
          <Card>
            <CardHeader>
              <CardTitle>Today's Classes</CardTitle>
              <CardDescription>Your scheduled classes for today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todayClasses.map((classItem) => (
                  <div key={classItem.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">{classItem.subject}</h4>
                      <p className="text-muted-foreground">{classItem.room} • {classItem.students} students enrolled</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-semibold text-lg">{classItem.time}</p>
                        <Badge variant="outline" className="text-primary border-primary">
                          <Calendar className="w-3 h-3 mr-1" />
                          Scheduled
                        </Badge>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <Button size="sm">
                          <UserCheck className="w-4 h-4 mr-2" />
                          Take Attendance
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Class Notes
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {selectedTab === 'assignments' && (
          <div className="flex flex-col items-center justify-center py-12">
            <FileText className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Assignments Management</h3>
            <p className="text-muted-foreground mb-6">Manage all your assignments in one place</p>
            <Button asChild>
              <a href="/dashboard/assignments">Go to Assignments</a>
            </Button>
          </div>
        )}

        {selectedTab === 'grades' && (
          <div className="space-y-6">
            {/* Pending Grades Section */}
            <Card>
              <CardHeader>
                <CardTitle>Pending Grades</CardTitle>
                <CardDescription>Student work waiting for your review and grading</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingGrades.map((grade) => (
                    <div key={grade.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-semibold">{grade.student}</h4>
                        <p className="text-sm text-muted-foreground">{grade.assignment} • {grade.class}</p>
                        <p className="text-sm text-muted-foreground">Submitted: {grade.submitted}</p>
                        {grade.grade && (
                          <div className="mt-2 flex items-center space-x-2">
                            <Badge variant="outline" className="bg-primary/10 text-primary">
                              Grade: {grade.grade} ({grade.score}%)
                            </Badge>
                            {grade.feedback && (
                              <p className="text-sm text-muted-foreground">Feedback: {grade.feedback}</p>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className={grade.grade ? "text-success border-success" : "text-warning border-warning"}>
                          <Clock className="w-3 h-3 mr-1" />
                          {grade.grade ? 'Graded' : 'Pending Review'}
                        </Badge>
                        <Button 
                          size="sm" 
                          variant={grade.grade ? 'outline' : 'default'}
                          onClick={() => handleEditGrade(grade)}
                        >
                          <TrendingUp className="w-4 h-4 mr-2" />
                          {grade.grade ? 'Edit Grade' : 'Grade Now'}
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleDeleteGrade(grade.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Grades Section */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Grades</CardTitle>
                <CardDescription>Recently graded student work</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentGrades.map((grade) => (
                    <div key={grade.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-semibold">{grade.student}</h4>
                        <p className="text-sm text-muted-foreground">{grade.assignment} • {grade.class}</p>
                        <p className="text-sm text-muted-foreground">Graded: {grade.date}</p>
                        <div className="mt-2 flex items-center space-x-2">
                          <Badge variant="outline" className="bg-primary/10 text-primary">
                            Grade: {grade.grade} ({grade.score}%)
                          </Badge>
                          {grade.feedback && (
                            <p className="text-sm text-muted-foreground">Feedback: {grade.feedback}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleEditGrade(grade)}
                        >
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Edit Grade
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => {
                            if (window.confirm('Are you sure you want to delete this grade entry?')) {
                              setRecentGrades(prev => prev.filter(g => g.id !== grade.id));
                            }
                          }}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
<Button 
variant="ghost" 
size="icon" 
onClick={() => {
if (window.confirm('Are you sure you want to delete this grade entry?')) {
setRecentGrades(prev => prev.filter(g => g.id !== grade.id));
}
}}
className="text-destructive hover:text-destructive"
>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Grades Section */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Grades</CardTitle>
              <CardDescription>Recently graded assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentGrades.map((grade) => (
                  <div key={grade.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{grade.student}</h4>
                      <p className="text-sm text-muted-foreground">{grade.assignment} • {grade.class}</p>
                      <p className="text-sm text-muted-foreground">Graded: {grade.date}</p>
                      <div className="mt-2 flex items-center space-x-2">
                        <Badge variant="outline" className="bg-primary/10 text-primary">
                          Grade: {grade.grade} ({grade.score}%)
                        </Badge>
                        {grade.feedback && (
                          <p className="text-sm text-muted-foreground">Feedback: {grade.feedback}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEditGrade(grade)}
                      >
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Edit Grade
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this grade entry?')) {
                            setRecentGrades(prev => prev.filter(g => g.id !== grade.id));
                          }
                        }}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Grades Section */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Grades</CardTitle>
              <CardDescription>Recently graded assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentGrades.map((grade) => (
                  <div key={grade.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{grade.student}</h4>
                      <p className="text-sm text-muted-foreground">{grade.assignment} • {grade.class}</p>
                      <p className="text-sm text-muted-foreground">Graded: {grade.date}</p>
                      <div className="mt-2 flex items-center space-x-2">
                        <Badge variant="outline" className="bg-primary/10 text-primary">
                          Grade: {grade.grade} ({grade.score}%)
                        </Badge>
                        {grade.feedback && (
                          <p className="text-sm text-muted-foreground">Feedback: {grade.feedback}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEditGrade(grade)}
                      >
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Edit Grade
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this grade entry?')) {
                            setRecentGrades(prev => prev.filter(g => g.id !== grade.id));
                          }
                        }}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Grade Form Modal */}
      {showGradeForm && editingGrade && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowGradeForm(false)}>
            <form onSubmit={handleSaveGrade} className="bg-background rounded-lg p-6 w-full max-w-md shadow-2xl border border-border" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Grade Assignment</h2>
                <button 
                  type="button"
                  onClick={() => setShowGradeForm(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="font-medium">{editingGrade.student}</p>
                  <p className="text-sm text-muted-foreground">{editingGrade.assignment} • {editingGrade.class}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="score" className="block text-sm font-medium mb-1">Score (0-100)</label>
                    <input
                      id="score"
                      type="number"
                      min="0"
                      max="100"
                      value={editingGrade.score ?? ''}
                      onChange={(e) => {
                        const score = e.target.value === '' ? 0 : Math.min(100, Math.max(0, parseInt(e.target.value, 10) || 0));
                        setEditingGrade({
                          ...editingGrade,
                          score,
                          grade: calculateGrade(score)
                        });
                      }}
                      className="w-full p-2 border rounded"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Grade</label>
                    <input
                      type="text"
                      value={editingGrade.grade || (editingGrade.score !== undefined ? calculateGrade(editingGrade.score) : '')}
                      readOnly
                      className="w-full p-2 border rounded bg-muted"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="feedback" className="block text-sm font-medium mb-1">Feedback</label>
                  <textarea
                    id="feedback"
                    value={editingGrade.feedback || ''}
                    onChange={(e) => setEditingGrade({...editingGrade, feedback: e.target.value})}
                    className="w-full p-2 border rounded"
                    rows={3}
                    placeholder="Add your feedback here..."
                  />
                </div>
                <div className="flex justify-end space-x-2 pt-2">
                  <Button 
                    type="button"
                    variant="outline" 
                    onClick={() => setShowGradeForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">
                    Save Grade
                  </Button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;