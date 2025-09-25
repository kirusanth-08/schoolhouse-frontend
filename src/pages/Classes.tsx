import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Users, Clock, Plus } from 'lucide-react';

const Classes = () => {
  const classes = [
    { id: 1, name: 'Mathematics 101', students: 28, schedule: 'Mon, Wed, Fri - 9:00 AM', room: 'Room 204' },
    { id: 2, name: 'Physics Advanced', students: 22, schedule: 'Tue, Thu - 11:00 AM', room: 'Lab 3' },
    { id: 3, name: 'Chemistry Basics', students: 25, schedule: 'Mon, Wed - 2:00 PM', room: 'Lab 1' },
    { id: 4, name: 'Biology 201', students: 30, schedule: 'Tue, Thu, Fri - 10:00 AM', room: 'Room 301' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">My Classes</h1>
        <Button className="bg-primary hover:bg-primary-dark">
          <Plus className="w-4 h-4 mr-2" />
          Add Class
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {classes.map((classItem) => (
          <Card key={classItem.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <GraduationCap className="w-5 h-5 mr-2" />
                  {classItem.name}
                </div>
                <Badge variant="secondary">
                  <Users className="w-3 h-3 mr-1" />
                  {classItem.students}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 mr-2" />
                  {classItem.schedule}
                </div>
                <div className="text-sm text-muted-foreground">
                  📍 {classItem.room}
                </div>
                <div className="flex space-x-2 pt-2">
                  <Button size="sm" variant="outline">
                    View Students
                  </Button>
                  <Button size="sm" variant="outline">
                    Manage
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Classes;