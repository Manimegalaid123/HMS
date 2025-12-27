import { Phone, MessageSquare, Calendar, Users, AlertCircle, CheckCircle, Clock, LogOut } from 'lucide-react';

interface DashboardProps {
  userRole: 'student' | 'parent' | 'admin' | null;
  onNavigate: (page: 'leave' | 'complaints' | 'admin') => void;
  onLogout: () => void;
}

export function Dashboard({ userRole, onNavigate, onLogout }: DashboardProps) {
  const isAdmin = userRole === 'admin';
  const isParent = userRole === 'parent';

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <header className="container mx-auto mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl text-gray-800">
              {isAdmin ? 'Admin Dashboard' : isParent ? 'Parent Dashboard' : 'Student Dashboard'}
            </h1>
            <p className="text-gray-600 mt-1">
              Welcome back! Here's your overview
            </p>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </header>

      <div className="container mx-auto">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Calendar className="w-8 h-8 text-blue-600" />}
            title="Leave Requests"
            value="3"
            subtitle="2 pending"
            color="blue"
          />
          <StatCard
            icon={<MessageSquare className="w-8 h-8 text-purple-600" />}
            title="Complaints"
            value="1"
            subtitle="In progress"
            color="purple"
          />
          <StatCard
            icon={<CheckCircle className="w-8 h-8 text-green-600" />}
            title="Approved"
            value="12"
            subtitle="This month"
            color="green"
          />
          <StatCard
            icon={<Users className="w-8 h-8 text-orange-600" />}
            title={isAdmin ? "Total Users" : "Room Mates"}
            value={isAdmin ? "248" : "4"}
            subtitle={isAdmin ? "Active" : "In your room"}
            color="orange"
          />
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl mb-4 text-gray-800">Quick Actions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <ActionCard
              icon={<Phone className="w-12 h-12 text-indigo-600" />}
              title="Request Leave Permission"
              description={isParent ? "Submit a leave request for your child with phone verification" : "Request leave through parent verification"}
              buttonText="New Leave Request"
              onClick={() => onNavigate('leave')}
              gradient="from-indigo-500 to-blue-500"
            />
            <ActionCard
              icon={<MessageSquare className="w-12 h-12 text-purple-600" />}
              title="Submit Complaint"
              description="Report issues or concerns to hostel administration"
              buttonText="File a Complaint"
              onClick={() => onNavigate('complaints')}
              gradient="from-purple-500 to-pink-500"
            />
          </div>
        </div>

        {isAdmin && (
          <div className="mb-8">
            <button
              onClick={() => onNavigate('admin')}
              className="w-full p-6 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-2xl hover:shadow-2xl transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <AlertCircle className="w-12 h-12" />
                  <div className="text-left">
                    <h3 className="text-xl mb-1">Admin Control Panel</h3>
                    <p className="text-gray-300">Manage all requests and complaints</p>
                  </div>
                </div>
                <span className="text-2xl">→</span>
              </div>
            </button>
          </div>
        )}

        {/* Recent Activity */}
        <div>
          <h2 className="text-2xl mb-4 text-gray-800">Recent Activity</h2>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <ActivityItem
              icon={<CheckCircle className="w-6 h-6 text-green-600" />}
              title="Leave request approved"
              description="Your leave for Dec 28-30 has been approved"
              time="2 hours ago"
            />
            <ActivityItem
              icon={<Clock className="w-6 h-6 text-yellow-600" />}
              title="Complaint under review"
              description="Your maintenance complaint is being processed"
              time="5 hours ago"
            />
            <ActivityItem
              icon={<MessageSquare className="w-6 h-6 text-blue-600" />}
              title="New announcement"
              description="Hostel meeting scheduled for Jan 5"
              time="1 day ago"
            />
            <ActivityItem
              icon={<Calendar className="w-6 h-6 text-purple-600" />}
              title="Leave request submitted"
              description="Waiting for parent verification"
              time="2 days ago"
              isLast
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, subtitle, color }: any) {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200',
    purple: 'bg-purple-50 border-purple-200',
    green: 'bg-green-50 border-green-200',
    orange: 'bg-orange-50 border-orange-200',
  };

  return (
    <div className={`p-6 rounded-2xl border-2 ${colorClasses[color]} bg-white shadow-lg`}>
      <div className="flex items-center justify-between mb-3">
        {icon}
      </div>
      <div className="text-3xl mb-1 text-gray-800">{value}</div>
      <div className="text-gray-600">{title}</div>
      <div className="text-sm text-gray-500 mt-1">{subtitle}</div>
    </div>
  );
}

function ActionCard({ icon, title, description, buttonText, onClick, gradient }: any) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all">
      <div className={`p-6 bg-gradient-to-r ${gradient} text-white`}>
        {icon}
      </div>
      <div className="p-6">
        <h3 className="text-xl mb-2 text-gray-800">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <button
          onClick={onClick}
          className="w-full py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg hover:shadow-lg transition-all"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}

function ActivityItem({ icon, title, description, time, isLast }: any) {
  return (
    <div className={`p-6 flex items-start gap-4 ${!isLast ? 'border-b border-gray-100' : ''}`}>
      <div className="mt-1">{icon}</div>
      <div className="flex-1">
        <h4 className="text-gray-800 mb-1">{title}</h4>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
      <div className="text-sm text-gray-500">{time}</div>
    </div>
  );
}
