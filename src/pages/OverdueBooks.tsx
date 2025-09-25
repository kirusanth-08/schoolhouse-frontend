import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import { Book } from './Library';
import { Loader2, Mail, BookOpen, AlertTriangle, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { API_BASE_URL } from "@/lib/api";

const OVERDUE_URL = `${API_BASE_URL}/api/books/overdue`;
const REMINDER_URL = `${API_BASE_URL}/api/books/remind`;

const OverdueBooks = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [overdueBooks, setOverdueBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [filter, setFilter] = useState<string>('all');

  // Fetch overdue books
  useEffect(() => {
    const fetchOverdueBooks = async () => {
      try {
        // In a real app, you would call your API to get overdue books
        // const response = await fetch(API_URL);
        // const data = await response.json();
        
        // Mock data for demonstration
        const mockData: Book[] = [
          { 
            id: 1, 
            title: 'Advanced Mathematics', 
            author: 'John Smith',
            isbn: '978-0123456789', 
            borrowedBy: 'sarah.johnson@example.com',
            dueDate: '2024-01-01', 
            daysOverdue: 37, 
            fine: 18.50,
            available: false,
            status: 'overdue'
          },
          { 
            id: 2, 
            title: 'Physics Fundamentals', 
            author: 'Jane Doe',
            isbn: '978-0987654321', 
            borrowedBy: 'mike.wilson@example.com',
            dueDate: '2024-01-15', 
            daysOverdue: 23, 
            fine: 11.50,
            available: false,
            status: 'overdue'
          },
          { 
            id: 3, 
            title: 'Chemistry Lab Manual', 
            author: 'Robert Brown',
            isbn: '978-0456789123', 
            borrowedBy: 'emma.davis@example.com',
            dueDate: '2024-02-01', 
            daysOverdue: 6, 
            fine: 3.00,
            available: false,
            status: 'overdue'
          },
        ];
        
        setOverdueBooks(mockData);
      } catch (error) {
        console.error('Error fetching overdue books:', error);
        toast({
          title: 'Error',
          description: 'Failed to load overdue books. Please try again later.',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchOverdueBooks();
  }, []);

  const getSeverityColor = (daysOverdue?: number) => {
    if (!daysOverdue) return 'default';
    if (daysOverdue > 30) return 'destructive';
    if (daysOverdue > 14) return 'secondary';
    return 'default';
  };

  // Handle sending reminders
  const handleSendReminders = async (bookIds: number[] = []) => {
    if (!user) {
      toast({
        title: 'Error',
        description: 'You must be logged in to send reminders.',
        variant: 'destructive',
      });
      return;
    }

    setIsSending(true);
    try {
      // In a real app, you would call your API to send reminders
      // const response = await fetch(REMINDER_URL, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ 
      //     bookIds: bookIds.length > 0 ? bookIds : filteredBooks.map(book => book.id),
      //     senderId: user.id 
      //   })
      // });
      // const result = await response.json();

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: 'Success',
        description: `Reminder${bookIds.length === 1 ? '' : 's'} sent successfully.`,
      });
    } catch (error) {
      console.error('Error sending reminders:', error);
      toast({
        title: 'Error',
        description: 'Failed to send reminders. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSending(false);
    }
  };

  // Handle contacting borrower
  const handleContactBorrower = (email: string) => {
    if (!email) {
      toast({
        title: 'Error',
        description: 'No contact information available for this borrower.',
        variant: 'destructive',
      });
      return;
    }
    window.location.href = `mailto:${email}?subject=Overdue Book Reminder`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Filter books based on selected filter
  const filteredBooks = overdueBooks.filter(book => {
    if (filter === 'all') return true;
    if (filter === 'critical') return book.daysOverdue && book.daysOverdue > 30;
    if (filter === 'moderate') return book.daysOverdue && book.daysOverdue > 14 && book.daysOverdue <= 30;
    if (filter === 'recent') return book.daysOverdue && book.daysOverdue <= 14;
    return true;
  });

  const totalOverdue = filteredBooks.length;
  const totalFines = filteredBooks.reduce((sum, book) => sum + (book.fine || 0), 0);
  const criticalOverdue = filteredBooks.filter(book => book.daysOverdue && book.daysOverdue > 30).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Overdue Books</h1>
          <p className="text-sm text-muted-foreground">
            Manage and track overdue books and send reminders to users
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button 
            variant="outline" 
            onClick={() => handleSendReminders(filteredBooks.map(b => b.id))}
            disabled={filteredBooks.length === 0 || isSending}
          >
            {isSending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Mail className="w-4 h-4 mr-2" />
                Send Reminders ({filteredBooks.length})
              </>
            )}
          </Button>
          <Button 
            onClick={() => {
              // In a real app, this would generate a report
              toast({
                title: 'Report Generated',
                description: 'Overdue books report has been generated.'
              });
            }}
            disabled={filteredBooks.length === 0}
            className="bg-primary hover:bg-primary/90"
          >
            Generate Report
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-destructive" />
              <div>
                <p className="text-2xl font-bold">{totalOverdue}</p>
                <p className="text-sm text-muted-foreground">Total Overdue</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-8 h-8 text-warning" />
              <div>
                <p className="text-2xl font-bold">${totalFines.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Total Fines</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-8 h-8 text-destructive" />
              <div>
                <p className="text-2xl font-bold">{criticalOverdue}</p>
                <p className="text-sm text-muted-foreground">Critical (30+ days)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-destructive" />
              <span>Overdue Book Details</span>
              <Badge variant="outline" className="ml-2">
                {filteredBooks.length} {filteredBooks.length === 1 ? 'Book' : 'Books'}
              </Badge>
            </div>
            <Select 
              value={filter}
              onValueChange={setFilter}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Overdue</SelectItem>
                <SelectItem value="critical">Critical (30+ days)</SelectItem>
                <SelectItem value="moderate">Moderate (15-29 days)</SelectItem>
                <SelectItem value="recent">Recent (1-14 days)</SelectItem>
              </SelectContent>
            </Select>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredBooks.length === 0 ? (
            <div className="text-center py-8">
              <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-2 text-lg font-medium">No overdue books found</h3>
              <p className="text-sm text-muted-foreground">
                {filter === 'all' 
                  ? 'All books are up to date.' 
                  : 'No books match the selected filter.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBooks.map((book) => (
                <div key={book.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-medium">{book.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      by {book.author} {book.isbn && `• ISBN: ${book.isbn}`}
                    </p>
                    {book.borrowedBy && (
                      <p className="text-sm mt-1">
                        <span className="text-muted-foreground">Borrowed by:</span> {book.borrowedBy}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col sm:items-end mt-2 sm:mt-0 sm:ml-4">
                    {book.dueDate && (
                      <p className="text-sm">
                        <span className="text-muted-foreground">Due:</span> {new Date(book.dueDate).toLocaleDateString()}
                      </p>
                    )}
                    {book.daysOverdue !== undefined && book.daysOverdue > 0 && (
                      <p className="text-sm mt-1">
                        <Badge variant={getSeverityColor(book.daysOverdue)}>
                          {book.daysOverdue} {book.daysOverdue === 1 ? 'day' : 'days'} overdue
                        </Badge>
                      </p>
                    )}
                    {book.fine !== undefined && book.fine > 0 && (
                      <p className="font-medium mt-1">
                        <span className="text-muted-foreground">Fine:</span> ${book.fine.toFixed(2)}
                      </p>
                    )}
                    <div className="flex gap-2 mt-2">
                      <Button size="sm" variant="outline" onClick={() => handleSendReminders([book.id])}>
                        <Mail className="w-4 h-4 mr-1" />
                        Remind
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleContactBorrower(book.borrowedBy || '')}>
                        Contact
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default OverdueBooks;
