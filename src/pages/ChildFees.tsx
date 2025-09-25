import React, { useState } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CreditCard, DollarSign, Calendar, Download } from 'lucide-react';

const ChildFees = () => {
  const { toast } = useToast();
  const [fees, setFees] = useState([
    { id: 1, description: 'Tuition Fee - Term 1', amount: 2500, dueDate: '2024-02-15', status: 'paid', paidDate: '2024-02-10' },
    { id: 2, description: 'Library Fee', amount: 150, dueDate: '2024-03-01', status: 'pending', paidDate: null },
    { id: 3, description: 'Sports Activity Fee', amount: 300, dueDate: '2024-03-15', status: 'overdue', paidDate: null },
    { id: 4, description: 'Lab Equipment Fee', amount: 200, dueDate: '2024-04-01', status: 'pending', paidDate: null },
  ]);

  const handlePayNow = async (feeId: number) => {
    try {
      // Simulate API call for payment processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update the fee status to paid
      setFees(prevFees => 
        prevFees.map(fee => 
          fee.id === feeId 
            ? { ...fee, status: 'paid', paidDate: new Date().toISOString().split('T')[0] }
            : fee
        )
      );
      
      toast({
        title: 'Payment Successful',
        description: 'Your payment has been processed successfully.',
        variant: 'default',
      });
    } catch (error) {
      console.error('Payment failed:', error);
      toast({
        title: 'Payment Failed',
        description: 'There was an error processing your payment. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleDownloadStatement = async () => {
    try {
      // In a real app, this would generate and download a PDF statement
      // For now, we'll simulate the download with a success message
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Create a mock PDF blob (in a real app, this would come from your backend)
      const blob = new Blob(['Mock PDF content - Statement of Fees'], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fee-statement-${new Date().toISOString().split('T')[0]}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: 'Download Started',
        description: 'Your statement is being downloaded.',
        variant: 'default',
      });
    } catch (error) {
      console.error('Download failed:', error);
      toast({
        title: 'Download Failed',
        description: 'There was an error downloading your statement. Please try again.',
        variant: 'destructive',
      });
    }
  };

  // Calculate totals based on current state
  const totalPaid = fees.filter(fee => fee.status === 'paid').reduce((sum, fee) => sum + fee.amount, 0);
  const totalPending = fees.filter(fee => fee.status !== 'paid').reduce((sum, fee) => sum + fee.amount, 0);
  const overdueCount = fees.filter(fee => fee.status === 'overdue').length;
  const [isProcessingPayment, setIsProcessingPayment] = useState<Record<number, boolean>>({});
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'default';
      case 'pending': return 'secondary';
      case 'overdue': return 'destructive';
      default: return 'secondary';
    }
  };

  // Totals are now calculated in the state section

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Child Fees</h1>
        <Button 
          className="bg-primary hover:bg-primary-dark"
          onClick={handleDownloadStatement}
        >
          <Download className="w-4 h-4 mr-2" />
          Download Statement
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-8 h-8 text-success" />
              <div>
                <p className="text-2xl font-bold">${totalPaid}</p>
                <p className="text-sm text-muted-foreground">Total Paid</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <CreditCard className="w-8 h-8 text-warning" />
              <div>
                <p className="text-2xl font-bold">${totalPending}</p>
                <p className="text-sm text-muted-foreground">Pending Amount</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-8 h-8 text-destructive" />
              <div>
                <p className="text-2xl font-bold">{overdueCount}</p>
                <p className="text-sm text-muted-foreground">Overdue Fees</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <CreditCard className="w-5 h-5 mr-2" />
              Fee Details
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Fees</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {fees.map((fee) => (
              <div key={fee.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="font-medium text-foreground">{fee.description}</h3>
                    <p className="text-sm text-muted-foreground">Due: {fee.dueDate}</p>
                    {fee.paidDate && (
                      <p className="text-xs text-success">Paid on: {fee.paidDate}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-lg font-bold text-foreground">${fee.amount}</p>
                    <Badge variant={getStatusColor(fee.status)}>
                      {fee.status.charAt(0).toUpperCase() + fee.status.slice(1)}
                    </Badge>
                  </div>
                  {fee.status !== 'paid' ? (
                    <Button 
                      size="sm" 
                      className="bg-primary hover:bg-primary-dark"
                      onClick={() => handlePayNow(fee.id)}
                      disabled={isProcessingPayment[fee.id]}
                    >
                      {isProcessingPayment[fee.id] ? 'Processing...' : 'Pay Now'}
                    </Button>
                  ) : (
                    <span className="text-sm text-muted-foreground">Paid</span>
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

export default ChildFees;
