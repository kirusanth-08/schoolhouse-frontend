import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { X } from 'lucide-react';

export interface GradeData {
  id?: number;
  student: string;
  subject: string;
  assignment: string;
  score: number;
  grade: string;
  date: string;
}

interface AddGradeFormProps {
  onClose: () => void;
  onSave: (grade: GradeData) => void;
  initialData?: GradeData;
}

export const AddGradeForm: React.FC<AddGradeFormProps> = ({ onClose, onSave, initialData }) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [formData, setFormData] = React.useState<GradeData>(
    initialData || {
      student: '',
      subject: '',
      assignment: '',
      score: 0,
      grade: '',
      date: new Date().toISOString().split('T')[0],
    }
  );

  const calculateGrade = (score: number): string => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'score' ? Number(value) : value,
      ...(name === 'score' && { grade: calculateGrade(Number(value)) })
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      onSave({
        ...formData,
        grade: formData.grade || calculateGrade(formData.score)
      });
      
      toast({
        title: 'Success',
        description: initialData ? 'Grade updated successfully!' : 'Grade added successfully!',
      });
      
      onClose();
    } catch (error) {
      console.error('Error saving grade:', error);
      toast({
        title: 'Error',
        description: 'Failed to save grade. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History'];
  const students = ['Sarah Johnson', 'Mike Wilson', 'Emma Davis', 'John Smith', 'Lisa Brown'];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="student">Student</Label>
          <Select
            value={formData.student}
            onValueChange={(value) => setFormData(prev => ({ ...prev, student: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select student" />
            </SelectTrigger>
            <SelectContent>
              {students.map(student => (
                <SelectItem key={student} value={student}>
                  {student}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject">Subject</Label>
          <Select
            value={formData.subject}
            onValueChange={(value) => setFormData(prev => ({ ...prev, subject: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select subject" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map(subject => (
                <SelectItem key={subject} value={subject}>
                  {subject}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="assignment">Assignment</Label>
        <Input
          id="assignment"
          name="assignment"
          value={formData.assignment}
          onChange={handleChange}
          placeholder="e.g., Test 1, Project, Quiz 2"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="score">Score (0-100)</Label>
          <Input
            id="score"
            name="score"
            type="number"
            min="0"
            max="100"
            value={formData.score || ''}
            onChange={handleChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="grade">Grade</Label>
          <div className="flex items-center space-x-2">
            <Input
              id="grade"
              name="grade"
              value={formData.grade}
              readOnly
              className="font-mono text-center font-bold"
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="date">Date</Label>
        <Input
          id="date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Saving...
            </>
          ) : (
            'Save Grade'
          )}
        </Button>
      </div>
    </form>
  );
};

export default AddGradeForm;
