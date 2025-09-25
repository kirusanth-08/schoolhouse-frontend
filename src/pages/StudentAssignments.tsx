import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { FileText, Calendar, Upload, Eye, Download, Clock } from 'lucide-react';

const StudentAssignments = () => {
  const assignments = [
    { 
      id: 1, 
      title: 'Algebra Problem Set 3', 
      subject: 'Mathematics', 
      dueDate: '2024-01-20', 
      status: 'pending',
      description: 'Complete problems 1-15 from Chapter 4',
      submissionStatus: 'not_submitted',
      grade: null
    },
    { 
      id: 2, 
      title: 'Physics Lab Report', 
      subject: 'Physics', 
      dueDate: '2024-01-18', 
      status: 'overdue',
      description: 'Write a detailed report on the pendulum experiment',
      submissionStatus: 'not_submitted',
      grade: null
    },
    { 
      id: 3, 
      title: 'Chemistry Research Paper', 
      subject: 'Chemistry', 
      dueDate: '2024-01-25', 
      status: 'active',
      description: 'Research paper on organic compounds (1500 words)',
      submissionStatus: 'submitted',
      grade: null
    },
    { 
      id: 4, 
      title: 'Biology Quiz 4', 
      subject: 'Biology', 
      dueDate: '2024-01-15', 
      status: 'completed',
      description: 'Multiple choice quiz on cell biology',
      submissionStatus: 'graded',
      grade: 'A-'
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'default';
      case 'overdue': return 'destructive';
      case 'active': return 'secondary';
      default: return 'secondary';
    }
  };

  const getSubmissionColor = (submissionStatus: string) => {
    switch (submissionStatus) {
      case 'graded': return 'default';
      case 'submitted': return 'secondary';
      case 'not_submitted': return 'destructive';
      default: return 'secondary';
    }
  };

  const pendingCount = assignments.filter(a => a.submissionStatus === 'not_submitted' && a.status !== 'completed').length;
  const submittedCount = assignments.filter(a => a.submissionStatus === 'submitted').length;
  const gradedCount = assignments.filter(a => a.submissionStatus === 'graded').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">My Assignments</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="w-8 h-8 text-warning" />
              <div>
                <p className="text-2xl font-bold">{pendingCount}</p>
                <p className="text-sm text-muted-foreground">Pending Submission</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Upload className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{submittedCount}</p>
                <p className="text-sm text-muted-foreground">Submitted</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <FileText className="w-8 h-8 text-success" />
              <div>
                <p className="text-2xl font-bold">{gradedCount}</p>
                <p className="text-sm text-muted-foreground">Graded</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="w-5 h-5 mr-2" />
            Assignment List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {assignments.map((assignment) => (
              <div key={assignment.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{assignment.title}</h3>
                    <p className="text-sm text-muted-foreground">{assignment.subject}</p>
                    <p className="text-xs text-muted-foreground mt-1">{assignment.description}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <Calendar className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Due: {assignment.dueDate}</span>
                      {assignment.grade && (
                        <>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs font-medium text-success">Grade: {assignment.grade}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <Badge variant={getStatusColor(assignment.status)} className="mb-1">
                      {assignment.status}
                    </Badge>
                    <br />
                    <Badge variant={getSubmissionColor(assignment.submissionStatus)}>
                      {assignment.submissionStatus.replace('_', ' ')}
                    </Badge>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    {assignment.submissionStatus === 'not_submitted' && assignment.status !== 'completed' && (
                      <>
                        <Input type="file" className="hidden" id={`file-${assignment.id}`} />
                        <Button size="sm" className="bg-primary hover:bg-primary-dark" asChild>
                          <label htmlFor={`file-${assignment.id}`} className="cursor-pointer">
                            <Upload className="w-4 h-4 mr-1" />
                            Submit
                          </label>
                        </Button>
                      </>
                    )}
                    {assignment.submissionStatus === 'submitted' && (
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    )}
                    {assignment.submissionStatus === 'graded' && (
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentAssignments;
