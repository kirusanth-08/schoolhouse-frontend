import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Send, Plus, Reply, X } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface Message {
  id: number;
  from: string;
  to: string;
  subject: string;
  content: string;
  date: string;
  unread: boolean;
  preview: string;
}

type TabType = 'inbox' | 'sent';

const Messages = () => {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [replyText, setReplyText] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('inbox');
  const [composeData, setComposeData] = useState({
    to: '',
    subject: '',
    message: ''
  });
  const [sentMessages, setSentMessages] = useState<Message[]>([]);
  
  const [receivedMessages, setReceivedMessages] = useState<Message[]>([
    {
      id: 1,
      from: 'Sarah Johnson (Student)',
      to: 'teacher@school.edu',
      subject: 'Question about Assignment 3',
      preview: 'Hi, I have a question about the algebra assignment...',
      date: new Date().toISOString().split('T')[0],
      unread: true,
      content: 'Hi, I have a question about the algebra assignment. Could you please explain problem #5? I\'m having trouble understanding the approach needed.'
    },
    {
      id: 2,
      from: 'Mrs. Davis (Parent)',
      to: 'teacher@school.edu',
      subject: 'Mike\'s Progress Update',
      preview: 'I wanted to discuss my son\'s recent grades...',
      date: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday
      unread: false,
      content: 'I wanted to discuss my son\'s recent grades and see if there are any areas where he needs additional support.'
    },
    {
      id: 3,
      from: 'Principal Wilson',
      to: 'all-teachers@school.edu',
      subject: 'Faculty Meeting Next Week',
      preview: 'Reminder about the faculty meeting scheduled...',
      date: new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0], // 2 days ago
      unread: true,
      content: 'Reminder about the faculty meeting scheduled for next Tuesday at 3:30 PM in the main conference room.'
    },
  ]);

  // Get messages based on active tab
  const getMessages = () => {
    const messages = activeTab === 'inbox' ? receivedMessages : sentMessages;
    return [...messages].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  };

  // Handle sending a new message
  const handleSendMessage = () => {
    if (!composeData.to || !composeData.subject || !composeData.message) {
      toast.error('Please fill in all fields');
      return;
    }
    
    const newMessage: Message = {
      id: Date.now(),
      from: 'Me',
      to: composeData.to,
      subject: composeData.subject,
      content: composeData.message,
      preview: composeData.message.substring(0, 50) + (composeData.message.length > 50 ? '...' : ''),
      date: new Date().toISOString().split('T')[0],
      unread: false
    };
    
    // Add to sent messages
    setSentMessages(prev => [newMessage, ...prev]);
    
    // Show success message
    toast.success('Message sent successfully');
    
    // Reset form and close dialog
    setComposeData({ to: '', subject: '', message: '' });
    setIsComposeOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">
          {activeTab === 'inbox' ? 'Inbox' : 'Sent Messages'}
        </h1>
        <Button 
          className="bg-primary hover:bg-primary-dark"
          onClick={() => setIsComposeOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Compose
        </Button>
      </div>

      {/* Tabs */}
      <div className="border-b">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => {
              setActiveTab('inbox');
              setSelectedMessage(null);
            }}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'inbox'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-foreground/30'
            }`}
          >
            Inbox
            {receivedMessages.some(m => m.unread) && (
              <span className="ml-2 bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">
                {receivedMessages.filter(m => m.unread).length}
              </span>
            )}
          </button>
          <button
            onClick={() => {
              setActiveTab('sent');
              setSelectedMessage(null);
            }}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'sent'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-foreground/30'
            }`}
          >
            Sent
          </button>
        </nav>
      </div>

      <div className={`grid gap-6 ${selectedMessage ? 'md:grid-cols-3' : ''}`}>
        {/* Message List */}
        <Card className="md:col-span-1">
          <CardHeader className="pb-0">
            <CardTitle className="text-lg">
              {activeTab === 'inbox' ? 'Your Messages' : 'Sent Messages'}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="space-y-2">
              {getMessages().length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p>No {activeTab === 'inbox' ? 'messages' : 'sent messages'} yet</p>
                  {activeTab === 'inbox' && (
                    <p className="text-sm mt-1">Your incoming messages will appear here</p>
                  )}
                </div>
              ) : (
                getMessages().map((message) => (
                  <div
                    key={message.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-accent ${
                      selectedMessage?.id === message.id ? 'bg-accent' : ''
                    }`}
                    onClick={() => setSelectedMessage(message)}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium truncate">
                        {activeTab === 'inbox' ? message.from : message.to}
                      </span>
                      {message.unread && activeTab === 'inbox' && (
                        <Badge variant="default" className="text-xs">New</Badge>
                      )}
                    </div>
                    <p className="text-sm font-medium text-foreground truncate">{message.subject}</p>
                    <p className="text-xs text-muted-foreground truncate">{message.preview}</p>
                    <p className="text-xs text-muted-foreground mt-1">{message.date}</p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {selectedMessage && (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {selectedMessage.subject}
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    setIsReplying(true);
                    setReplyText('');
                  }}
                >
                  <Reply className="w-4 h-4 mr-2" />
                  {isReplying ? 'Cancel Reply' : 'Reply'}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-b border-border pb-4">
                  <p className="text-sm text-muted-foreground">
                    {activeTab === 'inbox' ? `From: ${selectedMessage.from}` : `To: ${selectedMessage.to}`}
                  </p>
                  <p className="text-sm text-muted-foreground">Date: {selectedMessage.date}</p>
                </div>
                <div className="prose max-w-none">
                  <p>{selectedMessage.content}</p>
                </div>
                {isReplying && (
                  <div className="space-y-4 border-t border-border pt-4">
                    <Textarea 
                      placeholder="Type your reply..." 
                      rows={4} 
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                    />
                    <div className="flex space-x-2">
                      <Button 
                        className="bg-primary hover:bg-primary-dark"
                        onClick={() => {
                          if (!replyText.trim()) {
                            toast.error('Please enter a reply');
                            return;
                          }
                          
                          // Create reply message
                          const replyMessage: Message = {
                            id: Date.now(),
                            from: 'Me',
                            to: selectedMessage.from,
                            subject: `Re: ${selectedMessage.subject}`,
                            content: replyText,
                            preview: replyText.substring(0, 50) + (replyText.length > 50 ? '...' : ''),
                            date: new Date().toISOString().split('T')[0],
                            unread: false
                          };
                          
                          // Add to sent messages
                          setSentMessages(prev => [replyMessage, ...prev]);
                          
                          // Mark original as read if in inbox
                          if (activeTab === 'inbox') {
                            setReceivedMessages(prev => 
                              prev.map(msg => 
                                msg.id === selectedMessage.id 
                                  ? { ...msg, unread: false } 
                                  : msg
                              )
                            );
                          }
                          
                          // Show success message
                          toast.success('Reply sent successfully');
                          
                          // Reset the form
                          setReplyText('');
                          setIsReplying(false);
                          
                          // Switch to sent tab to show the sent message
                          setActiveTab('sent');
                          setSelectedMessage(replyMessage);
                        }}
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Send Reply
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => {
                          setIsReplying(false);
                          setReplyText('');
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Compose Message Dialog */}
      <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>New Message</span>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setIsComposeOpen(false)}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="to" className="text-right">
                To
              </Label>
              <Input
                id="to"
                placeholder="Recipient email or name"
                className="col-span-3"
                value={composeData.to}
                onChange={(e) => setComposeData({...composeData, to: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="subject" className="text-right">
                Subject
              </Label>
              <Input
                id="subject"
                placeholder="Subject"
                className="col-span-3"
                value={composeData.subject}
                onChange={(e) => setComposeData({...composeData, subject: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="message" className="text-right pt-2">
                Message
              </Label>
              <div className="col-span-3 space-y-2">
                <Textarea
                  id="message"
                  placeholder="Type your message here..."
                  className="min-h-[200px]"
                  value={composeData.message}
                  onChange={(e) => setComposeData({...composeData, message: e.target.value})}
                />
                <div className="flex justify-end space-x-2">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setIsComposeOpen(false);
                      setComposeData({ to: '', subject: '', message: '' });
                    }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSendMessage}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Messages;