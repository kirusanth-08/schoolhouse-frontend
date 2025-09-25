import React, { useState, useContext, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UserCheck, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { AuthContext } from '@/contexts/AuthContext';

interface Student {
  id: number;
  name: string;
  status: 'present' | 'absent';
  late: boolean;
}

// Mock parent-child relationships
const parentChildren: Record<string, string[]> = {
  'parent1': ['student1', 'student2'], // Parent with username 'parent1' has children with usernames 'student1' and 'student2'
};

// Mock student data with usernames and IDs
const mockStudents: Record<string, { id: number; name: string }> = {
  'student1': { id: 1, name: 'Sarah Johnson' },
  'student2': { id: 2, name: 'Mike Wilson' },
  'student3': { id: 3, name: 'Emma Davis' },
  'student4': { id: 4, name: 'John Smith' },
  'student5': { id: 5, name: 'Lisa Brown' },
};

// Mock attendance data with student usernames
const mockAttendance = [
  { id: 1, studentUsername: 'student1', name: 'Sarah Johnson', status: 'present', date: '2024-02-15', late: false },
  { id: 2, studentUsername: 'student2', name: 'Mike Wilson', status: 'absent', date: '2024-02-15', late: false },
  { id: 3, studentUsername: 'student3', name: 'Emma Davis', status: 'present', date: '2024-02-15', late: true },
  { id: 4, studentUsername: 'student4', name: 'John Smith', status: 'present', date: '2024-02-15', late: false },
  { id: 5, studentUsername: 'student5', name: 'Lisa Brown', status: 'present', date: '2024-02-15', late: false },
];

const Attendance = () => {
  const { user } = useContext(AuthContext)!;
  const [selectedClass, setSelectedClass] = useState('math101');
  const [students, setStudents] = useState<Student[]>([]);
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize attendance data
  useEffect(() => {
    const fetchAttendance = async () => {
      setIsLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Filter attendance based on user role
        let filteredAttendance = [...mockAttendance];
        
        // If user is a parent, only show their children's attendance
        if (user?.role === 'parent' && user.username) {
          const childrenUsernames = parentChildren[user.username] || [];
          filteredAttendance = mockAttendance.filter(record => 
            childrenUsernames.includes(record.studentUsername)
          );
        }
        
        // Transform to Student format for the component
        const studentData: Student[] = filteredAttendance.map(record => ({
          id: record.id,
          name: record.name,
          status: record.status as 'present' | 'absent',
          late: record.late
        }));
        
        setStudents(studentData);
      } catch (error) {
        console.error('Error fetching students:', error);
        toast({
          title: 'Error',
          description: 'Failed to load student data.',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchAttendance();
  }, [user, toast]);

  const toggleAttendance = (studentId: number) => {
    setStudents(prevStudents => 
      prevStudents.map(student => 
        student.id === studentId 
          ? { 
              ...student, 
              status: student.status === 'present' ? 'absent' : 'present',
              // Reset late status when toggling to absent
              late: student.status === 'present' ? false : student.late
            } 
          : student
      )
    );
  };

  const handleSaveAttendance = async () => {
    setIsSaving(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, you would send this data to your backend
      console.log('Saving attendance:', {
        classId: selectedClass,
        date: new Date().toISOString(),
        students: students.map(s => ({
          id: s.id,
          status: s.status,
          late: s.late
        }))
      });
      
      toast({
        title: 'Success',
        description: 'Attendance saved successfully!',
        variant: 'default',
      });
    } catch (error) {
      console.error('Error saving attendance:', error);
      toast({
        title: 'Error',
        description: 'Failed to save attendance. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const getFilteredAttendance = () => {
    return [...students]; // In a real app, this would filter by date range
  };

  const filteredAttendance = getFilteredAttendance();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">
          {user?.role === 'parent' ? 'My Child\'s Attendance' : 'Attendance Management'}
        </h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <UserCheck className="w-5 h-5 mr-2" />
            Today's Attendance
          </CardTitle>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString()}
              </span>
            </div>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="math101">Mathematics 101</SelectItem>
                <SelectItem value="physics">Physics Advanced</SelectItem>
                <SelectItem value="chemistry">Chemistry Basics</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredAttendance.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No attendance records found</p>
              </div>
            ) : (
              filteredAttendance.map((student) => (
                <div key={student.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary/10 text-primary w-10 h-10 rounded-full flex items-center justify-center font-bold">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">{student.name}</h3>
                      {student.late && (
                        <Badge variant="secondary" className="text-xs">Late</Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Badge variant={student.status === 'present' ? 'default' : 'destructive'}>
                      {student.status === 'present' ? (
                        <CheckCircle className="w-3 h-3 mr-1" />
                      ) : (
                        <XCircle className="w-3 h-3 mr-1" />
                      )}
                      {student.status}
                    </Badge>
                    {user?.role !== 'parent' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toggleAttendance(student.id)}
                      >
                        Toggle
                      </Button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
          {user?.role !== 'parent' && (
            <div className="flex justify-end pt-4">
              <Button 
                className="bg-primary hover:bg-primary-dark"
                onClick={handleSaveAttendance}
                disabled={isSaving}
              >
                {isSaving ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving...
                  </>
                ) : 'Save Attendance'}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Attendance;