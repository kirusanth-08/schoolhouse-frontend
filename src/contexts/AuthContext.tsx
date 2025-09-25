import React, { createContext, useContext, useState, useEffect } from 'react';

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

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Helper function to find user by username
  const findUserByUsername = (username: string) => {
    const users = JSON.parse(localStorage.getItem('users') || JSON.stringify(mockUsers));
    return users.find((u: any) => u.username === username);
  };

  // Helper function to update user in storage
  const updateUserInStorage = (updatedUser: User) => {
    const users = JSON.parse(localStorage.getItem('users') || JSON.stringify(mockUsers));
    const updatedUsers = users.map((u: any) => 
      u.id === updatedUser.id ? { ...u, ...updatedUser } : u
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for saved user session
    const savedUser = localStorage.getItem('school_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        // Ensure joinedDate is a Date object
        if (userData.joinedDate && typeof userData.joinedDate === 'string') {
          userData.joinedDate = new Date(userData.joinedDate);
        }
        setUser(userData);
      } catch (error) {
        localStorage.removeItem('school_user');
      }
    }
    setIsLoading(false);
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

      // Save changes
      updateUserInStorage(updatedUser);
      updateUserInStorage(childUser);
      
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

      // Save changes
      updateUserInStorage(updatedUser);
      updateUserInStorage(childUser);
      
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
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = mockUsers.find(u => u.username === username && u.password === password && u.role === role);
    
    if (foundUser) {
      // Remove password before saving to state and localStorage
      const { password, ...userData } = foundUser;
      // Ensure joinedDate is properly serialized
      const userToSave = {
        ...userData,
        joinedDate: userData.joinedDate.toISOString()
      };
      localStorage.setItem('school_user', JSON.stringify(userToSave));
      setUser({
        ...userData,
        joinedDate: new Date(userData.joinedDate)
      });
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if username already exists
    const existingUser = mockUsers.find(u => u.username === userData.username);
    if (existingUser) {
      setIsLoading(false);
      return false;
    }
    
    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      username: userData.username,
      email: userData.email,
      name: userData.name,
      role: userData.role,
      createdAt: new Date(),
    };
    
    // Add to mock storage
    mockUsers.push({ ...newUser, password: userData.password });
    
    // Auto-login after registration
    setUser(newUser);
    localStorage.setItem('school_user', JSON.stringify(newUser));
    
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('school_user');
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
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};