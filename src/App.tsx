import { useState } from 'react';
import { Home } from './components/Home';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { ComplaintSystem } from './components/ComplaintSystem';
import { ParentLeave } from './components/ParentLeave';
import { CollegeLeave } from './components/CollegeLeave';
import { OutingRegister } from './components/OutingRegister';
import { MessSelection } from './components/MessSelection';
import { Notifications } from './components/Notifications';
import { Login } from './components/Login';
// Signup removed: Admin creates users only
import { AdminUsers } from './components/AdminUsers';
import { ChangePassword } from './components/ChangePassword';
import { AdminSetup } from './components/AdminSetup';

type Page = 
  | 'home' 
  | 'student-dashboard' 
  | 'admin-dashboard'
  | 'complaints'
  | 'parent-leave'
  | 'college-leave'
  | 'outing'
  | 'mess'
  | 'notifications'
  | 'login'
  | 'admin-users'
  | 'change-password'
  | 'admin-setup';

type UserRole = 'student' | 'admin' | null;

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [studentInfo, setStudentInfo] = useState({
    name: 'Rahul Kumar',
    room: 'A-201',
    rollNo: 'CS21B1001'
  });

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setCurrentPage(role === 'admin' ? 'admin-dashboard' : 'student-dashboard');
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {currentPage === 'home' && (
        <Home onLogin={() => setCurrentPage('login')} onAdminSetup={() => setCurrentPage('admin-setup')} />
      )}
      
      {currentPage === 'student-dashboard' && (
        <StudentDashboard
          studentInfo={studentInfo}
          onNavigate={setCurrentPage}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'admin-dashboard' && (
        <AdminDashboard
          onNavigate={setCurrentPage}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'complaints' && (
        <ComplaintSystem
          studentInfo={studentInfo}
          onBack={() => setCurrentPage('student-dashboard')}
        />
      )}

      {currentPage === 'parent-leave' && (
        <ParentLeave
          studentInfo={studentInfo}
          onBack={() => setCurrentPage('student-dashboard')}
        />
      )}

      {currentPage === 'college-leave' && (
        <CollegeLeave
          studentInfo={studentInfo}
          onBack={() => setCurrentPage('student-dashboard')}
        />
      )}

      {currentPage === 'outing' && (
        <OutingRegister
          studentInfo={studentInfo}
          onBack={() => setCurrentPage('student-dashboard')}
        />
      )}

      {currentPage === 'mess' && (
        <MessSelection
          studentInfo={studentInfo}
          onBack={() => setCurrentPage('student-dashboard')}
        />
      )}

      {currentPage === 'notifications' && (
        <Notifications
          onBack={() => setCurrentPage('student-dashboard')}
        />
      )}

      {currentPage === 'login' && (
        <Login
          onBack={() => setCurrentPage('home')}
          onSuccess={(user) => {
            if (user.role === 'student') {
              setStudentInfo({
                name: user.name ?? 'Student',
                room: user.room ?? 'N/A',
                rollNo: user.rollNo ?? 'N/A',
              });
              handleLogin('student');
            } else {
              handleLogin('admin');
            }
          }}
        />
      )}

      {currentPage === 'admin-users' && (
        <AdminUsers onBack={() => setCurrentPage('admin-dashboard')} />
      )}

      {currentPage === 'change-password' && (
        <ChangePassword onBack={() => setCurrentPage('student-dashboard')} />
      )}

      {currentPage === 'admin-setup' && (
        <AdminSetup onBack={() => setCurrentPage('home')} onCreated={() => setCurrentPage('admin-dashboard')} />
      )}
    </div>
  );
}
