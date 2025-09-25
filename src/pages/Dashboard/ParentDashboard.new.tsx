import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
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
  const { user, getChildAccounts } = useAuth()!;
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
          {selectedChild !== null && children[selectedChild] && (
            <>
              <Button variant="outline" size="sm">
                <MessageSquare className="w-4 h-4 mr-2" />
                Message Teacher
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                View Calendar
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Child Accounts Management */}
      <ChildAccounts />

      {selectedChild === null || children.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No Child Selected</CardTitle>
            <CardDescription>
              Please link your child's account to view their academic information.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Child Overview */}
          <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="w-6 h-6 mr-3 text-blue-600" />
                {childInfo.name}'s Overview
              </CardTitle>
              <CardDescription>
                {childInfo.class} • Roll No: {childInfo.rollNumber}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <p className="text-2xl font-bold text-blue-600">{childInfo.overallGPA}</p>
                  <p className="text-sm text-muted-foreground">Overall GPA</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <p className="text-2xl font-bold text-green-600">{childStats.attendanceRate}%</p>
                  <p className="text-sm text-muted-foreground">Attendance</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <p className="text-2xl font-bold text-yellow-600">{childStats.pendingAssignments}</p>
                  <p className="text-sm text-muted-foreground">Pending Tasks</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <Badge className="text-sm px-3 py-1 bg-green-100 text-green-800">
                    Fees {childStats.feesStatus}
                  </Badge>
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
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex-1">
                        <p className="font-medium">{grade.subject}</p>
                        <p className="text-sm text-muted-foreground">{new Date(grade.date).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-medium">{grade.percentage}%</span>
                        <Badge className={getGradeColor(grade.grade)}>
                          {grade.grade}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Assignments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Upcoming Assignments
                </CardTitle>
                <CardDescription>
                  Assignments due soon
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingAssignments.map((assignment, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex-1">
                        <p className="font-medium">{assignment.subject}</p>
                        <p className="text-sm text-muted-foreground">{assignment.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Due: {new Date(assignment.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`
                          ${assignment.status === 'pending' ? 'text-yellow-600 border-yellow-600' : ''}
                          ${assignment.status === 'in-progress' ? 'text-blue-600 border-blue-600' : ''}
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

          {/* Recent Attendance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserCheck className="w-5 h-5 mr-2" />
                Recent Attendance
              </CardTitle>
              <CardDescription>
                Daily attendance record
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {attendanceData.map((attendance, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <p className="font-medium">
                        {new Date(attendance.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      {attendance.reason && (
                        <p className="text-sm text-muted-foreground">{attendance.reason}</p>
                      )}
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm text-muted-foreground">
                        {attendance.subjects} {attendance.subjects === 1 ? 'subject' : 'subjects'}
                      </span>
                      <Badge className={getAttendanceColor(attendance.status)}>
                        {attendance.status === 'present' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {attendance.status === 'absent' && <AlertCircle className="w-3 h-3 mr-1" />}
                        {attendance.status.charAt(0).toUpperCase() + attendance.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ParentDashboard;
