import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Assignments from '@/pages/Assignments';
import StudentAssignments from '@/pages/StudentAssignments';

const RoleBasedAssignments: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  // Render different assignment components based on user role
  if (user.role === 'student') {
    return <StudentAssignments />;
  }

  // For admin and teacher roles
  if (user.role === 'admin' || user.role === 'teacher') {
    return <Assignments />;
  }

  // Default fallback
  return <div>Access denied</div>;
};

export default RoleBasedAssignments;
