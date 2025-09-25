import * as React from 'react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, StickyNote, Pin, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

// Type for our note data
interface Note {
  id: string;
  title: string;
  content: string;
  subject: string;
  createdAt: Date;
  isPinned: boolean;
}

// Key for localStorage operations
const STORAGE_KEY = 'student-notes';

const Notes: React.FC = () => {
  // State management
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load notes from localStorage on component mount
  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem(STORAGE_KEY);
      if (savedNotes) {
        const parsedNotes = JSON.parse(savedNotes);
        // Ensure the parsed notes match our Note type
        if (Array.isArray(parsedNotes)) {
          setNotes(parsedNotes.map(note => ({
            ...note,
            createdAt: new Date(note.createdAt)
          })));
        }
      }
    } catch (error) {
      console.error('Failed to load notes:', error);
      toast.error('Failed to load notes. Please refresh the page.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveNotesToStorage = (notesToSave: Note[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notesToSave));
    } catch (error) {
      console.error('Failed to save notes:', error);
      throw new Error('Failed to save notes. Please try again.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();
    const trimmedSubject = subject.trim();
    
    if (!trimmedTitle || !trimmedContent) {
      toast.error('Title and content are required');
      return;
    }

    try {
      const newNote: Note = {
        id: editingId || Date.now().toString(),
        title: trimmedTitle,
        content: trimmedContent,
        subject: trimmedSubject || 'General',
        createdAt: editingId ? notes.find(n => n.id === editingId)?.createdAt || new Date() : new Date(),
        isPinned: editingId ? notes.find(n => n.id === editingId)?.isPinned || false : false,
      };

      const updatedNotes = editingId
        ? notes.map(note => note.id === editingId ? newNote : note)
        : [newNote, ...notes];
      
      setNotes(updatedNotes);
      saveNotesToStorage(updatedNotes);
      
      // Reset form
      setTitle('');
      setContent('');
      setSubject('');
      setEditingId(null);
      
      toast.success(`Note ${editingId ? 'updated' : 'created'} successfully`);
    } catch (error) {
      console.error('Error saving note:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to save note');
    }
  };

  const handleEdit = (note: Note) => {
    setTitle(note.title);
    setContent(note.content);
    setSubject(note.subject);
    setEditingId(note.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    try {
      const updatedNotes = notes.filter(note => note.id !== id);
      setNotes(updatedNotes);
      saveNotesToStorage(updatedNotes);
      
      if (editingId === id) {
        setTitle('');
        setContent('');
        setSubject('');
        setEditingId(null);
      }
      
      toast.success('Note deleted successfully');
    } catch (error) {
      console.error('Error deleting note:', error);
      toast.error('Failed to delete note. Please try again.');
    }
  };

  const togglePin = (id: string) => {
    try {
      const updatedNotes = notes.map(note => 
        note.id === id ? { ...note, isPinned: !note.isPinned } : note
      );
      setNotes(updatedNotes);
      saveNotesToStorage(updatedNotes);
    } catch (error) {
      console.error('Error toggling pin:', error);
      toast.error('Failed to update note. Please try again.');
    }
  };

  // Filter and sort notes based on search term and active tab
  const filteredNotes = React.useMemo(() => {
    if (!notes || !Array.isArray(notes)) return [];
    
    const searchLower = searchTerm.toLowerCase();
    
    return notes.filter((note: Note) => {
      const matchesSearch = note.title.toLowerCase().includes(searchLower) ||
                          (note.content && note.content.toLowerCase().includes(searchLower)) ||
                          (note.subject && note.subject.toLowerCase().includes(searchLower));
      
      if (activeTab === 'all') return matchesSearch;
      if (activeTab === 'pinned') return note.isPinned && matchesSearch;
      return note.subject && note.subject.toLowerCase() === activeTab.toLowerCase() && matchesSearch;
    });
  }, [notes, searchTerm, activeTab]);

  // Get unique subjects from notes
  const subjects = React.useMemo(() => {
    if (!notes || !Array.isArray(notes)) return [];
    return [...new Set(notes.map((note: Note) => note.subject).filter(Boolean))];
  }, [notes]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading your notes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">My Notes</h1>
        <div className="relative w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search notes..."
            className="pl-8 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="all" onValueChange={setActiveTab}>
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Notes</TabsTrigger>
          <TabsTrigger value="pinned">Pinned</TabsTrigger>
          {subjects.map(subject => (
            <TabsTrigger key={subject} value={subject}>
              {subject}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>{editingId ? 'Edit Note' : 'Create New Note'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="title" className="text-sm font-medium mb-1 block">
                  Title
                </label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Note title"
                  className="w-full"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="text-sm font-medium mb-1 block">
                  Subject (optional)
                </label>
                <Input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Math, Science, History"
                  className="w-full"
                  list="subjects"
                />
                <datalist id="subjects">
                  {subjects.map(sub => (
                    <option key={sub} value={sub} />
                  ))}
                </datalist>
              </div>
              
              <div>
                <label htmlFor="content" className="text-sm font-medium mb-1 block">
                  Content
                </label>
                <Textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your note here..."
                  className="min-h-[120px] w-full"
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                {editingId && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setTitle('');
                      setContent('');
                      setSubject('');
                      setEditingId(null);
                    }}
                  >
                    Cancel
                  </Button>
                )}
                <Button type="submit">
                  {editingId ? 'Update Note' : 'Save Note'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {filteredNotes.map((note) => (
          <Card key={note.id} className="relative group">
            <div className="absolute top-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleEdit(note)}
              >
                <Edit2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => togglePin(note.id)}
              >
                <Pin className={`h-4 w-4 ${note.isPinned ? 'text-foreground' : ''}`} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive"
                onClick={() => handleDelete(note.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{note.title}</CardTitle>
                {note.isPinned && <Pin className="h-4 w-4 text-yellow-500" />}
              </div>
              <div className="text-sm text-muted-foreground">
                {note.subject} • {new Date(note.createdAt).toLocaleDateString()}
              </div>
            </CardHeader>
            <CardContent>
              <div className="whitespace-pre-line text-sm">
                {note.content.length > 150
                  ? `${note.content.substring(0, 150)}...`
                  : note.content}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredNotes.length === 0 && (
        <div className="text-center py-12">
          <StickyNote className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-medium">No notes found</h3>
          <p className="text-muted-foreground mt-2">
            {searchTerm ? 'Try a different search term' : 'Create your first note to get started'}
          </p>
        </div>
      )}
    </div>
  );
};

export default Notes;