import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { User } from '@/contexts/AuthContext';
import { X } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

interface ChildAccountsProps {
  children: User[];
  selectedChild: number | null;
  onChildSelect: (index: number) => void;
  onUnlinkChild?: (childId: string) => Promise<boolean> | void;
}

const ChildAccounts: React.FC<ChildAccountsProps> = ({ 
  children, 
  selectedChild, 
  onChildSelect,
  onUnlinkChild 
}) => {
  const { toast } = useToast();
  const { unlinkChildAccount } = useAuth()!;

  const handleUnlinkChild = async (childId: string) => {
    if (window.confirm('Are you sure you want to unlink this child account?')) {
      try {
        let success = false;
        
        if (onUnlinkChild) {
          const result = await onUnlinkChild(childId);
          success = result !== false; // Only consider it a failure if explicitly false
        } else {
          success = await unlinkChildAccount(childId);
        }
        
        if (success) {
          toast({
            title: 'Success',
            description: 'Child account unlinked successfully',
          });
        } else {
          throw new Error('Failed to unlink child account');
        }
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to unlink child account',
          variant: 'destructive',
        });
      }
    }
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Linked Child Accounts</CardTitle>
      </CardHeader>
      <CardContent>
        {children.length > 0 ? (
          <div className="space-y-2">
            {children.map((child, index) => (
              <div 
                key={child.id} 
                className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                  selectedChild === index ? 'bg-accent' : 'hover:bg-accent/50'
                }`}
                onClick={() => onChildSelect(index)}
              >
                <div>
                  <h4 className="font-medium">{child.name}</h4>
                  <p className="text-sm text-muted-foreground">@{child.username}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUnlinkChild(child.id);
                  }}
                  className="text-destructive hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm mb-4">
            No child accounts linked yet. Use the "Link Child Account" button above to get started.
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default React.memo(ChildAccounts);
