
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@/components/ui/alert-dialog';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen, Plus, Clock, Check, X, Search, AlertCircle, UserCheck, UserX } from 'lucide-react';
import { toast } from 'sonner';

const Enrollment = () => {
  const [enrollmentRequests, setEnrollmentRequests] = useState([
    { id: 4, student: 'Sarah Williams', studentId: 'S1004', course: 'Biology Honors', status: 'pending', date: '2024-01-12', teacher: 'Ms. Taylor', reason: '' },
  ]);
    const [availableCourses] = useState([
      { id: 5, name: 'English Literature', teacher: 'Ms. Wilson', credits: 3, prerequisites: 'English 101', schedule: 'MWF 9:00-10:00 AM', capacity: 25, enrolled: 18 },
      { id: 6, name: 'World History', teacher: 'Mr. Davis', credits: 3, prerequisites: 'None', schedule: 'TTh 11:00-12:30 PM', capacity: 30, enrolled: 22 },
      { id: 7, name: 'Computer Science', teacher: 'Ms. Lee', credits: 4, prerequisites: 'Math 101', schedule: 'MWF 2:00-3:30 PM', capacity: 20, enrolled: 15 },
      { id: 8, name: 'Art Fundamentals', teacher: 'Ms. Garcia', credits: 2, prerequisites: 'None', schedule: 'TTh 1:00-2:30 PM', capacity: 15, enrolled: 12 },
    ]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [showEnrollmentForm, setShowEnrollmentForm] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [enrollmentReason, setEnrollmentReason] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [currentRequestId, setCurrentRequestId] = useState<number | null>(null);

  const handleEnrollmentRequest = (course) => {
    setSelectedCourse(course);
    setShowEnrollmentForm(true);
  };

  const submitEnrollmentRequest = () => {
    if (!enrollmentReason.trim()) {
      toast.error('Please provide a reason for enrollment');
      return;
    }
    const newRequest = {
      id: Date.now(),
      student: 'Current Student', // Replace with actual student name if available
      studentId: 'SXXXX', // Replace with actual student ID if available
      course: selectedCourse.name,
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      teacher: selectedCourse.teacher,
      reason: enrollmentReason
    };
    setEnrollmentRequests(prev => [newRequest, ...prev]);
    setShowEnrollmentForm(false);
    setSelectedCourse(null);
    setEnrollmentReason('');
    toast.success('Enrollment request submitted successfully!');
  };

  const filteredCourses = availableCourses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.teacher.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           course.name.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'default';
      case 'rejected': return 'destructive';
      default: return 'secondary';
    }
  };

  const pendingCount = enrollmentRequests.filter(req => req.status === 'pending').length;
  const approvedCount = enrollmentRequests.filter(req => req.status === 'approved').length;
  const availableCount = availableCourses.length;

  const handleApprove = (id: number) => {
    setEnrollmentRequests(prev => 
      prev.map(req => 
        req.id === id ? { ...req, status: 'approved' } : req
      )
    );
    toast.success('Enrollment request approved successfully');
  };

  const handleReject = (id: number) => {
    setCurrentRequestId(id);
    setShowRejectDialog(true);
  };

  const cancelReject = () => {
    setShowRejectDialog(false);
    setRejectReason('');
    setCurrentRequestId(null);
  };

  const confirmReject = () => {
    if (!rejectReason.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }
    
    if (currentRequestId !== null) {
      setEnrollmentRequests(prev => 
        prev.map(req => 
          req.id === currentRequestId 
            ? { ...req, status: 'rejected', reason: rejectReason } 
            : req
        )
      );
      toast.success('Enrollment request rejected');
      setShowRejectDialog(false);
      setRejectReason('');
      setCurrentRequestId(null);
    }
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">Course Enrollment</h1>
        </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="w-8 h-8 text-warning" />
              <div>
                <p className="text-2xl font-bold">{pendingCount}</p>
                <p className="text-sm text-muted-foreground">Pending Requests</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Check className="w-8 h-8 text-success" />
              <div>
                <p className="text-2xl font-bold">{approvedCount}</p>
                <p className="text-sm text-muted-foreground">Approved Courses</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{availableCount}</p>
                <p className="text-sm text-muted-foreground">Available Courses</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Find Courses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Input 
                placeholder="Search courses or teachers" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="mathematics">Mathematics</SelectItem>
                <SelectItem value="science">Science</SelectItem>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="history">History</SelectItem>
                <SelectItem value="computer">Computer Science</SelectItem>
                <SelectItem value="art">Art</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* My Enrollment Requests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              My Enrollment Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {enrollmentRequests.map((request) => (
                <div key={request.id} className="p-4 border border-border rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-foreground">{request.course}</h3>
                        <Badge variant={getStatusColor(request.status)}>
                          {request.status === 'approved' && <Check className="w-3 h-3 mr-1" />}
                          {request.status === 'rejected' && <X className="w-3 h-3 mr-1" />}
                          {request.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                          {request.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>Student: {request.student} ({request.studentId})</p>
                        <p>Teacher: {request.teacher}</p>
                        <p>Requested: {request.date}</p>
                        {request.reason && (
                          <p className="text-destructive">Reason: {request.reason}</p>
                        )}
                      </div>
                    </div>
                    {request.status === 'pending' && (
                      <div className="flex flex-col ml-4 space-y-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-green-600 border-green-200 hover:bg-green-50"
                          onClick={() => handleApprove(request.id)}
                        >
                          <UserCheck className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600 border-red-200 hover:bg-red-50"
                          onClick={() => handleReject(request.id)}
                        >
                          <UserX className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Available Courses */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpen className="w-5 h-5 mr-2" />
              Available Courses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredCourses.map((course) => (
                <div key={course.id} className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-foreground">{course.name}</h3>
                    <Badge variant="outline">{course.credits} Credits</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1 mb-3">
                    <p>Teacher: {course.teacher}</p>
                    <p>Prerequisites: {course.prerequisites}</p>
                    <p>Schedule: {course.schedule}</p>
                    <p>Capacity: {course.enrolled}/{course.capacity} students</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      size="sm" 
                      className="bg-primary hover:bg-primary-dark"
                      onClick={() => handleEnrollmentRequest(course)}
                      disabled={course.enrolled >= course.capacity}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      {course.enrolled >= course.capacity ? 'Course Full' : 'Request Enrollment'}
                    </Button>
                    {course.enrolled >= course.capacity && (
                      <Badge variant="destructive">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Full
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enrollment Request Modal */}
      {showEnrollmentForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Request Enrollment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="font-medium">{selectedCourse?.name}</p>
                <p className="text-sm text-muted-foreground">Teacher: {selectedCourse?.teacher}</p>
                <p className="text-sm text-muted-foreground">Credits: {selectedCourse?.credits}</p>
              </div>
              <div>
                <label className="text-sm font-medium">Reason for Enrollment *</label>
                <Textarea 
                  placeholder="Please explain why you want to enroll in this course..."
                  value={enrollmentReason}
                  onChange={(e) => setEnrollmentReason(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowEnrollmentForm(false);
                    setSelectedCourse(null);
                    setEnrollmentReason('');
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={submitEnrollmentRequest}
                  className="bg-primary hover:bg-primary-dark"
                >
                  Submit Request
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      <AlertDialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reject Enrollment Request</AlertDialogTitle>
            <AlertDialogDescription>
              Please provide a reason for rejecting this enrollment request.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-4 py-4">
            <Textarea
              placeholder="Enter reason for rejection..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={cancelReject}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmReject}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Confirm Rejection
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      </div>
    </>
  );
}

export default Enrollment;