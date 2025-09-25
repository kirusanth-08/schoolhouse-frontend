import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DollarSign,
  TrendingUp,
  FileText,
  AlertCircle,
  CheckCircle,
  Clock,
  CreditCard,
  Users,
  BarChart3,
  Calculator,
} from 'lucide-react';

const FinancialDashboard = () => {
  // Mock data for financial dashboard
  const financialStats = {
    monthlyRevenue: 125000,
    outstandingFees: 45000,
    totalCollected: 890000,
    pendingPayments: 67,
    paidStudents: 1180,
    totalStudents: 1247,
  };

  const recentPayments = [
    { id: 1, student: 'Alice Johnson', amount: 2500, type: 'Tuition Fee', date: '2024-09-07', status: 'completed' },
    { id: 2, student: 'Bob Smith', amount: 1200, type: 'Lab Fee', date: '2024-09-06', status: 'completed' },
    { id: 3, student: 'Carol Williams', amount: 3000, type: 'Annual Fee', date: '2024-09-05', status: 'pending' },
  ];

  const overduePayments = [
    { id: 1, student: 'David Brown', amount: 2500, type: 'Tuition Fee', dueDate: '2024-08-30', daysOverdue: 8 },
    { id: 2, student: 'Emma Davis', amount: 1800, type: 'Hostel Fee', dueDate: '2024-08-25', daysOverdue: 13 },
    { id: 3, student: 'Frank Wilson', amount: 900, type: 'Library Fee', dueDate: '2024-08-20', daysOverdue: 18 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-success text-white';
      case 'pending': return 'bg-warning text-white';
      case 'overdue': return 'bg-destructive text-white';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="space-y-6">
      {/* Financial Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-financial" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-bold">${financialStats.monthlyRevenue.toLocaleString()}</p>
                <p className="text-xs text-success">+8% from last month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-success" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Collected</p>
                <p className="text-2xl font-bold">${financialStats.totalCollected.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">This year</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertCircle className="h-8 w-8 text-destructive" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Outstanding Fees</p>
                <p className="text-2xl font-bold">${financialStats.outstandingFees.toLocaleString()}</p>
                <p className="text-xs text-destructive">Needs collection</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-warning" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Pending Payments</p>
                <p className="text-2xl font-bold">{financialStats.pendingPayments}</p>
                <p className="text-xs text-warning">Awaiting processing</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-student" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Payment Rate</p>
                <p className="text-2xl font-bold">{Math.round((financialStats.paidStudents / financialStats.totalStudents) * 100)}%</p>
                <p className="text-xs text-muted-foreground">{financialStats.paidStudents} of {financialStats.totalStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-primary" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Average Fee</p>
                <p className="text-2xl font-bold">${Math.round(financialStats.totalCollected / financialStats.paidStudents)}</p>
                <p className="text-xs text-muted-foreground">Per student</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Payments */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Recent Payments
              </CardTitle>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
            <CardDescription>
              Latest fee payments from students
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{payment.student}</p>
                    <p className="text-sm text-muted-foreground">{payment.type}</p>
                    <p className="text-xs text-muted-foreground">{payment.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">${payment.amount.toLocaleString()}</p>
                    <Badge className={getStatusColor(payment.status)}>
                      {payment.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {payment.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                      {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Overdue Payments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertCircle className="w-5 h-5 mr-2 text-destructive" />
              Overdue Payments
            </CardTitle>
            <CardDescription>
              Payments that are past their due date
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {overduePayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 border border-destructive/20 bg-destructive/5 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{payment.student}</p>
                    <p className="text-sm text-muted-foreground">{payment.type}</p>
                    <p className="text-xs text-destructive">
                      Due: {payment.dueDate} • {payment.daysOverdue} days overdue
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg text-destructive">${payment.amount.toLocaleString()}</p>
                    <div className="flex space-x-1 mt-1">
                      <Button size="sm" variant="outline">
                        Send Notice
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Financial Management</CardTitle>
          <CardDescription>Quick access to financial operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <DollarSign className="w-6 h-6 mb-2" />
              Record Payment
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="w-6 h-6 mb-2" />
              Generate Invoice
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <BarChart3 className="w-6 h-6 mb-2" />
              Financial Report
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Calculator className="w-6 h-6 mb-2" />
              Fee Calculator
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FinancialDashboard;