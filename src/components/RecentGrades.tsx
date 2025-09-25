import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, Trash2 } from 'lucide-react';

interface Grade {
  id: number;
  student: string;
  assignment: string;
  class: string;
  date: string;
  grade: string;
  score: number;
  feedback?: string;
}

interface RecentGradesProps {
  grades: Grade[];
  onEdit: (grade: Grade) => void;
  onDelete: (id: number) => void;
}

export function RecentGrades({ grades, onEdit, onDelete }: RecentGradesProps) {
  if (grades.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Grades</CardTitle>
          <CardDescription>No recent grades to display</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Grades</CardTitle>
        <CardDescription>Recently graded assignments</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {grades.map((grade) => (
            <div key={grade.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex-1">
                <h4 className="font-semibold">{grade.student}</h4>
                <p className="text-sm text-muted-foreground">{grade.assignment} • {grade.class}</p>
                <p className="text-sm text-muted-foreground">Graded: {grade.date}</p>
                <div className="mt-2 flex items-center space-x-2">
                  <Badge variant="outline" className="bg-primary/10 text-primary">
                    Grade: {grade.grade} ({grade.score}%)
                  </Badge>
                  {grade.feedback && (
                    <p className="text-sm text-muted-foreground">Feedback: {grade.feedback}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onEdit(grade)}
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Edit Grade
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this grade entry?')) {
                      onDelete(grade.id);
                    }
                  }}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
