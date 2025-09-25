import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Download, BarChart3, PieChart, X, ExternalLink, FilePieChart, BookOpen, DollarSign, Users } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface Report {
  title: string;
  description: string;
  type: 'academic' | 'attendance' | 'financial' | 'library';
  data?: any;
}

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const reports: Report[] = [
    { 
      title: 'Student Performance Report', 
      description: 'Detailed analysis of student grades and progress', 
      type: 'academic',
      data: {
        totalStudents: 125,
        averageGrade: 'B+',
        topPerformer: 'Sarah Johnson (97%)',
        subjects: [
          { name: 'Mathematics', average: 85 },
          { name: 'Science', average: 82 },
          { name: 'English', average: 88 },
          { name: 'History', average: 79 },
        ]
      }
    },
    { 
      title: 'Attendance Summary', 
      description: 'Monthly attendance statistics by class and student', 
      type: 'attendance',
      data: {
        overallAttendance: '94.5%',
        mostPunctualClass: 'Grade 10-A (98.2%)',
        leastPunctualClass: 'Grade 9-B (89.7%)',
        attendanceTrend: [
          { month: 'Jan', rate: 93.2 },
          { month: 'Feb', rate: 94.1 },
          { month: 'Mar', rate: 95.3 },
          { month: 'Apr', rate: 94.8 },
        ]
      }
    },
    { 
      title: 'Financial Report', 
      description: 'Revenue, expenses, and outstanding fees summary', 
      type: 'financial',
      data: {
        totalRevenue: '$245,678.90',
        totalExpenses: '$198,543.21',
        outstandingFees: '$32,456.78',
        profit: '$47,135.69',
        expenseBreakdown: [
          { category: 'Salaries', amount: 120000 },
          { category: 'Facilities', amount: 45000 },
          { category: 'Supplies', amount: 20543.21 },
          { category: 'Other', amount: 13000 },
        ]
      }
    },
    { 
      title: 'Library Usage Report', 
      description: 'Book circulation and library usage statistics', 
      type: 'library',
      data: {
        totalBooks: 12456,
        booksBorrowed: 3245,
        mostPopularBook: 'To Kill a Mockingbird',
        activeBorrowers: 1234,
        monthlyCheckouts: [
          { month: 'Jan', count: 1245 },
          { month: 'Feb', count: 1320 },
          { month: 'Mar', count: 1456 },
          { month: 'Apr', count: 1289 },
        ]
      }
    },
  ];

  const handleDownloadPDF = (report: Report) => {
    setIsGenerating(true);
    // Simulate PDF generation delay
    setTimeout(() => {
      setIsGenerating(false);
      toast.success(`Downloading ${report.title} as PDF`);
      // In a real app, this would trigger a file download
      // For now, we'll just show a success message
    }, 1500);
  };

  const handleViewDetails = (report: Report) => {
    setSelectedReport(report);
    setIsDialogOpen(true);
  };

  const getReportIcon = (type: string) => {
    switch (type) {
      case 'academic': return <BarChart3 className="w-5 h-5 mr-2" />;
      case 'attendance': return <PieChart className="w-5 h-5 mr-2" />;
      case 'financial': return <DollarSign className="w-5 h-5 mr-2" />;
      case 'library': return <BookOpen className="w-5 h-5 mr-2" />;
      default: return <FileText className="w-5 h-5 mr-2" />;
    }
  };

  const renderReportDetails = () => {
    if (!selectedReport) return null;
    
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Report Summary</h3>
        <div className="grid gap-4">
          {selectedReport.type === 'academic' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Total Students</p>
                  <p className="text-2xl font-bold">{selectedReport.data.totalStudents}</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Average Grade</p>
                  <p className="text-2xl font-bold">{selectedReport.data.averageGrade}</p>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Subject Averages</h4>
                <div className="space-y-2">
                  {selectedReport.data.subjects.map((subject: any, index: number) => (
                    <div key={index} className="flex items-center justify-between">
                      <span>{subject.name}</span>
                      <div className="w-1/2 flex items-center">
                        <div className="w-full bg-secondary rounded-full h-2.5 mr-2">
                          <div 
                            className="bg-primary h-2.5 rounded-full" 
                            style={{ width: `${subject.average}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-muted-foreground">{subject.average}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                <p><span className="font-medium">Top Performer:</span> {selectedReport.data.topPerformer}</p>
              </div>
            </>
          )}

          {selectedReport.type === 'attendance' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Overall Attendance</p>
                  <p className="text-2xl font-bold">{selectedReport.data.overallAttendance}</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Most Punctual Class</p>
                  <p className="text-lg font-medium">{selectedReport.data.mostPunctualClass}</p>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Monthly Attendance Trend</h4>
                <div className="flex justify-between items-end h-32">
                  {selectedReport.data.attendanceTrend.map((item: any, index: number) => (
                    <div key={index} className="flex flex-col items-center">
                      <div 
                        className="bg-primary w-8 rounded-t-sm" 
                        style={{ height: `${item.rate * 0.8}px` }}
                      ></div>
                      <span className="text-xs mt-1">{item.month}</span>
                      <span className="text-xs text-muted-foreground">{item.rate}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedReport.type === 'financial' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-xl font-bold">{selectedReport.data.totalRevenue}</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Outstanding Fees</p>
                  <p className="text-xl font-bold text-destructive">{selectedReport.data.outstandingFees}</p>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Expense Breakdown</h4>
                <div className="space-y-2">
                  {selectedReport.data.expenseBreakdown.map((item: any, index: number) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{item.category}</span>
                        <span>${item.amount.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${(item.amount / selectedReport.data.expenseBreakdown.reduce((sum: number, e: any) => sum + e.amount, 0)) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedReport.type === 'library' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Total Books</p>
                  <p className="text-2xl font-bold">{selectedReport.data.totalBooks.toLocaleString()}</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Active Borrowers</p>
                  <p className="text-2xl font-bold">{selectedReport.data.activeBorrowers.toLocaleString()}</p>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Monthly Checkouts</h4>
                <div className="flex justify-between items-end h-32">
                  {selectedReport.data.monthlyCheckouts.map((item: any, index: number) => (
                    <div key={index} className="flex flex-col items-center">
                      <div 
                        className="bg-primary w-8 rounded-t-sm" 
                        style={{ height: `${(item.count / Math.max(...selectedReport.data.monthlyCheckouts.map((m: any) => m.count))) * 80}px` }}
                      ></div>
                      <span className="text-xs mt-1">{item.month}</span>
                      <span className="text-xs text-muted-foreground">{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-sm">
                <p><span className="font-medium">Most Popular Book:</span> {selectedReport.data.mostPopularBook}</p>
                <p className="text-muted-foreground">{selectedReport.data.booksBorrowed.toLocaleString()} books currently borrowed</p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground">Generate and view detailed reports across all school departments</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {reports.map((report, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center text-lg">
                {getReportIcon(report.type)}
                {report.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-4">{report.description}</p>
              <div className="flex space-x-2">
                <Button 
                  size="sm" 
                  onClick={() => handleDownloadPDF(report)}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Generating...
                    </span>
                  ) : (
                    <>
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </>
                  )}
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => handleViewDetails(report)}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Report Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              {selectedReport && getReportIcon(selectedReport.type)}
              {selectedReport?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedReport?.description}
            </DialogDescription>
          </DialogHeader>
          {selectedReport && renderReportDetails()}
          <div className="flex justify-end pt-4">
            <Button 
              variant="outline" 
              className="mr-2"
              onClick={() => {
                if (selectedReport) handleDownloadPDF(selectedReport);
              }}
            >
              <Download className="w-4 h-4 mr-2" />
              Download Full Report
            </Button>
            <Button 
              onClick={() => setIsDialogOpen(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Reports;