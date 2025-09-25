import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookOpen, Search, RotateCcw, Plus } from 'lucide-react';
import { API_BASE_URL } from "@/lib/api";

const BOOKS_URL = `${API_BASE_URL}/api/books`;

const IssueReturn = () => {
  const transactions = [
    { id: 1, book: 'Advanced Mathematics', isbn: '978-0123456789', student: 'Sarah Johnson', action: 'issued', date: '2024-01-15', dueDate: '2024-02-15' },
    { id: 2, book: 'Physics Fundamentals', isbn: '978-0987654321', student: 'Mike Wilson', action: 'returned', date: '2024-01-14', returnDate: '2024-01-14' },
    { id: 3, book: 'Chemistry Lab Manual', isbn: '978-0456789123', student: 'Emma Davis', action: 'issued', date: '2024-01-13', dueDate: '2024-02-13' },
    { id: 4, book: 'Biology Textbook', isbn: '978-0321654987', student: 'John Smith', action: 'overdue', date: '2024-01-01', dueDate: '2024-01-31' },
  ];

  const getActionColor = (action: string) => {
    switch (action) {
      case 'issued': return 'secondary';
      case 'returned': return 'default';
      case 'overdue': return 'destructive';
      default: return 'secondary';
    }
  };

  const totalIssued = transactions.filter(t => t.action === 'issued').length;
  const totalReturned = transactions.filter(t => t.action === 'returned').length;
  const overdueBooks = transactions.filter(t => t.action === 'overdue').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Issue & Return Books</h1>
        <Button className="bg-primary hover:bg-primary-dark">
          <Plus className="w-4 h-4 mr-2" />
          Issue New Book
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{totalIssued}</p>
                <p className="text-sm text-muted-foreground">Books Issued</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <RotateCcw className="w-8 h-8 text-success" />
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
              <BookOpen className="w-8 h-8 text-destructive" />
              <div>
                <p className="text-2xl font-bold">{overdueBooks}</p>
                <p className="text-sm text-muted-foreground">Overdue Books</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Input placeholder="Search by ISBN or Book Title" className="w-full" />
            </div>
            <Button variant="outline">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            <Button className="bg-primary hover:bg-primary-dark">
              Issue Book
            </Button>
            <Button variant="outline">
              <RotateCcw className="w-4 h-4 mr-2" />
              Return Book
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <BookOpen className="w-5 h-5 mr-2" />
              Recent Transactions
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Transactions</SelectItem>
                <SelectItem value="issued">Issued</SelectItem>
                <SelectItem value="returned">Returned</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="font-medium text-foreground">{transaction.book}</h3>
                    <p className="text-sm text-muted-foreground">ISBN: {transaction.isbn}</p>
                    <p className="text-sm text-muted-foreground">Student: {transaction.student}</p>
                    <p className="text-xs text-muted-foreground">
                      {transaction.action === 'returned' 
                        ? `Returned on: ${transaction.returnDate}` 
                        : `Due: ${transaction.dueDate}`
                      }
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{transaction.date}</p>
                    <Badge variant={getActionColor(transaction.action)}>
                      {transaction.action.charAt(0).toUpperCase() + transaction.action.slice(1)}
                    </Badge>
                  </div>
                  {transaction.action === 'issued' && (
                    <Button size="sm" variant="outline">
                      <RotateCcw className="w-4 h-4 mr-1" />
                      Return
                    </Button>
                  )}
                  {transaction.action === 'overdue' && (
                    <Button size="sm" className="bg-destructive hover:bg-destructive/90">
                      <RotateCcw className="w-4 h-4 mr-1" />
                      Return Now
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IssueReturn;

/*
Issue:
await fetch(`${BOOKS_URL}/${bookId}/borrow`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ borrowerName, borrowerEmail, loanPeriodDays }) });

Return:
await fetch(`${BOOKS_URL}/${bookId}/return`, { method: "POST" });
*/
