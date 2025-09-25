import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Check, X, Clock } from 'lucide-react';

const Enrollments = () => {
  const enrollments = [
    { id: 1, student: 'Sarah Johnson', course: 'Mathematics', status: 'pending', date: '2024-01-15' },
    { id: 2, student: 'Mike Wilson', course: 'Physics', status: 'approved', date: '2024-01-14' },
    { id: 3, student: 'Emma Davis', course: 'Chemistry', status: 'rejected', date: '2024-01-13' },
    { id: 4, student: 'John Smith', course: 'Biology', status: 'pending', date: '2024-01-12' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'default';
      case 'rejected': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Course Enrollments</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BookOpen className="w-5 h-5 mr-2" />
            Enrollment Requests
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {enrollments.map((enrollment) => (
              <div key={enrollment.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="font-medium text-foreground">{enrollment.student}</h3>
                    <p className="text-sm text-muted-foreground">{enrollment.course}</p>
                    <p className="text-xs text-muted-foreground">Requested: {enrollment.date}</p>
                  </div>
                  <Badge variant={getStatusColor(enrollment.status)}>
                    <Clock className="w-3 h-3 mr-1" />
                    {enrollment.status}
                  </Badge>
                </div>
                {enrollment.status === 'pending' && (
                  <div className="flex items-center space-x-2">
                    <Button size="sm" className="bg-success hover:bg-success/90">
                      <Check className="w-4 h-4 mr-1" />
                      Approve
                    </Button>
                    <Button size="sm" variant="destructive">
                      <X className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Enrollments;