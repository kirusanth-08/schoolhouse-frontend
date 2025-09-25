import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ClipboardList, TrendingUp, Edit, Trash2, Plus } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { AuthContext, UserRole } from '@/contexts/AuthContext';

// Mock parent-child relationships
const parentChildren: Record<string, string[]> = {
  'parent1': ['student1', 'student2'], // Parent with username 'parent1' has children with usernames 'student1' and 'student2'
};

// Mock student data with usernames
const mockStudents = {
  'student1': { name: 'Jane Doe' },
  'student2': { name: 'Mike Wilson' },
  'student3': { name: 'Emma Davis' },
};

const Grades = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useContext(AuthContext)!;
  
  const [allGrades] = useState([
    { 
      id: 1, 
      student: 'Jane Doe', 
      studentUsername: 'student1',
      subject: 'Mathematics', 
      assignment: 'Test 1', 
      grade: 'A', 
      score: 95, 
      date: '2024-01-15' 
    },
    { 
      id: 2, 
      student: 'Mike Wilson', 
      studentUsername: 'student2',
      subject: 'Physics', 
      assignment: 'Lab Report', 
      grade: 'B+', 
      score: 87, 
      date: '2024-01-14' 
    },
    { 
      id: 3, 
      student: 'Emma Davis', 
      studentUsername: 'student3',
      subject: 'Chemistry', 
      assignment: 'Quiz 2', 
      grade: 'A-', 
      score: 92, 
      date: '2024-01-13' 
    },
    { 
      id: 4, 
      student: 'John Smith', 
      studentUsername: 'student4',
      subject: 'Biology', 
      assignment: 'Project', 
      grade: 'B', 
      score: 85, 
      date: '2024-01-12' 
    },
  ]);

  // Filter grades based on user role and parent-child relationship
  const getFilteredGrades = () => {
    if (user?.role === 'parent' && user.username) {
      const children = parentChildren[user.username] || [];
      return allGrades.filter(grade => children.includes(grade.studentUsername));
    }
    return allGrades;
  };

  const [grades, setGrades] = useState(getFilteredGrades());
  
  // Update grades when user changes
  React.useEffect(() => {
    setGrades(getFilteredGrades());
  }, [user]);
  
  const [selectedSubject, setSelectedSubject] = useState('all');
  
  // Filter and memoize grades based on user role and filters
  const filteredGrades = React.useMemo(() => {
    let filtered = [...allGrades];
    
    // If user is a parent, only show their children's grades
    if (user?.role === 'parent' && user.username) {
      const children = parentChildren[user.username] || [];
      filtered = filtered.filter(grade => children.includes(grade.studentUsername));
    }
    
    // Apply subject filter
    if (selectedSubject !== 'all') {
      filtered = filtered.filter(grade => 
        grade.subject.toLowerCase() === selectedSubject.split(' ')[0].toLowerCase()
      );
    }
    
    return filtered;
  }, [allGrades, selectedSubject, user]);

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'default';
    if (grade.startsWith('B')) return 'secondary';
    if (grade.startsWith('C')) return 'secondary';
    return 'destructive';
  };

  const handleAddGrade = () => {
    if (user?.role !== 'parent') {
      navigate('/dashboard/add-grade');
    }
  };

  const handleEditGrade = (grade: any) => {
    if (user?.role !== 'parent') {
      navigate(`/dashboard/edit-grade/${grade.id}`, { state: { grade } });
    }
  };

  const handleDeleteGrade = (id: number) => {
    if (user?.role === 'parent') return;
    
    if (window.confirm('Are you sure you want to delete this grade?')) {
      // In a real app, you would make an API call to delete the grade
      console.log('Deleting grade:', id);
      toast({
        title: 'Success',
        description: 'Grade deleted successfully!',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">
          {user?.role === 'parent' ? 'My Child\'s Grades' : 'Grade Management'}
        </h1>
        {user?.role !== 'parent' && (
          <Button className="bg-primary hover:bg-primary-dark" onClick={handleAddGrade}>
            <Plus className="w-4 h-4 mr-2" />
            Add Grade
          </Button>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">89.2%</p>
                <p className="text-sm text-muted-foreground">Class Average</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <ClipboardList className="w-8 h-8 text-success" />
              <div>
                <p className="text-2xl font-bold">24</p>
                <p className="text-sm text-muted-foreground">Assignments Graded</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Edit className="w-8 h-8 text-warning" />
              <div>
                <p className="text-2xl font-bold">6</p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <ClipboardList className="w-5 h-5 mr-2" />
              Recent Grades
            </div>
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                <SelectItem value="math">Mathematics</SelectItem>
                <SelectItem value="physics">Physics</SelectItem>
                <SelectItem value="chemistry">Chemistry</SelectItem>
              </SelectContent>
            </Select>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredGrades.map((grade) => (
              <div key={grade.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="font-medium text-foreground">{grade.student}</h3>
                    <p className="text-sm text-muted-foreground">{grade.subject} - {grade.assignment}</p>
                    <p className="text-xs text-muted-foreground">{new Date(grade.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={getGradeColor(grade.grade)} className="px-3 py-1">
                    {grade.grade} ({grade.score}%)
                  </Badge>
                  {user?.role !== 'parent' && (
                    <>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleEditGrade(grade)}
                        title="Edit grade"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDeleteGrade(grade.id!)}
                        title="Delete grade"
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </>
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

export default Grades;