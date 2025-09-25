import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { format, addDays, differenceInDays, parseISO, isAfter } from 'date-fns';
import { Loader2, Search as SearchIcon, Plus, BookOpen, Check, X, Book as BookIcon, Calendar, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { API_BASE_URL } from "@/lib/api";

export interface Book {
  id: number;
  title: string;
  author: string;
  isbn?: string;
  available: boolean;
  dueDate?: string;
  borrowedBy?: string;
  status?: 'borrowed' | 'overdue' | 'returned';
  category?: string;
  publishedYear?: number;
  daysOverdue?: number;
  fine?: number;
  borrowerName?: string;
  borrowerEmail?: string;
}

const API_URL = `${API_BASE_URL}/api/books`;
const OVERDUE_DAYS_LIMIT = 0; // Consider a book overdue if due date has passed
const DAILY_FINE_RATE = 0.5; // $0.50 per day fine for overdue books
const BORROW_PERIOD_DAYS = 14; // Standard borrowing period

// Process book status to determine if overdue and calculate fines
const processBookStatus = (books: Book[]): Book[] => {
  const today = new Date();
  return books.map(book => {
    if (!book.dueDate) return { ...book, available: true };
    
    const dueDate = parseISO(book.dueDate);
    const daysOverdue = differenceInDays(today, dueDate);
    
    if (daysOverdue > 0) {
      const fine = parseFloat((daysOverdue * 0.50).toFixed(2));
      return { 
        ...book, 
        status: 'overdue',
        daysOverdue,
        fine,
        available: false 
      };
    }
    
    return { 
      ...book, 
      status: 'borrowed',
      daysOverdue: 0,
      fine: 0,
      available: false 
    };
  });
};

const Library = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  // Track loading states
  const [isAddingBook, setIsAddingBook] = useState(false);
  const [bookProcessing, setBookProcessing] = useState<Record<number, boolean>>({});
  
  // Refs
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  
  // Function to check if a book is currently being processed
  const isBookProcessing = (bookId: number | string): boolean => {
    if (bookId === 'addBook') return isAddingBook;
    return !!bookProcessing[Number(bookId)];
  };
  
  const [showAddBook, setShowAddBook] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    publishedYear: new Date().getFullYear(),
    available: true
  });

  // Fetch books from API
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setIsLoading(true);
        
        // Mock data for demonstration
        const mockBooks: Book[] = [
          { 
            id: 1, 
            title: 'Introduction to Calculus', 
            author: 'James Stewart', 
            isbn: '978-1285741550',
            dueDate: format(addDays(new Date(), 14), 'yyyy-MM-dd'), 
            status: 'borrowed', 
            available: false, 
            category: 'Mathematics',
            publishedYear: 2015,
            borrowerName: 'John Doe',
            borrowerEmail: 'john.doe@example.com'
          },
          { 
            id: 2, 
            title: 'Physics Principles', 
            author: 'David Halliday',
            isbn: '978-1118230718',
            dueDate: '2024-01-20', 
            status: 'overdue', 
            available: false, 
            category: 'Physics',
            publishedYear: 2013,
            daysOverdue: 30,
            fine: 15.00,
            borrowerName: 'Jane Smith',
            borrowerEmail: 'jane.smith@example.com'
          },
          { 
            id: 3, 
            title: 'Chemistry Today', 
            author: 'T.R. Dickson',
            isbn: '978-1305960060',
            available: true,
            category: 'Chemistry',
            publishedYear: 2017
          },
          { 
            id: 4, 
            title: 'Advanced Biology', 
            author: 'Neil Campbell',
            isbn: '978-0321775658',
            available: true,
            category: 'Biology',
            publishedYear: 2017
          },
          { 
            id: 5, 
            title: 'World History', 
            author: 'William Duiker',
            isbn: '978-1305090729',
            available: true,
            category: 'History',
            publishedYear: 2019
          },
          { 
            id: 6, 
            title: 'English Literature', 
            author: 'Norton Anthology',
            isbn: '978-0393603092',
            available: false,
            category: 'Literature',
            publishedYear: 2018,
            dueDate: format(addDays(new Date(), 7), 'yyyy-MM-dd'),
            status: 'borrowed',
            borrowerName: 'Alice Johnson',
            borrowerEmail: 'alice.johnson@example.com'
          }
        ];
        
        setBooks(processBookStatus(mockBooks));
      } catch (error) {
        console.error('Error fetching books:', error);
        toast({
          title: 'Error',
          description: 'Failed to fetch books. Using demo data.',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooks();
  }, [toast]);

  // Filter books based on search term, category, and status
  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (book.isbn && book.isbn.includes(searchTerm));
    
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    
    const matchesStatus = 
      statusFilter === 'all' ||
      (statusFilter === 'available' && book.available) ||
      (statusFilter === 'borrowed' && !book.available && book.status === 'borrowed') ||
      (statusFilter === 'overdue' && book.status === 'overdue');
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Remove duplicate isBookProcessing function
  

  // Get unique categories for filter
  const categories = ['all', ...new Set(books.map(book => book.category).filter(Boolean))];

  // Handle book borrowing
  const handleBorrow = async (bookId: number) => {
    try {
      setBookProcessing(prev => ({ ...prev, [bookId]: true }));
      
      // In a real app, you would make an API call here
      // const response = await fetch(`${API_URL}/${bookId}/borrow`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ userId: user?.id })
      // });
      // const data = await response.json();
      
      // For demo, just update the local state
      setBooks(prevBooks => 
        prevBooks.map(book => 
          book.id === bookId 
            ? { 
                ...book, 
                available: false, 
                dueDate: format(addDays(new Date(), 14), 'yyyy-MM-dd'),
                status: 'borrowed',
                borrowerName: user?.name || 'Current User',
                borrowerEmail: user?.email || 'user@example.com'
              } 
            : book
        )
      );
      
      toast({
        title: 'Success',
        description: 'Book borrowed successfully!',
        variant: 'default',
      });
    } catch (error) {
      console.error('Error borrowing book:', error);
      toast({
        title: 'Error',
        description: 'Failed to borrow book. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setBookProcessing(prev => ({ ...prev, [bookId]: false }));
    }
  };

  // Send reminder for overdue book
  const handleSendReminder = async (book: Book) => {
    if (!book.borrowerEmail) {
      toast({
        title: 'Error',
        description: 'No borrower email available for this book.',
        variant: 'destructive',
      });
      return;
    }

    // Ensure we have a valid book ID
    if (!book.id) {
      toast({
        title: 'Error',
        description: 'Invalid book information. Please try again.',
        variant: 'destructive',
      });
      return;
    }

    try {
      // Set loading state for this specific book
      setBookProcessing(prev => ({
        ...prev,
        [book.id]: true
      }));
      
      // In a real app, you would call your API here to send the reminder email
      // Example API call:
      // const response = await fetch(`${API_URL}/${book.id}/remind`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     bookId: book.id,
      //     borrowerEmail: book.borrowerEmail,
      //     title: book.title,
      //     daysOverdue: book.daysOverdue,
      //     fine: book.fine
      //   })
      // });
      // if (!response.ok) throw new Error('Failed to send reminder');
      
      // Simulate API call with a delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success message
      toast({
        title: 'Reminder Sent',
        description: `Reminder sent to ${book.borrowerEmail} about the overdue book "${book.title}".`,
      });
      
      // Log the reminder (in a real app, this would be handled by the backend)
      console.log('Reminder sent:', {
        bookId: book.id,
        title: book.title,
        borrowerEmail: book.borrowerEmail,
        dueDate: book.dueDate,
        daysOverdue: book.daysOverdue,
        fine: book.fine,
        timestamp: new Date().toISOString()
      });
      
    } catch (error) {
      console.error('Error sending reminder:', error);
      toast({
        title: 'Error',
        description: 'Failed to send reminder. Please try again.',
        variant: 'destructive',
      });
    } finally {
      // Clear loading state
      setBookProcessing(prev => ({
        ...prev,
        [book.id]: false
      }));
    }
  };

  // Handle book deletion
  const handleDeleteBook = async (bookId: number) => {
    if (!window.confirm('Are you sure you want to delete this book? This action cannot be undone.')) {
      return;
    }
    
    try {
      setBookProcessing(prev => ({ ...prev, [bookId]: true }));
      
      // In a real app, you would make an API call here
      // await fetch(`${API_URL}/${bookId}`, { method: 'DELETE' });
      
      // For demo, update local state
      setBooks(prevBooks => prevBooks.filter(book => book.id !== bookId));
      
      toast({
        title: 'Success',
        description: 'Book deleted successfully!',
      });
    } catch (error) {
      console.error('Error deleting book:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete book. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setBookProcessing(prev => ({ ...prev, [bookId]: false }));
    }
  };

  // Handle editing a book
  const handleEditBook = (book: Book) => {
    setEditingBook(book);
    setNewBook({
      title: book.title,
      author: book.author,
      isbn: book.isbn || '',
      category: book.category || '',
      publishedYear: book.publishedYear || new Date().getFullYear(),
      available: book.available
    });
    setShowAddBook(true);
  };

  // Handle book return
  const handleReturn = async (bookId: number) => {
    try {
      setBookProcessing(prev => ({ ...prev, [bookId]: true }));
      
      // In a real app, you would make an API call here
      // const response = await fetch(`${API_URL}/${bookId}/return`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' }
      // });
      // const data = await response.json();
      
      // For demo, just update the local state
      setBooks(prevBooks => 
        prevBooks.map(book => 
          book.id === bookId 
            ? { 
                ...book, 
                available: true, 
                dueDate: undefined,
                status: 'returned',
                borrowerName: undefined,
                borrowerEmail: undefined,
                daysOverdue: 0,
                fine: 0
              } 
            : book
        )
      );
      
      toast({
        title: 'Success',
        description: 'Book returned successfully!',
        variant: 'default',
      });
    } catch (error) {
      console.error('Error returning book:', error);
      toast({
        title: 'Error',
        description: 'Failed to return book. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setBookProcessing(prev => ({ ...prev, [bookId]: false }));
    }
  };

  // Reset the form
  const resetForm = () => {
    setNewBook({
      title: '',
      author: '',
      isbn: '',
      category: '',
      publishedYear: new Date().getFullYear(),
      available: true
    });
    setEditingBook(null);
  };

  // Handle adding/updating a book
  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsAddingBook(true);
      const isEdit = !!editingBook;
      
      // In a real app, you would make an API call here
      // const url = isEdit ? `${API_URL}/${editingBook.id}` : API_URL;
      // const method = isEdit ? 'PUT' : 'POST';
      // const response = await fetch(url, {
      //   method,
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(newBook)
      // });
      // const data = await response.json();
      
      // For demo, update local state
      if (isEdit && editingBook) {
        setBooks(prevBooks => 
          prevBooks.map(book => 
            book.id === editingBook.id 
              ? { ...newBook, id: editingBook.id, status: newBook.available ? 'available' : 'borrowed' } 
              : book
          )
        );
        toast({
          title: 'Success',
          description: 'Book updated successfully!',
        });
      } else {
        const newId = Math.max(0, ...books.map(b => b.id)) + 1;
        const bookToAdd = {
          ...newBook,
          id: newId,
          status: 'available' as const,
          available: true
        };
        setBooks(prevBooks => [...prevBooks, bookToAdd]);
        toast({
          title: 'Success',
          description: 'Book added successfully!',
        });
      }
      
      setShowAddBook(false);
      resetForm();
      
      // For demo, just update the local state
      const newBookWithId = {
        ...newBook,
        id: Math.max(0, ...books.map(b => b.id)) + 1, // Generate a new ID
        available: true
      };
      
      setBooks(prevBooks => [...prevBooks, newBookWithId]);
      setNewBook({
        title: '',
        author: '',
        isbn: '',
        category: '',
        publishedYear: new Date().getFullYear(),
        available: true
      });
      setShowAddBook(false);
      
      toast({
        title: 'Success',
        description: 'Book added successfully!',
        variant: 'default',
      });
    } catch (error) {
      console.error('Error saving book:', error);
      toast({
        title: 'Error',
        description: isEdit ? 'Failed to update book.' : 'Failed to add book. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsAddingBook(false);
    }
  };

  // Handle quick actions
  const handleQuickAction = (action: string) => {
    switch(action) {
      case 'search':
        // Focus the search input using ref
        if (searchInputRef.current) {
          searchInputRef.current.focus();
          // If search term is empty, clear any existing search
          if (!searchTerm) {
            searchInputRef.current.select();
          } else {
            // If there's a search term, clear it
            setSearchTerm('');
          }
        }
        break;
      
      case 'issueReturn':
        // Toggle between showing all books and borrowed books
        setStatusFilter(prev => {
          const newFilter = prev === 'borrowed' ? 'all' : 'borrowed';
          toast({
            title: newFilter === 'borrowed' ? 'Showing Borrowed Books' : 'Showing All Books',
            description: newFilter === 'borrowed' ? 'Displaying all borrowed books' : 'Displaying all books',
          });
          return newFilter;
        });
        break;
      
      case 'addBook':
        setShowAddBook(true);
        break;
      
      case 'generateReport':
        try {
          // Generate a simple report
          const reportData = {
            totalBooks: books.length,
            availableBooks: books.filter(b => b.available).length,
            borrowedBooks: books.filter(b => !b.available && b.status === 'borrowed').length,
            overdueBooks: books.filter(b => b.status === 'overdue').length,
            totalFines: books
              .filter(b => b.status === 'overdue' && b.fine)
              .reduce((sum, book) => sum + (book.fine || 0), 0)
              .toFixed(2)
          };
          
          // Create and download report
          const report = `Library Report - ${new Date().toLocaleDateString()}
=================================
Total Books: ${reportData.totalBooks}
Available: ${reportData.availableBooks}
Borrowed: ${reportData.borrowedBooks}
Overdue: ${reportData.overdueBooks}
Total Fines: $${reportData.totalFines}
=================================`;
          
          const blob = new Blob([report], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `library-report-${new Date().toISOString().split('T')[0]}.txt`;
          document.body.appendChild(a);
          a.click();
          
          // Clean up
          setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          }, 100);
          
          toast({
            title: 'Report Generated',
            description: 'Library report has been downloaded.',
          });
        } catch (error) {
          console.error('Error generating report:', error);
          toast({
            title: 'Error',
            description: 'Failed to generate report. Please try again.',
            variant: 'destructive',
          });
        }
        break;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Quick Access Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Button 
          variant="outline" 
          className="flex flex-col items-center justify-center h-24 p-4 text-center"
          onClick={() => handleQuickAction('search')}
        >
          <SearchIcon className="h-6 w-6 mb-2" />
          <span>Search Books</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="flex flex-col items-center justify-center h-24 p-4 text-center"
          onClick={() => handleQuickAction('issueReturn')}
        >
          <BookOpen className="h-6 w-6 mb-2" />
          <span>Issue/Return</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="flex flex-col items-center justify-center h-24 p-4 text-center"
          onClick={() => handleQuickAction('addBook')}
          disabled={isBookProcessing('addBook')}
        >
          <Plus className="h-6 w-6 mb-2" />
          <span>Add New Book</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="flex flex-col items-center justify-center h-24 p-4 text-center"
          onClick={() => handleQuickAction('generateReport')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 mb-2">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" x2="8" y1="13" y2="13"></line>
            <line x1="16" x2="8" y1="17" y2="17"></line>
            <line x1="10" x2="8" y1="9" y2="9"></line>
          </svg>
          <span>Generate Report</span>
        </Button>
      </div>

      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-2">
          <BookIcon className="h-6 w-6" />
          <h1 className="text-2xl font-bold">Library</h1>
        </div>
        {(user?.role === 'admin' || user?.role === 'librarian') && (
          <Button 
            onClick={() => setShowAddBook(true)}
            disabled={isBookProcessing('addBook')}
          >
            {isBookProcessing('addBook') ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Adding...
              </>
            ) : (
              <>
                <Plus className="mr-2 h-4 w-4" />
                Add Book
              </>
            )}
          </Button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <div className="md:col-span-3">
          <div className="relative">
            <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              ref={searchInputRef}
              type="search"
              placeholder="Search books..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <select 
          className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category === 'all' ? 'All Categories' : category}
            </option>
          ))}
        </select>
      </div>

      {/* Quick Access Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Button 
          variant={statusFilter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setStatusFilter('all')}
        >
          All Books
        </Button>
        <Button 
          variant={statusFilter === 'available' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setStatusFilter('available')}
        >
          <Check className="mr-2 h-4 w-4" />
          Available
        </Button>
        <Button 
          variant={statusFilter === 'borrowed' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setStatusFilter('borrowed')}
        >
          <BookOpen className="mr-2 h-4 w-4" />
          Borrowed
        </Button>
        <Button 
          variant={statusFilter === 'overdue' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setStatusFilter('overdue')}
          className="text-red-600 dark:text-red-400"
        >
          <AlertCircle className="mr-2 h-4 w-4" />
          Overdue
        </Button>
      </div>

      {/* Add Book Modal */}
      {showAddBook && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Add New Book</h2>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setShowAddBook(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <form onSubmit={handleAddBook} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={newBook.title}
                  onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="author">Author *</Label>
                <Input
                  id="author"
                  value={newBook.author}
                  onChange={(e) => setNewBook({...newBook, author: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="isbn">ISBN</Label>
                <Input
                  id="isbn"
                  value={newBook.isbn}
                  onChange={(e) => setNewBook({...newBook, isbn: e.target.value})}
                  placeholder="Optional"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  value={newBook.category}
                  onChange={(e) => setNewBook({...newBook, category: e.target.value})}
                  placeholder="e.g., Fiction, Science, History"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="publishedYear">Published Year</Label>
                <Input
                  id="publishedYear"
                  type="number"
                  value={newBook.publishedYear}
                  onChange={(e) => setNewBook({...newBook, publishedYear: parseInt(e.target.value)})}
                  min="1000"
                  max={new Date().getFullYear()}
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowAddBook(false)}
                  disabled={isBookProcessing('addBook')}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isBookProcessing('addBook')}>
                  {isBookProcessing('addBook') ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Adding...
                    </>
                  ) : 'Add Book'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {filteredBooks.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-2 text-lg font-medium">No books found</h3>
          <p className="text-muted-foreground mt-1">
            {searchTerm || selectedCategory !== 'all' 
              ? 'Try adjusting your search or filter criteria.'
              : 'No books available in the library at the moment.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => (
            <Card key={book.id} className="overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg font-medium">{book.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{book.author}</p>
                  </div>
                  <Badge variant={book.available ? 'default' : 'secondary'}>
                    {book.available ? 'Available' : 'Borrowed'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2 text-sm">
                  {book.isbn && (
                    <div className="flex items-center">
                      <span className="text-muted-foreground">ISBN:</span>
                      <span className="ml-2 font-mono text-sm">{book.isbn}</span>
                    </div>
                  )}
                  {book.category && (
                    <div className="flex items-center">
                      <span className="text-muted-foreground">Category:</span>
                      <span className="ml-2">{book.category}</span>
                    </div>
                  )}
                  {book.publishedYear && (
                    <div className="flex items-center">
                      <span className="text-muted-foreground">Published:</span>
                      <span className="ml-2">{book.publishedYear}</span>
                    </div>
                  )}
                  {book.dueDate && (
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-muted-foreground mr-2" />
                      <span className={book.status === 'overdue' ? 'text-red-500 font-medium' : ''}>
                        Due: {format(parseISO(book.dueDate), 'MMM d, yyyy')}
                        {book.daysOverdue && book.daysOverdue > 0 && (
                          <span className="text-red-500 ml-1">
                            ({book.daysOverdue} day{book.daysOverdue > 1 ? 's' : ''} overdue)
                          </span>
                        )}
                      </span>
                    </div>
                  )}
                  {book.fine && book.fine > 0 && (
                    <div className="flex items-center">
                      <span className="text-red-500 font-medium">
                        Fine: ${book.fine.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {book.borrowerName && (
                    <div className="mt-2 pt-2 border-t">
                      <p className="text-xs text-muted-foreground">Borrowed by:</p>
                      <p className="text-sm">{book.borrowerName}</p>
                      {book.borrowerEmail && (
                        <p className="text-xs text-muted-foreground">{book.borrowerEmail}</p>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex justify-between items-center mt-4 space-x-2">
                  <div className="flex-1">
                    {book.available ? (
                      <Button 
                        variant="default" 
                        size="sm" 
                        className="w-full"
                        onClick={() => handleBorrow(book.id)}
                        disabled={isBookProcessing(book.id)}
                      >
                        {isBookProcessing(book.id) ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          'Borrow Book'
                        )}
                      </Button>
                    ) : (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        onClick={() => handleReturn(book.id)}
                        disabled={isBookProcessing(book.id)}
                      >
                        {isBookProcessing(book.id) ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Check className="mr-2 h-4 w-4" />
                            Return Book
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                  
                  {(user?.role === 'admin' || user?.role === 'librarian') && (
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-9 w-9"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditBook(book);
                        }}
                        disabled={isBookProcessing(book.id)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                          <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                          <path d="m13.5 6.5 4 4" />
                        </svg>
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 text-red-600 hover:text-red-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteBook(book.id);
                        }}
                        disabled={isBookProcessing(book.id)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                          <path d="M3 6h18" />
                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                        </svg>
                      </Button>
                    </div>
                  )}
                </div>
                {book.status === 'overdue' && (
                  <div className="mt-2 space-y-2">
                    <Button 
                      variant="destructive" 
                      size="sm" 
                      className="w-full"
                      onClick={() => handleSendReminder(book)}
                      disabled={isBookProcessing(book.id)}
                    >
                      {isBookProcessing(book.id) ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <AlertCircle className="mr-2 h-4 w-4" />
                          Send Reminder (${book.fine?.toFixed(2)})
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add Book Modal */}
      {showAddBook && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background p-6 rounded-lg w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Add New Book</h2>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setShowAddBook(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <form onSubmit={handleAddBook} className="space-y-4">
              <div>
                <label htmlFor="title">Title *</label>
                <Input
                  id="title"
                  value={newBook.title}
                  onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <label htmlFor="author">Author *</label>
                <Input
                  id="author"
                  value={newBook.author}
                  onChange={(e) => setNewBook({...newBook, author: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <label htmlFor="isbn">ISBN</label>
                <Input
                  id="isbn"
                  value={newBook.isbn}
                  onChange={(e) => setNewBook({...newBook, isbn: e.target.value})}
                  placeholder="Optional"
                />
              </div>
              
              <div>
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  value={newBook.category}
                  onChange={(e) => setNewBook({...newBook, category: e.target.value})}
                  placeholder="e.g., Fiction, Science, History"
                />
              </div>
              
              <div>
                <Label htmlFor="publishedYear">Published Year</Label>
                <Input
                  id="publishedYear"
                  type="number"
                  min="1800"
                  max={new Date().getFullYear()}
                  value={newBook.publishedYear}
                  onChange={(e) => setNewBook({...newBook, publishedYear: parseInt(e.target.value)})}
                />
              </div>
              
              <div className="flex justify-end space-x-2 pt-4">
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => setShowAddBook(false)}
                  disabled={isBookProcessing('addBook')}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="bg-primary hover:bg-primary-dark"
                  disabled={isBookProcessing('addBook') || !newBook.title || !newBook.author}
                >
                  {isBookProcessing('addBook') ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : null}
                  Add Book
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Library;