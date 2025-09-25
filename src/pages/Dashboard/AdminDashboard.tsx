import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Users,
  GraduationCap,
  BookOpen,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  BarChart3,
  Settings,
  UserCheck,
} from 'lucide-react';

const AdminDashboard = () => {
  // State to manage enrollments
  const [enrollments, setEnrollments] = useState([
    { id: 1, student: 'Alice Johnson', course: 'Advanced Mathematics', status: 'pending', date: '2024-09-07' },
    { id: 2, student: 'Bob Smith', course: 'Physics Lab', status: 'approved', date: '2024-09-06' },
    { id: 3, student: 'Carol Williams', course: 'Chemistry', status: 'pending', date: '2024-09-05' },
    { id: 4, student: 'David Brown', course: 'Literature', status: 'rejected', date: '2024-09-04' },
  ]);

  // Function to handle approval of enrollment
  const handleApprove = (id: number) => {
    setEnrollments(prevEnrollments => 
      prevEnrollments.map(enrollment => 
        enrollment.id === id ? { ...enrollment, status: 'approved' } : enrollment
      )
    );
    // Here you would typically make an API call to update the enrollment status in the backend
    console.log(`Enrollment ${id} approved`);
  };

  // Function to handle rejection of enrollment
  const handleReject = (id: number) => {
    setEnrollments(prevEnrollments => 
      prevEnrollments.map(enrollment => 
        enrollment.id === id ? { ...enrollment, status: 'rejected' } : enrollment
      )
    );
    // Here you would typically make an API call to update the enrollment status in the backend
    console.log(`Enrollment ${id} rejected`);
  };

  // Update pending enrollments count based on state
  const pendingEnrollments = enrollments.filter(e => e.status === 'pending').length;
  // Stats for admin dashboard
  const stats = {
    totalStudents: 1247,
    totalTeachers: 87,
    totalStaff: 45,
    pendingEnrollments: pendingEnrollments, // Use the dynamic count
    monthlyRevenue: 125000,
    activeClasses: 64,
  };

  const systemAlerts = [
    { type: 'warning', message: 'Server maintenance scheduled for tonight at 11 PM' },
    { type: 'info', message: '23 enrollment requests pending approval' },
    { type: 'success', message: 'Monthly backup completed successfully' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-success text-white';
      case 'pending': return 'bg-warning text-white';
      case 'rejected': return 'bg-destructive text-white';
      default: return 'bg-muted';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertCircle className="w-4 h-4" />;
      case 'success': return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* System Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-primary" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{stats.totalStudents.toLocaleString()}</p>
                <p className="text-xs text-success">+12% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-teacher" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Teachers</p>
                <p className="text-2xl font-bold">{stats.totalTeachers}</p>
                <p className="text-xs text-success">+3 new this month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <UserCheck className="h-8 w-8 text-admin" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Support Staff</p>
                <p className="text-2xl font-bold">{stats.totalStaff}</p>
                <p className="text-xs text-muted-foreground">Librarians & Finance</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-warning" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Pending Enrollments</p>
                <p className="text-2xl font-bold">{stats.pendingEnrollments}</p>
                <p className="text-xs text-warning">Requires attention</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-financial" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-bold">${stats.monthlyRevenue.toLocaleString()}</p>
                <p className="text-xs text-success">+8% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-student" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Active Classes</p>
                <p className="text-2xl font-bold">{stats.activeClasses}</p>
                <p className="text-xs text-muted-foreground">This semester</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Enrollment Requests */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <BookOpen className="w-5 h-5 mr-2" />
                Recent Enrollment Requests
              </CardTitle>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
            <CardDescription>
              Latest course enrollment requests from students
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {enrollments.map((enrollment) => (
                <div key={enrollment.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{enrollment.student}</p>
                    <p className="text-sm text-muted-foreground">{enrollment.course}</p>
                    <p className="text-xs text-muted-foreground">{enrollment.date}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(enrollment.status)}>
                      {enrollment.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                      {enrollment.status === 'approved' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {enrollment.status === 'rejected' && <AlertCircle className="w-3 h-3 mr-1" />}
                      {enrollment.status.charAt(0).toUpperCase() + enrollment.status.slice(1)}
                    </Badge>
                    {enrollment.status === 'pending' && (
                      <div className="flex space-x-1">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-8 px-2 text-green-600 hover:bg-green-50"
                          onClick={() => handleApprove(enrollment.id)}
                        >
                          <CheckCircle className="w-3 h-3" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-8 px-2 text-red-600 hover:bg-red-50"
                          onClick={() => handleReject(enrollment.id)}
                        >
                          <AlertCircle className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              System Status & Alerts
            </CardTitle>
            <CardDescription>
              Important system notifications and alerts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {systemAlerts.map((alert, index) => (
                <div key={index} className={`flex items-start p-3 rounded-lg border ${
                  alert.type === 'warning' ? 'bg-warning/10 border-warning/20' :
                  alert.type === 'success' ? 'bg-success/10 border-success/20' :
                  'bg-primary/10 border-primary/20'
                }`}>
                  <div className={`mt-0.5 ${
                    alert.type === 'warning' ? 'text-warning' :
                    alert.type === 'success' ? 'text-success' :
                    'text-primary'
                  }`}>
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="ml-3 flex-1">
                    <p className="text-sm font-medium">{alert.message}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 grid grid-cols-2 gap-4">
              <Button variant="outline" className="w-full">
                <Users className="w-4 h-4 mr-2" />
                Manage Users
              </Button>
              <Button variant="outline" className="w-full">
                <Settings className="w-4 h-4 mr-2" />
                System Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <Users className="w-6 h-6 mb-2" />
              Add User
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <BookOpen className="w-6 h-6 mb-2" />
              Approve Enrollments
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <BarChart3 className="w-6 h-6 mb-2" />
              Generate Reports
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Settings className="w-6 h-6 mb-2" />
              System Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;