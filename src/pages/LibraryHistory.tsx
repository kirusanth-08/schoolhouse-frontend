import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { History, BookOpen, Search, Download } from 'lucide-react';
import { API_BASE_URL } from "@/lib/api";

const BOOKS_URL = `${API_BASE_URL}/api/books`;

const LibraryHistory = () => {
  const historyRecords = [
    { id: 1, book: 'Advanced Mathematics', isbn: '978-0123456789', student: 'Sarah Johnson', issueDate: '2024-01-15', returnDate: '2024-02-10', status: 'returned', fine: 0 },
    { id: 2, book: 'Physics Fundamentals', isbn: '978-0987654321', student: 'Mike Wilson', issueDate: '2024-01-10', returnDate: '2024-02-05', status: 'returned', fine: 2.50 },
    { id: 3, book: 'Chemistry Lab Manual', isbn: '978-0456789123', student: 'Emma Davis', issueDate: '2024-01-08', returnDate: '2024-02-15', status: 'returned', fine: 5.00 },
    { id: 4, book: 'Biology Textbook', isbn: '978-0321654987', student: 'John Smith', issueDate: '2024-01-05', returnDate: null, status: 'issued', fine: 0 },
    { id: 5, book: 'World History', isbn: '978-0555666777', student: 'Lisa Brown', issueDate: '2023-12-20', returnDate: '2024-01-20', status: 'returned', fine: 0 },
    { id: 6, book: 'English Literature', isbn: '978-0888999000', student: 'Tom Wilson', issueDate: '2023-12-15', returnDate: '2024-01-25', status: 'returned', fine: 7.50 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'returned': return 'default';
      case 'issued': return 'secondary';
      case 'overdue': return 'destructive';
      default: return 'secondary';
    }
  };

  const totalTransactions = historyRecords.length;
  const totalReturned = historyRecords.filter(record => record.status === 'returned').length;
  const totalFinesCollected = historyRecords.reduce((sum, record) => sum + record.fine, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Library History</h1>
        <Button className="bg-primary hover:bg-primary-dark">
          <Download className="w-4 h-4 mr-2" />
          Export History
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <History className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{totalTransactions}</p>
                <p className="text-sm text-muted-foreground">Total Transactions</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-success" />
              <div>
                <p className="text-2xl font-bold">{totalReturned}</p>
                <p className="text-sm text-muted-foreground">Books Returned</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <History className="w-8 h-8 text-warning" />
              <div>
                <p className="text-2xl font-bold">${totalFinesCollected.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Fines Collected</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Search History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Input placeholder="Search by book title, ISBN, or student name" className="w-full" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Records</SelectItem>
                <SelectItem value="returned">Returned</SelectItem>
                <SelectItem value="issued">Currently Issued</SelectItem>
                <SelectItem value="fines">With Fines</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <History className="w-5 h-5 mr-2" />
              Transaction History
            </div>
            <Select defaultValue="recent">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="student">By Student</SelectItem>
                <SelectItem value="book">By Book Title</SelectItem>
              </SelectContent>
            </Select>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {historyRecords.map((record) => (
              <div key={record.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                  <div>
                    <h3 className="font-medium text-foreground">{record.book}</h3>
                    <p className="text-sm text-muted-foreground">ISBN: {record.isbn}</p>
                    <p className="text-sm text-muted-foreground">Student: {record.student}</p>
                    <p className="text-xs text-muted-foreground">
                      Issued: {record.issueDate}
                      {record.returnDate && ` | Returned: ${record.returnDate}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    {record.fine > 0 && (
                      <p className="text-sm text-warning font-medium">Fine: ${record.fine}</p>
                    )}
                    <Badge variant={getStatusColor(record.status)}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </Badge>
                  </div>
                  <Button size="sm" variant="outline">
                    View Details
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

export default LibraryHistory;
