import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { AddGradeForm } from '@/components/AddGradeForm';
import { useToast } from '@/components/ui/use-toast';

const AddGrade = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSaveGrade = async (gradeData: any) => {
    // In a real app, you would save this to your backend
    console.log('Saving grade:', gradeData);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Show success message
    toast({
      title: 'Success',
      description: 'Grade added successfully!',
    });
    
    // Navigate back to grades
    navigate('/dashboard/grades');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button 
          variant="outline" 
          size="icon" 
          onClick={() => navigate(-1)}
          className="shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Add New Grade</h1>
          <p className="text-sm text-muted-foreground">
            Enter the student's grade information
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Grade Information</CardTitle>
        </CardHeader>
        <CardContent>
          <AddGradeForm 
            onSave={handleSaveGrade} 
            onClose={() => navigate('/dashboard/grades')} 
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default AddGrade;
