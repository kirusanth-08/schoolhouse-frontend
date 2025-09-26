import React, { createContext, useContext, useEffect, useState } from 'react';
import { api, setToken, getToken } from '@/lib/api';

export type UserRole = 'admin' | 'teacher' | 'student' | 'librarian' | 'financial' | 'parent';

export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  address?: string;
  dateOfBirth?: string;
  bio?: string;
  avatar?: string;
  joinedDate: Date;
  updatedAt?: Date;
  children?: string[]; // Array of child user IDs
  parentId?: string; // For child accounts to reference their parent
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, role: UserRole) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => Promise<boolean>;
  linkChildAccount: (childUsername: string, childPassword: string) => Promise<{ success: boolean; message: string }>;
  unlinkChildAccount: (childId: string) => Promise<boolean>;
  getChildAccounts: () => User[];
  isLoading: boolean;
}

export interface RegisterData {
  username: string;
  email: string;
  name: string;
  password: string;
  role: UserRole;
}

export const AuthContext = createContext<AuthContextType | null>(null);

// Mock users for demonstration
const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@school.edu',
    name: 'System Administrator',
    role: 'admin',
    password: 'admin123',
    joinedDate: new Date('2024-01-01'),
    phone: '+1234567890',
    address: '123 School St, Education City',
    dateOfBirth: '1985-05-15',
    bio: 'System administrator with full access to all features',
  },
  {
    id: '2',
    username: 'teacher1',
    email: 'john.smith@school.edu',
    name: 'John Smith',
    role: 'teacher',
    password: 'teacher123',
    joinedDate: new Date('2024-01-01'),
    phone: '+1234567891',
    dateOfBirth: '1990-07-22',
    bio: 'Mathematics teacher with 8 years of experience',
  },
  {
    id: '3',
    username: 'student1',
    email: 'jane.doe@student.school.edu',
    name: 'Jane Doe',
    role: 'student',
    password: 'student123',
    joinedDate: new Date('2024-01-15'),
    dateOfBirth: '2010-03-10',
    phone: '+1234567892',
    address: '456 Student Ave, Education City',
  },
  {
    id: '4',
    username: 'librarian1',
    email: 'mary.johnson@school.edu',
    name: 'Mary Johnson',
    role: 'librarian',
    password: 'librarian123',
    joinedDate: new Date('2024-01-10'),
    phone: '+1234567893',
    bio: 'Head librarian with a passion for literature',
  },
  {
    id: '5',
    username: 'finance1',
    email: 'robert.brown@school.edu',
    name: 'Robert Brown',
    role: 'financial',
    password: 'finance123',
    joinedDate: new Date('2024-01-05'),
    phone: '+1234567894',
    bio: 'Financial administrator handling all school finances',
  },
  {
    id: '6',
    username: 'parent1',
    email: 'sarah.wilson@email.com',
    name: 'Sarah Wilson',
    role: 'parent',
    password: 'parent123',
    joinedDate: new Date('2024-01-20'),
    phone: '+1234567895',
    address: '789 Parent Blvd, Education City',
  },
];

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load from storage or me endpoint on boot
  useEffect(() => {
    const stored = localStorage.getItem('school_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser({
          ...parsed,
          joinedDate: new Date(parsed.joinedDate),
        });
        setIsLoading(false);
        return;
      } catch {}
    }
    const t = getToken();
    if (!t) {
      setIsLoading(false);
      return;
    }
    (async () => {
      try {
        const me = await api.get<{ id: number; name: string; email: string; role: string }>('/api/auth/me', true);
        const u: User = {
          id: String(me.id),
          username: me.email?.split('@')[0] || me.email,
          email: me.email,
          name: me.name,
          role: me.role as UserRole,
          joinedDate: new Date(),
        };
        localStorage.setItem('school_user', JSON.stringify({ ...u, joinedDate: u.joinedDate.toISOString() }));
        setUser(u);
      } catch {
        setToken(undefined);
        localStorage.removeItem('school_user');
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const getChildAccounts = (): User[] => {
    if (!user || user.role !== 'parent') return [];
    const users = JSON.parse(localStorage.getItem('users') || JSON.stringify(mockUsers));
    return users.filter((u: User) => u.parentId === user.id);
  };

  const linkChildAccount = async (childUsername: string, childPassword: string) => {
    if (!user || user.role !== 'parent') {
      return { success: false, message: 'Only parents can link child accounts' };
    }

    try {
      const users = JSON.parse(localStorage.getItem('users') || JSON.stringify(mockUsers));
      const childUser = users.find((u: any) => 
        u.username === childUsername && u.role === 'student'
      );

      if (!childUser) {
        return { success: false, message: 'Student account not found' };
      }

      // Verify password (in a real app, this would be hashed)
      if (childUser.password !== childPassword) {
        return { success: false, message: 'Incorrect password' };
      }

      // Check if already linked
      if (childUser.parentId) {
        return { success: false, message: 'This account is already linked to another parent' };
      }

      // Update child's parent reference
      childUser.parentId = user.id;
      
      // Update parent's children array
      const updatedUser = {
        ...user,
        children: [...(user.children || []), childUser.id]
      };
      // Update current user state
      setUser(updatedUser);

      return { success: true, message: 'Child account linked successfully' };
    } catch (error) {
      console.error('Error linking child account:', error);
      return { success: false, message: 'An error occurred while linking the account' };
    }
  };

  const unlinkChildAccount = async (childId: string) => {
    if (!user || user.role !== 'parent') return false;

    try {
      const users = JSON.parse(localStorage.getItem('users') || JSON.stringify(mockUsers));
      const childUser = users.find((u: any) => u.id === childId);
      
      if (!childUser || childUser.parentId !== user.id) {
        return false;
      }

      // Remove parent reference from child
      childUser.parentId = undefined;
      
      // Remove child from parent's children array
      const updatedUser = {
        ...user,
        children: (user.children || []).filter(id => id !== childId)
      };
      
      // Update current user state
      setUser(updatedUser);

      return true;
    } catch (error) {
      console.error('Error unlinking child account:', error);
      return false;
    }
  };

  const login = async (username: string, password: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Treat username input as email for backend
      const res = await api.post<{ token: string; id: number; name: string; email: string; role: string }>(
        '/api/auth/login',
        { email: username, password }
      );
      setToken(res.token);
      const u: User = {
        id: String(res.id),
        username: username.includes('@') ? username.split('@')[0] : username,
        email: res.email,
        name: res.name,
        role: (res.role as UserRole) || role, // prefer backend role
        joinedDate: new Date(),
      };
      localStorage.setItem('school_user', JSON.stringify({ ...u, joinedDate: u.joinedDate.toISOString() }));
      setUser(u);
      return true;
    } catch (e) {
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await api.post<{ token: string; id: number; name: string; email: string; role: string }>(
        '/api/auth/register',
        { name: userData.name, email: userData.email, password: userData.password, role: userData.role }
      );
      setToken(res.token);
      const u: User = {
        id: String(res.id),
        username: userData.username || res.email.split('@')[0],
        email: res.email,
        name: res.name,
        role: res.role as UserRole,
        joinedDate: new Date(),
      };
      localStorage.setItem('school_user', JSON.stringify({ ...u, joinedDate: u.joinedDate.toISOString() }));
      setUser(u);
      return true;
    } catch (e) {
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setToken(undefined);
    localStorage.removeItem('school_user');
    setUser(null);
  };

  const updateProfile = async (userData: Partial<User>): Promise<boolean> => {
    if (!user) return false;
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedUser = { 
        ...user, 
        ...userData,
        updatedAt: new Date()
      };
      
      // Update local state
      setUser(updatedUser);
      
      // Update localStorage
      const userToSave = {
        ...updatedUser,
        joinedDate: updatedUser.joinedDate.toISOString(),
        updatedAt: updatedUser.updatedAt?.toISOString()
      };
      
      localStorage.setItem('school_user', JSON.stringify(userToSave));
      return true;
    } catch (error) {
      console.error('Failed to update profile:', error);
      return false;
    }
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    updateProfile,
    linkChildAccount,
    unlinkChildAccount,
    getChildAccounts,
    isLoading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};