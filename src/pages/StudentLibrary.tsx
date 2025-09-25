import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen, Search, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { API_BASE_URL } from "@/lib/api";

const StudentLibrary = () => {
  const BOOKS_URL = `${API_BASE_URL}/api/books`;

  const availableBooks = [
    { id: 1, title: 'Advanced Mathematics', author: 'John Smith', isbn: '978-0123456789', category: 'Mathematics', status: 'available', location: 'Section A-1' },
    { id: 2, title: 'Physics Fundamentals', author: 'Jane Doe', isbn: '978-0987654321', category: 'Physics', status: 'available', location: 'Section B-2' },
    { id: 3, title: 'Chemistry Lab Manual', author: 'Mike Johnson', isbn: '978-0456789123', category: 'Chemistry', status: 'borrowed', location: 'Section C-1' },
    { id: 4, title: 'Biology Textbook', author: 'Sarah Wilson', isbn: '978-0321654987', category: 'Biology', status: 'available', location: 'Section D-3' },
    { id: 5, title: 'World History', author: 'Robert Brown', isbn: '978-0555666777', category: 'History', status: 'available', location: 'Section E-1' },
  ];

  const myRequests = [
    { id: 1, bookTitle: 'Advanced Calculus', requestDate: '2024-01-15', status: 'pending', expectedDate: '2024-01-20' },
    { id: 2, bookTitle: 'Organic Chemistry', requestDate: '2024-01-10', status: 'approved', expectedDate: '2024-01-18' },
    { id: 3, bookTitle: 'Modern Physics', requestDate: '2024-01-08', status: 'rejected', reason: 'Book currently under maintenance' },
  ];

  const myBorrowedBooks = [
    { id: 1, title: 'Linear Algebra', author: 'David Miller', borrowDate: '2024-01-05', dueDate: '2024-02-05', status: 'active' },
    { id: 2, title: 'Data Structures', author: 'Lisa Chen', borrowDate: '2023-12-20', dueDate: '2024-01-20', status: 'overdue' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'default';
      case 'borrowed': return 'secondary';
      case 'approved': return 'default';
      case 'pending': return 'secondary';
      case 'rejected': return 'destructive';
      case 'active': return 'default';
      case 'overdue': return 'destructive';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <AlertCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  const availableCount = availableBooks.filter(book => book.status === 'available').length;
  const pendingRequests = myRequests.filter(req => req.status === 'pending').length;
  const borrowedCount = myBorrowedBooks.length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Library</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-success" />
              <div>
                <p className="text-2xl font-bold">{availableCount}</p>
                <p className="text-sm text-muted-foreground">Available Books</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="w-8 h-8 text-warning" />
              <div>
                <p className="text-2xl font-bold">{pendingRequests}</p>
                <p className="text-sm text-muted-foreground">Pending Requests</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{borrowedCount}</p>
                <p className="text-sm text-muted-foreground">Currently Borrowed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search Books */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Request Books</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <Input placeholder="Search by title, author, or ISBN" className="w-full" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="mathematics">Mathematics</SelectItem>
                <SelectItem value="physics">Physics</SelectItem>
                <SelectItem value="chemistry">Chemistry</SelectItem>
                <SelectItem value="biology">Biology</SelectItem>
                <SelectItem value="history">History</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
          
          <div className="space-y-4">
            {availableBooks.map((book) => (
              <div key={book.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                  <div>
                    <h3 className="font-medium text-foreground">{book.title}</h3>
                    <p className="text-sm text-muted-foreground">by {book.author}</p>
                    <p className="text-xs text-muted-foreground">ISBN: {book.isbn} • {book.location}</p>
                    <Badge variant="secondary" className="mt-1">{book.category}</Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge variant={getStatusColor(book.status)}>
                    {book.status}
                  </Badge>
                  {book.status === 'available' && (
                    <Button size="sm" className="bg-primary hover:bg-primary-dark">
                      Request to Borrow
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* My Requests */}
      <Card>
        <CardHeader>
          <CardTitle>My Borrow Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {myRequests.map((request) => (
              <div key={request.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(request.status)}
                  <div>
                    <h3 className="font-medium text-foreground">{request.bookTitle}</h3>
                    <p className="text-sm text-muted-foreground">Requested: {request.requestDate}</p>
                    {request.status === 'approved' && (
                      <p className="text-xs text-success">Expected pickup: {request.expectedDate}</p>
                    )}
                    {request.status === 'rejected' && request.reason && (
                      <p className="text-xs text-destructive">Reason: {request.reason}</p>
                    )}
                  </div>
                </div>
                <Badge variant={getStatusColor(request.status)}>
                  {request.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Currently Borrowed Books */}
      <Card>
        <CardHeader>
          <CardTitle>Currently Borrowed Books</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {myBorrowedBooks.map((book) => (
              <div key={book.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                  <div>
                    <h3 className="font-medium text-foreground">{book.title}</h3>
                    <p className="text-sm text-muted-foreground">by {book.author}</p>
                    <p className="text-xs text-muted-foreground">
                      Borrowed: {book.borrowDate} • Due: {book.dueDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge variant={getStatusColor(book.status)}>
                    {book.status}
                  </Badge>
                  <Button size="sm" variant="outline">
                    Request Extension
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentLibrary;
