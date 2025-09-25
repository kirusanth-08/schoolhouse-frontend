import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { UserPlus, X } from 'lucide-react';
import { 
  User, 
  MessageSquare, 
  Calendar, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertCircle,
  BookOpen,
  UserCheck,
  FileText
} from 'lucide-react';
import ChildAccounts from '@/components/ChildAccounts';

// Helper functions for UI
const getGradeColor = (grade: string) => {
  if (grade.startsWith('A')) return 'bg-green-100 text-green-800';
  if (['B+', 'B', 'B-'].includes(grade)) return 'bg-blue-100 text-blue-800';
  if (['C+', 'C', 'C-'].includes(grade)) return 'bg-yellow-100 text-yellow-800';
  return 'bg-red-100 text-red-800';
};

const getAttendanceColor = (status: string) => {
  if (status === 'present') return 'bg-green-100 text-green-800';
  if (status === 'late') return 'bg-yellow-100 text-yellow-800';
  return 'bg-red-100 text-red-800';
};

const ParentDashboard = () => {
  const { user, getChildAccounts, linkChildAccount, unlinkChildAccount } = useAuth()!;
  const [selectedChild, setSelectedChild] = useState<number | null>(null);
  const [children, setChildren] = useState<any[]>([]);

  // Mock data for the dashboard
  const childStats = {
    attendanceRate: 94,
    pendingAssignments: 2,
    currentGrade: 'A-',
    feesStatus: 'paid',
    libraryBooks: 3,
    upcomingExams: 1,
  };

  const recentGrades = [
    { subject: 'Mathematics', grade: 'A', percentage: 92, date: '2024-09-05' },
    { subject: 'Physics', grade: 'B+', percentage: 87, date: '2024-09-03' },
    { subject: 'Chemistry', grade: 'A-', percentage: 90, date: '2024-09-01' },
  ];

  const upcomingAssignments = [
    { subject: 'Mathematics', title: 'Calculus Problem Set', dueDate: '2024-09-15', status: 'pending' },
    { subject: 'English', title: 'Literature Essay', dueDate: '2024-09-18', status: 'in-progress' },
    { subject: 'History', title: 'Research Project', dueDate: '2024-09-25', status: 'not-started' },
  ];

  const attendanceData = [
    { date: '2024-09-10', status: 'present', subjects: 5, reason: '' },
    { date: '2024-09-09', status: 'present', subjects: 5, reason: '' },
    { date: '2024-09-08', status: 'absent', subjects: 1, reason: 'Sick leave' },
  ];

  // Load child accounts when user changes
  useEffect(() => {
    if (user?.role === 'parent') {
      const childAccounts = getChildAccounts();
      setChildren(childAccounts);
      if (childAccounts.length > 0) {
        setSelectedChild(0);
      }
    }
  }, [user, getChildAccounts]);

  // Get selected child info
  const childInfo = selectedChild !== null && children[selectedChild] ? {
    name: children[selectedChild].name,
    class: 'Grade 10-A',
    rollNumber: `ST-2024-${String(children[selectedChild].id).padStart(4, '0')}`,
    overallGPA: 3.7,
  } : {
    name: 'No child selected',
    class: 'N/A',
    rollNumber: 'N/A',
    overallGPA: 0,
  };

  const handleChildSelect = (index: number) => {
    setSelectedChild(index);
  };

  const [showLinkForm, setShowLinkForm] = useState(false);
  const [childUsername, setChildUsername] = useState('');
  const [childPassword, setChildPassword] = useState('');
  const [isLinking, setIsLinking] = useState(false);
  const { toast } = useToast();

  const handleLinkChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!childUsername || !childPassword) return;

    setIsLinking(true);
    try {
      const result = await linkChildAccount(childUsername, childPassword);
      
      if (result.success) {
        toast({
          title: 'Success',
          description: result.message || 'Child account linked successfully!',
        });
        
        // Refresh children list
        const updatedChildren = getChildAccounts();
        setChildren(updatedChildren);
        setShowLinkForm(false);
        setChildUsername('');
        setChildPassword('');
      } else {
        toast({
          title: 'Error',
          description: result.message || 'Failed to link child account',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error linking child account:', error);
      toast({
        title: 'Error',
        description: 'Failed to link child account. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLinking(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Parent Dashboard</h1>
          <p className="text-muted-foreground">
            {children.length > 0 
              ? "View and manage your children's academic progress"
              : "Link your child's account to get started"
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {children.length > 0 && selectedChild !== null && children[selectedChild] && (
            <>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  if (selectedChild !== null && children[selectedChild]) {
                    // Navigate to child's dashboard
                    const childId = children[selectedChild].id;
                    window.location.href = `/dashboard/student/${childId}`;
                  }
                }}
                disabled={selectedChild === null}
              >
                <User className="w-4 h-4 mr-2" />
                View Child's Dashboard
              </Button>
            </>
          )}
          {!showLinkForm && (
            <Button 
              onClick={() => setShowLinkForm(true)}
              size="sm"
              className="ml-2"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Link Child Account
            </Button>
          )}
        </div>
      </div>

      {/* Link Child Form */}
      {showLinkForm && (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Link Child Account</CardTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  setShowLinkForm(false);
                  setChildUsername('');
                  setChildPassword('');
                }}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <CardDescription>
              Enter your child's username or email to link their account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLinkChild} className="space-y-4">
              <div className="flex gap-2">
                <div className="space-y-2 w-full">
                  <Input
                    type="text"
                    placeholder="Child's username"
                    value={childUsername}
                    onChange={(e) => setChildUsername(e.target.value)}
                    disabled={isLinking}
                    className="w-full"
                  />
                  <Input
                    type="password"
                    placeholder="Child's password"
                    value={childPassword}
                    onChange={(e) => setChildPassword(e.target.value)}
                    disabled={isLinking}
                    className="w-full"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isLinking || !childUsername || !childPassword}
                  className="whitespace-nowrap self-end"
                >
                  {isLinking ? 'Linking...' : 'Link Account'}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                You'll need your child's account credentials to complete the linking process.
              </p>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Child Selection */}
      <ChildAccounts 
        children={children}
        selectedChild={selectedChild}
        onChildSelect={handleChildSelect}
        onUnlinkChild={async (childId) => {
          try {
            const success = await unlinkChildAccount(childId);
            if (success) {
              const updatedChildren = getChildAccounts();
              setChildren(updatedChildren);
              
              // Reset selected child if the current one was unlinked
              if (selectedChild !== null && selectedChild >= updatedChildren.length) {
                setSelectedChild(updatedChildren.length > 0 ? 0 : null);
              }
            }
            return success;
          } catch (error) {
            console.error('Error unlinking child:', error);
            return false;
          }
        }}
      />

      {/* Child Info Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <User className="w-5 h-5 mr-2" />
            {childInfo.name}
          </CardTitle>
          <CardDescription>
            {childInfo.class} • Roll: {childInfo.rollNumber} • GPA: {childInfo.overallGPA}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{childStats.attendanceRate}%</p>
              <p className="text-sm text-muted-foreground">Attendance</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-warning">{childStats.pendingAssignments}</p>
              <p className="text-sm text-muted-foreground">Pending Tasks</p>
            </div>
            <div className="text-center">
              <Badge className="text-lg px-4 py-2 bg-success text-white">
                Fees {childStats.feesStatus}
              </Badge>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{childStats.libraryBooks}</p>
              <p className="text-sm text-muted-foreground">Library Books</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Grades */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Recent Grades
            </CardTitle>
            <CardDescription>
              Latest academic performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentGrades.map((grade, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">{grade.subject}</p>
                    <p className="text-sm text-muted-foreground">{grade.date}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-muted-foreground">{grade.percentage}%</span>
                    <Badge className={getGradeColor(grade.grade)}>
                      {grade.grade}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Attendance History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <UserCheck className="w-5 h-5 mr-2" />
              Recent Attendance
            </CardTitle>
            <CardDescription>
              Last 3 days attendance record
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {attendanceData.map((attendance, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">{attendance.date}</p>
                    {attendance.reason && (
                      <p className="text-sm text-muted-foreground">{attendance.reason}</p>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">{attendance.subjects} subjects</span>
                    <Badge className={getAttendanceColor(attendance.status)}>
                      {attendance.status === 'present' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {attendance.status === 'absent' && <AlertCircle className="w-3 h-3 mr-1" />}
                      {attendance.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Assignments */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              Upcoming Assignments
            </CardTitle>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
          <CardDescription>
            Track your child's pending assignments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingAssignments.map((assignment, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold">{assignment.title}</h4>
                  <p className="text-sm text-muted-foreground">{assignment.subject}</p>
                  <p className="text-sm text-muted-foreground">Due: {assignment.dueDate}</p>
                </div>
                <Badge 
                  variant="outline" 
                  className={`
                    ${assignment.status === 'pending' ? 'text-yellow-500 border-yellow-500' : ''}
                    ${assignment.status === 'in-progress' ? 'text-blue-500 border-blue-500' : ''}
                    ${assignment.status === 'not-started' ? 'text-muted-foreground border-muted-foreground' : ''}
                  `}
                >
                  {assignment.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                  {assignment.status === 'in-progress' && <BookOpen className="w-3 h-3 mr-1" />}
                  {assignment.status === 'not-started' && <AlertCircle className="w-3 h-3 mr-1" />}
                  {assignment.status.split('-').map(word => 
                    word.charAt(0).toUpperCase() + word.slice(1)
                  ).join(' ')}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ParentDashboard;