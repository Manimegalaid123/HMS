import { FileText, Phone, Calendar, ShoppingBag, Utensils, Bell, LogOut, User } from 'lucide-react';

interface StudentDashboardProps {
  studentInfo: {
    name: string;
    room: string;
    rollNo: string;
  };
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function StudentDashboard({ studentInfo, onNavigate, onLogout }: StudentDashboardProps) {
  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl">
                {studentInfo.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl text-gray-800">{studentInfo.name}</h1>
                <p className="text-gray-600">Room {studentInfo.room} • {studentInfo.rollNo}</p>
              </div>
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

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <StatCard number="2" label="Pending Leaves" color="blue" />
          <StatCard number="1" label="Active Complaints" color="red" />
          <StatCard number="3" label="Notifications" color="purple" />
          <StatCard number="Veg" label="Today's Mess" color="green" />
        </div>

        {/* Main Features Grid */}
        <div>
          <h2 className="text-2xl mb-6 text-gray-800">Quick Access</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Complaints */}
            <FeatureCard
              icon={<FileText className="w-12 h-12" />}
              title="File Complaint"
              description="Report issues without visiting office"
              gradient="from-red-500 to-orange-500"
              onClick={() => onNavigate('complaints')}
              badge="Replace Paper Notes"
            />

            {/* Parent Leave */}
            <FeatureCard
              icon={<Phone className="w-12 h-12" />}
              title="Home Leave Request"
              description="Digital parent verification system"
              gradient="from-orange-500 to-yellow-500"
              onClick={() => onNavigate('parent-leave')}
              badge="No Manual Calls"
            />

            {/* College Leave */}
            <FeatureCard
              icon={<Calendar className="w-12 h-12" />}
              title="College Leave Letter"
              description="Get digital signatures instantly"
              gradient="from-blue-500 to-cyan-500"
              onClick={() => onNavigate('college-leave')}
              badge="No Paper Work"
            />

            {/* Outing Register */}
            <FeatureCard
              icon={<ShoppingBag className="w-12 h-12" />}
              title="Shop Outing"
              description="Register Friday shop visits digitally"
              gradient="from-green-500 to-emerald-500"
              onClick={() => onNavigate('outing')}
              badge="Quick Check-in"
            />

            {/* Mess Selection */}
            <FeatureCard
              icon={<Utensils className="w-12 h-12" />}
              title="Mess Food Selection"
              description="Choose veg/non-veg, skip the queue"
              gradient="from-purple-500 to-pink-500"
              onClick={() => onNavigate('mess')}
              badge="No Token System"
            />

            {/* Notifications */}
            <FeatureCard
              icon={<Bell className="w-12 h-12" />}
              title="Notifications"
              description="View all hostel updates and announcements"
              gradient="from-pink-500 to-rose-500"
              onClick={() => onNavigate('notifications')}
              badge="3 New"
            />

            {/* Change Password */}
            <FeatureCard
              icon={<User className="w-12 h-12" />}
              title="Change Password"
              description="Update your account password"
              gradient="from-gray-500 to-gray-700"
              onClick={() => onNavigate('change-password')}
            />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8">
          <h2 className="text-2xl mb-6 text-gray-800">Recent Activity</h2>
          <div className="bg-white rounded-2xl shadow-lg divide-y">
            <ActivityItem
              title="Mess selection confirmed"
              description="Veg meal selected for tomorrow"
              time="2 hours ago"
              type="success"
            />
            <ActivityItem
              title="College leave approved"
              description="Your leave for Dec 28 has been approved"
              time="5 hours ago"
              type="success"
            />
            <ActivityItem
              title="New announcement"
              description="Hostel meeting on Jan 5 at 6 PM"
              time="1 day ago"
              type="info"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ number, label, color }: { number: string; label: string; color: string }) {
  const colors: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    green: 'bg-green-50 text-green-600 border-green-200',
  };

  return (
    <div className={`p-4 rounded-xl border-2 ${colors[color]}`}>
      <div className="text-3xl mb-1">{number}</div>
      <div className="text-sm opacity-75">{label}</div>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
  onClick: () => void;
  badge?: string;
}

function FeatureCard({ icon, title, description, gradient, onClick, badge }: FeatureCardProps) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all text-left overflow-hidden"
    >
      <div className={`p-6 bg-gradient-to-r ${gradient} text-white relative`}>
        {badge && (
          <span className="absolute top-3 right-3 px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">
            {badge}
          </span>
        )}
        {icon}
      </div>
      <div className="p-6">
        <h3 className="text-lg mb-2 text-gray-800">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </button>
  );
}

function ActivityItem({ title, description, time, type }: any) {
  const typeColors: Record<string, string> = {
    success: 'bg-green-100 text-green-600',
    info: 'bg-blue-100 text-blue-600',
  };

  return (
    <div className="p-5 flex items-start gap-4">
      <div className={`w-2 h-2 rounded-full mt-2 ${typeColors[type]}`}></div>
      <div className="flex-1">
        <h4 className="text-gray-800 mb-1">{title}</h4>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
      <div className="text-sm text-gray-500">{time}</div>
    </div>
  );
}
