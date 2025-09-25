import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  FileText,
  Settings,
  DollarSign,
  Library,
  GraduationCap,
  UserCheck,
  ClipboardList,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  user: User;
}

const roleNavigation = {
  admin: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Users', href: '/dashboard/users', icon: Users },
    { title: 'Enrollments', href: '/dashboard/enrollments', icon: BookOpen },
    { title: 'Reports', href: '/dashboard/reports', icon: FileText },
    { title: 'Settings', href: '/dashboard/settings', icon: Settings },
  ],
  teacher: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Classes', href: '/dashboard/classes', icon: GraduationCap },
    { title: 'Attendance', href: '/dashboard/attendance', icon: UserCheck },
    { title: 'Grades', href: '/dashboard/grades', icon: ClipboardList },
    { title: 'Assignments', href: '/dashboard/assignments', icon: FileText },
    { title: 'Messages', href: '/dashboard/messages', icon: MessageSquare },
  ],
  student: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Schedule', href: '/dashboard/schedule', icon: Calendar },
    { title: 'Assignments', href: '/dashboard/assignments', icon: FileText },
    { title: 'Library', href: '/dashboard/library', icon: Library },
    { title: 'Enrollment', href: '/dashboard/enrollment', icon: BookOpen },
    { title: 'Notes', href: '/dashboard/notes', icon: MessageSquare },
  ],
  librarian: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Books', href: '/dashboard/books', icon: Library },
    { title: 'Issue/Return', href: '/dashboard/issue-return', icon: BookOpen },
    { title: 'Overdue', href: '/dashboard/overdue', icon: FileText },
    { title: 'History', href: '/dashboard/history', icon: ClipboardList },
  ],
  financial: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Payments', href: '/dashboard/payments', icon: DollarSign },
    { title: 'Invoices', href: '/dashboard/invoices', icon: FileText },
    { title: 'Outstanding', href: '/dashboard/outstanding', icon: ClipboardList },
    { title: 'Reports', href: '/dashboard/reports', icon: Settings },
  ],
  parent: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { title: 'Child\'s Grades', href: '/dashboard/child-grades', icon: ClipboardList },
    { title: 'Attendance', href: '/dashboard/child-attendance', icon: UserCheck },
    { title: 'Fees', href: '/dashboard/child-fees', icon: DollarSign },
    { title: 'Messages', href: '/dashboard/messages', icon: MessageSquare },
  ],
};

const roleColors = {
  admin: 'role-admin',
  teacher: 'role-teacher',
  student: 'role-student',
  librarian: 'role-librarian',
  financial: 'role-financial',
  parent: 'role-parent',
};

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle, user }) => {
  const location = useLocation();
  const navigation = roleNavigation[user.role] || [];

  return (
    <div className={cn(
      "fixed top-0 left-0 z-50 h-screen bg-card border-r border-border transition-all duration-300",
      isOpen ? "w-64" : "w-16"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {isOpen && (
          <div className="flex items-center space-x-3">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold",
              roleColors[user.role]
            )}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-card-foreground truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="p-1"
        >
          {isOpen ? (
            <ChevronLeft className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "nav-link group",
                isActive && "nav-link active",
                !isOpen && "justify-center"
              )}
              title={!isOpen ? item.title : undefined}
            >
              <Icon className={cn(
                "w-5 h-5",
                isOpen ? "mr-3" : "mx-auto"
              )} />
              {isOpen && (
                <span className="truncate">{item.title}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {isOpen && (
        <div className="border-t border-border p-4">
          <div className={cn(
            "px-3 py-2 rounded-md text-white text-center text-sm font-medium",
            roleColors[user.role]
          )}>
            {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Panel
          </div>
        </div>
      )}
    </div>
  );
};