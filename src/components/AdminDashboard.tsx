import { LogOut, Users, FileText, Phone, Calendar, ShoppingBag, Utensils, Bell } from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function AdminDashboard({ onNavigate, onLogout }: AdminDashboardProps) {
  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl text-gray-800">Admin Control Panel</h1>
              <p className="text-gray-600 mt-1">Manage all hostel operations</p>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <AdminStatCard
            icon={<Users className="w-8 h-8 text-blue-600" />}
            title="Total Students"
            value="248"
            subtitle="Active residents"
          />
          <AdminStatCard
            icon={<FileText className="w-8 h-8 text-red-600" />}
            title="Complaints"
            value="12"
            subtitle="5 pending"
          />
          <AdminStatCard
            icon={<Phone className="w-8 h-8 text-orange-600" />}
            title="Leave Requests"
            value="8"
            subtitle="3 awaiting approval"
          />
          <AdminStatCard
            icon={<Utensils className="w-8 h-8 text-green-600" />}
            title="Mess Count Today"
            value="235"
            subtitle="150 Veg, 85 Non-Veg"
          />
        </div>

        {/* Pending Actions */}
        <div className="mb-8">
          <h2 className="text-2xl mb-6 text-gray-800">Pending Actions</h2>
          <div className="space-y-4">
            <PendingActionCard
              title="New Complaint: AC not working - Room A-201"
              description="Submitted by Rahul Kumar, 2 hours ago"
              action="Review"
              type="complaint"
            />
            <PendingActionCard
              title="Home Leave Request: Priya Sharma - Dec 28-30"
              description="Parent verification completed, awaiting approval"
              action="Approve"
              type="leave"
            />
            <PendingActionCard
              title="College Leave: Amit Singh - Tomorrow"
              description="Requires digital signature"
              action="Sign"
              type="college"
            />
          </div>
        </div>

        {/* Management Sections */}
        <div>
          <h2 className="text-2xl mb-6 text-gray-800">Management Sections</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <ManagementCard
              icon={<FileText className="w-10 h-10 text-red-600" />}
              title="Complaints"
              count={12}
              description="View and resolve student complaints"
            />
            <ManagementCard
              icon={<Phone className="w-10 h-10 text-orange-600" />}
              title="Home Leave"
              count={8}
              description="Approve parent-verified leave requests"
            />
            <ManagementCard
              icon={<Calendar className="w-10 h-10 text-blue-600" />}
              title="College Leave"
              count={5}
              description="Sign digital leave letters"
            />
            <ManagementCard
              icon={<ShoppingBag className="w-10 h-10 text-green-600" />}
              title="Outing Register"
              count={15}
              description="Track shop visit check-ins"
            />
            <ManagementCard
              icon={<Utensils className="w-10 h-10 text-purple-600" />}
              title="Mess Selection"
              count={235}
              description="View meal preferences"
            />
            <ManagementCard
              icon={<Bell className="w-10 h-10 text-pink-600" />}
              title="Announcements"
              count={3}
              description="Post hostel updates"
            />
            <ManagementCard
              icon={<Users className="w-10 h-10 text-teal-600" />}
              title="Users"
              count={usersCount()}
              description="Create student/admin accounts"
              onClick={() => onNavigate('admin-users')}
            />
          </div>
        </div>

        {/* Quick Post Announcement */}
        <div className="mt-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl mb-4">Post New Announcement</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Announcement title"
                className="px-4 py-3 rounded-lg text-gray-800 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Description"
                className="px-4 py-3 rounded-lg text-gray-800 focus:outline-none md:col-span-2"
              />
            </div>
            <button className="mt-4 px-6 py-3 bg-white text-blue-600 rounded-lg hover:shadow-lg transition-all">
              Post Announcement
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminStatCard({ icon, title, value, subtitle }: any) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-3">
        {icon}
      </div>
      <div className="text-3xl mb-1 text-gray-800">{value}</div>
      <div className="text-gray-600">{title}</div>
      <div className="text-sm text-gray-500 mt-1">{subtitle}</div>
    </div>
  );
}

function PendingActionCard({ title, description, action, type }: any) {
  const typeColors: Record<string, string> = {
    complaint: 'border-red-200 bg-red-50',
    leave: 'border-orange-200 bg-orange-50',
    college: 'border-blue-200 bg-blue-50',
  };

  return (
    <div className={`border-2 rounded-xl p-5 flex items-center justify-between ${typeColors[type]}`}>
      <div>
        <h3 className="text-gray-800 mb-1">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
      <button className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-all">
        {action}
      </button>
    </div>
  );
}

function ManagementCard({ icon, title, count, description, onClick }: any) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all">
      <div className="flex items-center justify-between mb-4">
        {icon}
        <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full">{count}</span>
      </div>
      <h3 className="text-xl mb-2 text-gray-800">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
      <button onClick={onClick} className="mt-4 w-full py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-all">
        Manage
      </button>
    </div>
  );
}

function usersCount() {
  try {
    const raw = localStorage.getItem('hms_users');
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.length : 0;
  } catch {
    return 0;
  }
}
