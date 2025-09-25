import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/Layout/DashboardLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import TeacherDashboard from "./pages/Dashboard/TeacherDashboard";
import StudentDashboard from "./pages/Dashboard/StudentDashboard";
import LibrarianDashboard from "./pages/Dashboard/LibrarianDashboard";
import FinancialDashboard from "./pages/Dashboard/FinancialDashboard";
import ParentDashboard from "./pages/Dashboard/ParentDashboard";
import NotFound from "./pages/NotFound";
import Users from "./pages/Users";
import Enrollments from "./pages/Enrollments";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Classes from "./pages/Classes";
import Attendance from "./pages/Attendance";
import Grades from "./pages/Grades";
import Assignments from "./pages/Assignments";
import StudentAssignments from "./pages/StudentAssignments";
import RoleBasedAssignments from "./components/RoleBasedAssignments";
import Messages from "./pages/Messages";
import Schedule from "./pages/Schedule";
import Library from "./pages/Library";
import Enrollment from "./pages/Enrollment";
import Notes from "./pages/Notes";
import ChildFees from "./pages/ChildFees";
import AddGrade from "./pages/AddGrade";
import IssueReturn from "./pages/IssueReturn";
import OverdueBooks from "./pages/OverdueBooks";
import LibraryHistory from "./pages/LibraryHistory";
import Payments from "./pages/Payments";
import Invoices from "./pages/Invoices";
import OutstandingFees from "./pages/OutstandingFees";
import Profile from "./pages/Profile";

const queryClient = new QueryClient();

// Dashboard Router Component
const DashboardRouter = () => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const getDashboardComponent = () => {
    switch (user.role) {
      case 'admin':
        return <AdminDashboard />;
      case 'teacher':
        return <TeacherDashboard />;
      case 'student':
        return <StudentDashboard />;
      case 'librarian':
        return <LibrarianDashboard />;
      case 'financial':
        return <FinancialDashboard />;
      case 'parent':
        return <ParentDashboard />;
      default:
        return <Navigate to="/login" replace />;
    }
  };

  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={getDashboardComponent()} />
        
        {/* Common Routes */}
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        
        {/* Admin Routes */}
        <Route path="users" element={<ProtectedRoute allowedRoles={['admin']}><Users /></ProtectedRoute>} />
        <Route path="enrollments" element={<ProtectedRoute allowedRoles={['admin']}><Enrollments /></ProtectedRoute>} />
        <Route path="reports" element={<ProtectedRoute allowedRoles={['admin']}><Reports /></ProtectedRoute>} />
        
        {/* Teacher Routes */}
        <Route path="classes" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><Classes /></ProtectedRoute>} />
        <Route path="attendance" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><Attendance /></ProtectedRoute>} />
        <Route path="/grades" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><Grades /></ProtectedRoute>} />
        <Route path="/add-grade" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><AddGrade /></ProtectedRoute>} />
        <Route path="/messages" element={<Messages />} />
        
        {/* Student Routes */}
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/library" element={<Library />} />
        <Route path="/enrollment" element={<Enrollment />} />
        <Route path="/notes" element={<Notes />} />
        
        {/* Assignments route */}
        <Route path="/assignments" element={
          <ProtectedRoute allowedRoles={['admin', 'teacher', 'student']}>
            <Assignments />
          </ProtectedRoute>
        } />
        
        {/* Student Assignments route */}
        <Route path="/student-assignments" element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentAssignments />
          </ProtectedRoute>
        } />
        
        {/* Librarian Routes */}
        <Route path="/books" element={<Library />} />
        <Route path="/issue-return" element={<IssueReturn />} />
        <Route path="/overdue" element={<OverdueBooks />} />
        <Route path="/history" element={<LibraryHistory />} />
        
        {/* Financial Routes */}
        <Route path="/payments" element={<Payments />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/outstanding" element={<OutstandingFees />} />
        
        {/* Parent Routes */}
        <Route path="/child-grades" element={<Grades />} />
        <Route path="/child-attendance" element={<Attendance />} />
        <Route path="/child-assignments" element={<Assignments />} />
        <Route path="/child-fees" element={<ChildFees />} />
        
        {/* Child Dashboard View */}
        <Route 
          path="/dashboard/student/:childId" 
          element={
            <ProtectedRoute allowedRoles={['parent']}>
              <StudentDashboard viewAsParent={true} />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </DashboardLayout>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route 
                path="/dashboard/*" 
                element={
                  <ProtectedRoute>
                    <DashboardRouter />
                  </ProtectedRoute>
                } 
              />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
