import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertTriangle, DollarSign, Calendar, Search, Mail, Phone } from 'lucide-react';

const OutstandingFees = () => {
  const outstandingFees = [
    { id: 1, student: 'Sarah Johnson', amount: 2500, description: 'Tuition Fee - Term 1', dueDate: '2024-02-15', daysOverdue: 23, lastReminder: '2024-02-20', contact: 'sarah.j@email.com' },
    { id: 2, student: 'Mike Wilson', amount: 300, description: 'Sports Activity Fee', dueDate: '2024-03-01', daysOverdue: 7, lastReminder: '2024-03-05', contact: 'mike.w@email.com' },
    { id: 3, student: 'Emma Davis', amount: 150, description: 'Library Fee', dueDate: '2024-01-30', daysOverdue: 38, lastReminder: '2024-02-15', contact: 'emma.d@email.com' },
    { id: 4, student: 'John Smith', amount: 200, description: 'Lab Equipment Fee', dueDate: '2024-02-28', daysOverdue: 10, lastReminder: null, contact: 'john.s@email.com' },
    { id: 5, student: 'Lisa Brown', amount: 1800, description: 'Tuition Fee - Term 1', dueDate: '2024-01-15', daysOverdue: 53, lastReminder: '2024-02-01', contact: 'lisa.b@email.com' },
  ];

  const getSeverityColor = (daysOverdue: number) => {
    if (daysOverdue > 30) return 'destructive';
    if (daysOverdue > 14) return 'secondary';
    return 'default';
  };

  const getSeverityLabel = (daysOverdue: number) => {
    if (daysOverdue > 30) return 'Critical';
    if (daysOverdue > 14) return 'High';
    return 'Medium';
  };

  const totalOutstanding = outstandingFees.reduce((sum, fee) => sum + fee.amount, 0);
  const criticalCount = outstandingFees.filter(fee => fee.daysOverdue > 30).length;
  const averageDaysOverdue = Math.round(outstandingFees.reduce((sum, fee) => sum + fee.daysOverdue, 0) / outstandingFees.length);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Outstanding Fees</h1>
        <div className="flex gap-2">
          <Button variant="outline">
            <Mail className="w-4 h-4 mr-2" />
            Send All Reminders
          </Button>
          <Button className="bg-primary hover:bg-primary-dark">
            Generate Report
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-8 h-8 text-destructive" />
              <div>
                <p className="text-2xl font-bold">${totalOutstanding.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Total Outstanding</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-8 h-8 text-warning" />
              <div>
                <p className="text-2xl font-bold">{criticalCount}</p>
                <p className="text-sm text-muted-foreground">Critical Cases (30+ days)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-8 h-8 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{averageDaysOverdue}</p>
                <p className="text-sm text-muted-foreground">Avg Days Overdue</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Search & Filter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Input placeholder="Search by student name or description" className="w-full" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Outstanding</SelectItem>
                <SelectItem value="critical">Critical (30+ days)</SelectItem>
                <SelectItem value="high">High Priority (15-29 days)</SelectItem>
                <SelectItem value="medium">Medium Priority (1-14 days)</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Outstanding Fee Details
            </div>
            <Select defaultValue="priority">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="priority">By Priority</SelectItem>
                <SelectItem value="amount-high">Highest Amount</SelectItem>
                <SelectItem value="amount-low">Lowest Amount</SelectItem>
                <SelectItem value="overdue">Most Overdue</SelectItem>
              </SelectContent>
            </Select>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {outstandingFees.map((fee) => (
              <div key={fee.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  <AlertTriangle className={`w-6 h-6 ${fee.daysOverdue > 30 ? 'text-destructive' : fee.daysOverdue > 14 ? 'text-warning' : 'text-muted-foreground'}`} />
                  <div>
                    <h3 className="font-medium text-foreground">{fee.student}</h3>
                    <p className="text-sm text-muted-foreground">{fee.description}</p>
                    <p className="text-xs text-muted-foreground">
                      Due: {fee.dueDate} • {fee.daysOverdue} days overdue
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {fee.lastReminder 
                        ? `Last reminder: ${fee.lastReminder}` 
                        : 'No reminders sent'
                      }
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-lg font-bold text-destructive">${fee.amount.toLocaleString()}</p>
                    <Badge variant={getSeverityColor(fee.daysOverdue)}>
                      {getSeverityLabel(fee.daysOverdue)}
                    </Badge>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button size="sm" variant="outline">
                      <Mail className="w-4 h-4 mr-1" />
                      Email
                    </Button>
                    <Button size="sm" variant="outline">
                      <Phone className="w-4 h-4 mr-1" />
                      Call
                    </Button>
                    <Button size="sm" className="bg-primary hover:bg-primary-dark">
                      Payment Plan
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OutstandingFees;
