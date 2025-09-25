import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, MapPin } from 'lucide-react';

const Schedule = () => {
  const schedule = [
    { day: 'Monday', classes: [
      { time: '9:00 AM', subject: 'Mathematics', room: 'Room 204', teacher: 'Mr. Smith' },
      { time: '11:00 AM', subject: 'Physics', room: 'Lab 3', teacher: 'Dr. Johnson' },
      { time: '2:00 PM', subject: 'English', room: 'Room 101', teacher: 'Ms. Wilson' },
    ]},
    { day: 'Tuesday', classes: [
      { time: '10:00 AM', subject: 'Chemistry', room: 'Lab 1', teacher: 'Dr. Brown' },
      { time: '1:00 PM', subject: 'History', room: 'Room 301', teacher: 'Mr. Davis' },
      { time: '3:00 PM', subject: 'Biology', room: 'Lab 2', teacher: 'Ms. Taylor' },
    ]},
    { day: 'Wednesday', classes: [
      { time: '9:00 AM', subject: 'Mathematics', room: 'Room 204', teacher: 'Mr. Smith' },
      { time: '12:00 PM', subject: 'Art', room: 'Art Studio', teacher: 'Ms. Garcia' },
      { time: '2:00 PM', subject: 'Physical Education', room: 'Gymnasium', teacher: 'Coach Miller' },
    ]},
    { day: 'Thursday', classes: [
      { time: '10:00 AM', subject: 'Chemistry', room: 'Lab 1', teacher: 'Dr. Brown' },
      { time: '1:00 PM', subject: 'Music', room: 'Music Room', teacher: 'Mr. Anderson' },
      { time: '3:00 PM', subject: 'Computer Science', room: 'Lab 4', teacher: 'Ms. Lee' },
    ]},
    { day: 'Friday', classes: [
      { time: '9:00 AM', subject: 'Mathematics', room: 'Room 204', teacher: 'Mr. Smith' },
      { time: '11:00 AM', subject: 'English', room: 'Room 101', teacher: 'Ms. Wilson' },
      { time: '2:00 PM', subject: 'Study Hall', room: 'Library', teacher: 'Librarian' },
    ]},
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">My Schedule</h1>
        <Badge variant="outline" className="flex items-center">
          <Calendar className="w-4 h-4 mr-1" />
          Current Week
        </Badge>
      </div>

      <div className="grid gap-6">
        {schedule.map((day) => (
          <Card key={day.day}>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                {day.day}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {day.classes.map((classItem, index) => (
                  <div key={index} className="p-4 border border-border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-foreground">{classItem.subject}</h3>
                      <Badge variant="secondary">{classItem.time}</Badge>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {classItem.room}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {classItem.teacher}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Schedule;