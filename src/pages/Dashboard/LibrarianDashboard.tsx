import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Library,
  BookOpen,
  Users,
  Clock,
  AlertTriangle,
  Search,
  Plus,
  TrendingUp,
  FileText,
  CheckCircle,
} from 'lucide-react';

const LibrarianDashboard = () => {
  // Mock data for librarian dashboard
  const libraryStats = {
    totalBooks: 15420,
    availableBooks: 12380,
    issuedBooks: 3040,
    overdueBooks: 127,
    activeMembers: 1247,
    newArrivals: 45,
  };

  const recentIssues = [
    { id: 1, book: 'Advanced Mathematics', student: 'Alice Johnson', issueDate: '2024-09-05', returnDate: '2024-09-19' },
    { id: 2, book: 'Physics Fundamentals', student: 'Bob Smith', issueDate: '2024-09-04', returnDate: '2024-09-18' },
    { id: 3, book: 'Literature Classics', student: 'Carol Williams', issueDate: '2024-09-03', returnDate: '2024-09-17' },
  ];

  const overdueBooks = [
    { id: 1, book: 'Chemistry Principles', student: 'David Brown', dueDate: '2024-08-30', fine: 15 },
    { id: 2, book: 'History of Science', student: 'Emma Davis', dueDate: '2024-08-28', fine: 21 },
    { id: 3, book: 'Computer Programming', student: 'Frank Wilson', dueDate: '2024-08-25', fine: 30 },
  ];

  return (
    <div className="space-y-6">
      {/* Library Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Library className="h-8 w-8 text-librarian" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Books</p>
                <p className="text-2xl font-bold">{libraryStats.totalBooks.toLocaleString()}</p>
                <p className="text-xs text-success">+{libraryStats.newArrivals} new arrivals</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-success" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Available Books</p>
                <p className="text-2xl font-bold">{libraryStats.availableBooks.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Ready for issue</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-primary" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Issued Books</p>
                <p className="text-2xl font-bold">{libraryStats.issuedBooks.toLocaleString()}</p>
                <p className="text-xs text-primary">Currently with students</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertTriangle className="h-8 w-8 text-destructive" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Overdue Books</p>
                <p className="text-2xl font-bold">{libraryStats.overdueBooks}</p>
                <p className="text-xs text-destructive">Need attention</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-student" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Active Members</p>
                <p className="text-2xl font-bold">{libraryStats.activeMembers.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Library members</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-warning" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">New Arrivals</p>
                <p className="text-2xl font-bold">{libraryStats.newArrivals}</p>
                <p className="text-xs text-warning">This month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Issues */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <BookOpen className="w-5 h-5 mr-2" />
                Recent Issues
              </CardTitle>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Issue Book
              </Button>
            </div>
            <CardDescription>
              Latest book issues to students
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentIssues.map((issue) => (
                <div key={issue.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{issue.book}</p>
                    <p className="text-sm text-muted-foreground">{issue.student}</p>
                    <p className="text-xs text-muted-foreground">
                      Issued: {issue.issueDate} • Return: {issue.returnDate}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-success border-success">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Overdue Books */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-destructive" />
              Overdue Books
            </CardTitle>
            <CardDescription>
              Books that need to be returned and fines collected
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {overdueBooks.map((overdue) => (
                <div key={overdue.id} className="flex items-center justify-between p-3 border border-destructive/20 bg-destructive/5 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{overdue.book}</p>
                    <p className="text-sm text-muted-foreground">{overdue.student}</p>
                    <p className="text-xs text-destructive">
                      Due: {overdue.dueDate} • Fine: ${overdue.fine}
                    </p>
                  </div>
                  <div className="flex flex-col space-y-1">
                    <Badge className="bg-destructive text-white">
                      ${overdue.fine} Fine
                    </Badge>
                    <Button size="sm" variant="outline">
                      Send Reminder
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Library Management</CardTitle>
          <CardDescription>Quick access to common library tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <Search className="w-6 h-6 mb-2" />
              Search Books
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <BookOpen className="w-6 h-6 mb-2" />
              Issue/Return
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Plus className="w-6 h-6 mb-2" />
              Add New Book
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="w-6 h-6 mb-2" />
              Generate Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LibrarianDashboard;