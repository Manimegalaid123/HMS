import { ArrowLeft, Bell, AlertCircle, Info, CheckCircle, Megaphone } from 'lucide-react';

interface NotificationsProps {
  onBack: () => void;
}

export function Notifications({ onBack }: NotificationsProps) {
  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-4xl">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-pink-600 to-rose-600 p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl mb-2">Notifications & Updates</h1>
                <p className="text-white/90">Stay updated with all hostel announcements</p>
              </div>
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Bell className="w-8 h-8" />
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Filter Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto">
              <FilterTab label="All" count={8} active />
              <FilterTab label="Important" count={2} />
              <FilterTab label="Updates" count={4} />
              <FilterTab label="Events" count={2} />
            </div>

            {/* Notifications List */}
            <div className="space-y-4">
              <NotificationCard
                icon={<AlertCircle className="w-6 h-6 text-red-600" />}
                type="Important"
                title="Hostel Meeting - Jan 5, 2026"
                description="Mandatory hostel meeting for all residents on Jan 5 at 6:00 PM in the common hall. Attendance is compulsory."
                time="2 hours ago"
                bgColor="bg-red-50"
                borderColor="border-red-200"
                isNew
              />

              <NotificationCard
                icon={<CheckCircle className="w-6 h-6 text-green-600" />}
                type="Update"
                title="Your Complaint Resolved - #4523"
                description="The AC maintenance issue in your room has been resolved. Please verify and provide feedback."
                time="5 hours ago"
                bgColor="bg-green-50"
                borderColor="border-green-200"
                isNew
              />

              <NotificationCard
                icon={<Megaphone className="w-6 h-6 text-blue-600" />}
                type="Announcement"
                title="New WiFi Password"
                description="The hostel WiFi password has been updated. New password: Hostel2026@Secure. Effective from tomorrow."
                time="1 day ago"
                bgColor="bg-blue-50"
                borderColor="border-blue-200"
                isNew
              />

              <NotificationCard
                icon={<Info className="w-6 h-6 text-purple-600" />}
                type="Event"
                title="Cultural Night - Jan 15"
                description="Annual hostel cultural night on Jan 15. Register your performances by Jan 10. Prizes worth ₹50,000!"
                time="2 days ago"
                bgColor="bg-purple-50"
                borderColor="border-purple-200"
              />

              <NotificationCard
                icon={<Info className="w-6 h-6 text-orange-600" />}
                type="Update"
                title="Mess Menu Change"
                description="Special menu for Republic Day on Jan 26. Advance selections will open from Jan 20."
                time="3 days ago"
                bgColor="bg-orange-50"
                borderColor="border-orange-200"
              />

              <NotificationCard
                icon={<CheckCircle className="w-6 h-6 text-green-600" />}
                type="Update"
                title="Leave Request Approved"
                description="Your college leave request for Dec 28 has been approved by the warden."
                time="4 days ago"
                bgColor="bg-green-50"
                borderColor="border-green-200"
              />

              <NotificationCard
                icon={<Info className="w-6 h-6 text-blue-600" />}
                type="Announcement"
                title="Water Supply Maintenance"
                description="Water supply will be interrupted on Jan 2 from 10 AM to 2 PM for tank cleaning. Plan accordingly."
                time="5 days ago"
                bgColor="bg-blue-50"
                borderColor="border-blue-200"
              />

              <NotificationCard
                icon={<AlertCircle className="w-6 h-6 text-red-600" />}
                type="Important"
                title="Semester Fee Due Date"
                description="Last date to pay hostel semester fee is Jan 10. Late fee of ₹500 will be charged after that."
                time="1 week ago"
                bgColor="bg-red-50"
                borderColor="border-red-200"
              />
            </div>

            {/* Info Box */}
            <div className="mt-8 bg-pink-50 border-2 border-pink-200 rounded-lg p-6">
              <h3 className="text-lg mb-3 text-gray-800">Notification Settings</h3>
              <div className="space-y-3">
                <SettingToggle label="Important Announcements" enabled />
                <SettingToggle label="Leave Updates" enabled />
                <SettingToggle label="Complaint Status" enabled />
                <SettingToggle label="Mess Updates" enabled />
                <SettingToggle label="Event Notifications" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterTab({ label, count, active }: { label: string; count: number; active?: boolean }) {
  return (
    <button
      className={`px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
        active
          ? 'bg-pink-600 text-white'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {label} ({count})
    </button>
  );
}

interface NotificationCardProps {
  icon: React.ReactNode;
  type: string;
  title: string;
  description: string;
  time: string;
  bgColor: string;
  borderColor: string;
  isNew?: boolean;
}

function NotificationCard({ icon, type, title, description, time, bgColor, borderColor, isNew }: NotificationCardProps) {
  return (
    <div className={`border-2 ${borderColor} ${bgColor} rounded-xl p-5 hover:shadow-lg transition-all relative`}>
      {isNew && (
        <span className="absolute top-3 right-3 px-2 py-1 bg-red-500 text-white text-xs rounded-full">
          NEW
        </span>
      )}
      <div className="flex items-start gap-4">
        <div className="mt-1">{icon}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-gray-600 uppercase tracking-wide">{type}</span>
          </div>
          <h3 className="text-lg text-gray-800 mb-2">{title}</h3>
          <p className="text-gray-700 mb-3">{description}</p>
          <p className="text-sm text-gray-500">{time}</p>
        </div>
      </div>
    </div>
  );
}

function SettingToggle({ label, enabled }: { label: string; enabled?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-700">{label}</span>
      <button
        className={`w-12 h-6 rounded-full transition-all ${
          enabled ? 'bg-pink-600' : 'bg-gray-300'
        }`}
      >
        <div
          className={`w-5 h-5 bg-white rounded-full transition-all transform ${
            enabled ? 'translate-x-6' : 'translate-x-1'
          }`}
        ></div>
      </button>
    </div>
  );
}
