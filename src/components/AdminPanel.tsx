import { useState } from 'react';
import { ArrowLeft, CheckCircle, XCircle, Phone, MessageSquare, Filter, Search } from 'lucide-react';

interface AdminPanelProps {
  onNavigate: (page: string) => void;
  onBack: () => void;
}

type TabType = 'leave' | 'complaints';

export function AdminPanel({ onBack }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('leave');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-6 text-white">
            <h1 className="text-3xl mb-2">Admin Control Panel</h1>
            <p className="text-gray-300">Review and manage all requests</p>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('leave')}
                className={`flex-1 px-6 py-4 flex items-center justify-center gap-2 transition-all ${
                  activeTab === 'leave'
                    ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Phone className="w-5 h-5" />
                Leave Requests
                <span className="px-2 py-1 bg-indigo-600 text-white rounded-full text-sm">5</span>
              </button>
              <button
                onClick={() => setActiveTab('complaints')}
                className={`flex-1 px-6 py-4 flex items-center justify-center gap-2 transition-all ${
                  activeTab === 'complaints'
                    ? 'bg-purple-50 text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <MessageSquare className="w-5 h-5" />
                Complaints
                <span className="px-2 py-1 bg-purple-600 text-white rounded-full text-sm">8</span>
              </button>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="p-6 bg-gray-50 border-b border-gray-200">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, room number, or ticket ID..."
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>
              <button className="px-6 py-3 bg-white border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-all flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filter
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {activeTab === 'leave' ? (
              <div className="space-y-4">
                <LeaveRequestItem
                  studentName="Sarah Johnson"
                  roomNumber="A-201"
                  fromDate="Dec 28, 2025"
                  toDate="Dec 30, 2025"
                  reason="Family emergency - grandmother's birthday celebration"
                  destination="Los Angeles, CA"
                  parentPhone="+1 (555) 123-4567"
                  status="pending"
                  verified={true}
                />
                <LeaveRequestItem
                  studentName="Michael Chen"
                  roomNumber="B-105"
                  fromDate="Jan 2, 2026"
                  toDate="Jan 5, 2026"
                  reason="Medical appointment with specialist"
                  destination="San Francisco, CA"
                  parentPhone="+1 (555) 234-5678"
                  status="pending"
                  verified={true}
                />
                <LeaveRequestItem
                  studentName="Emily Rodriguez"
                  roomNumber="A-304"
                  fromDate="Jan 10, 2026"
                  toDate="Jan 12, 2026"
                  reason="Attending cousin's wedding"
                  destination="Seattle, WA"
                  parentPhone="+1 (555) 345-6789"
                  status="pending"
                  verified={true}
                />
              </div>
            ) : (
              <div className="space-y-4">
                <ComplaintItem
                  ticketId="4523"
                  studentName="Alex Turner"
                  roomNumber="C-210"
                  category="Maintenance"
                  title="AC not working properly"
                  description="The air conditioning unit makes loud noise and doesn't cool effectively."
                  date="Dec 26, 2025"
                  status="pending"
                  priority="high"
                />
                <ComplaintItem
                  ticketId="4501"
                  studentName="Jessica Park"
                  roomNumber="A-115"
                  category="Internet"
                  title="WiFi connectivity issues"
                  description="Internet keeps disconnecting every few minutes during evening hours."
                  date="Dec 25, 2025"
                  status="in-progress"
                  priority="medium"
                />
                <ComplaintItem
                  ticketId="4487"
                  studentName="David Kim"
                  roomNumber="B-302"
                  category="Water Supply"
                  title="Low water pressure"
                  description="Water pressure in bathroom is very low, especially during morning hours."
                  date="Dec 24, 2025"
                  status="pending"
                  priority="medium"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function LeaveRequestItem({ studentName, roomNumber, fromDate, toDate, reason, destination, parentPhone, status, verified }: any) {
  const [localStatus, setLocalStatus] = useState(status);

  return (
    <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-300 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl text-gray-800">{studentName}</h3>
            {verified && (
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                Phone Verified
              </span>
            )}
          </div>
          <p className="text-gray-600">Room: {roomNumber}</p>
        </div>
        {localStatus === 'pending' && (
          <div className="flex gap-2">
            <button
              onClick={() => setLocalStatus('approved')}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Approve
            </button>
            <button
              onClick={() => setLocalStatus('rejected')}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all flex items-center gap-2"
            >
              <XCircle className="w-4 h-4" />
              Reject
            </button>
          </div>
        )}
        {localStatus === 'approved' && (
          <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Approved
          </span>
        )}
        {localStatus === 'rejected' && (
          <span className="px-4 py-2 bg-red-100 text-red-700 rounded-lg flex items-center gap-2">
            <XCircle className="w-4 h-4" />
            Rejected
          </span>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div>
          <span className="text-sm text-gray-600">Duration:</span>
          <p className="text-gray-800">{fromDate} → {toDate}</p>
        </div>
        <div>
          <span className="text-sm text-gray-600">Destination:</span>
          <p className="text-gray-800">{destination}</p>
        </div>
      </div>

      <div className="mb-4">
        <span className="text-sm text-gray-600">Reason:</span>
        <p className="text-gray-800">{reason}</p>
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-600 pt-4 border-t border-gray-200">
        <Phone className="w-4 h-4" />
        Parent Contact: {parentPhone}
      </div>
    </div>
  );
}

function ComplaintItem({ ticketId, studentName, roomNumber, category, title, description, date, status, priority }: any) {
  const [localStatus, setLocalStatus] = useState(status);

  const priorityColors = {
    high: 'bg-red-100 text-red-700',
    medium: 'bg-yellow-100 text-yellow-700',
    low: 'bg-blue-100 text-blue-700',
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    resolved: 'bg-green-100 text-green-700',
  };

  return (
    <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-purple-300 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl text-gray-800">{title}</h3>
            <span className={`px-2 py-1 rounded-full text-xs ${priorityColors[priority as keyof typeof priorityColors]}`}>
              {priority.toUpperCase()} PRIORITY
            </span>
          </div>
          <p className="text-gray-600">Ticket #{ticketId} • {studentName} • Room {roomNumber}</p>
          <p className="text-sm text-gray-500 mt-1">{category} • {date}</p>
        </div>
        <select
          value={localStatus}
          onChange={(e) => setLocalStatus(e.target.value)}
          className={`px-4 py-2 rounded-lg border-2 transition-all ${statusColors[localStatus as keyof typeof statusColors]}`}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      <p className="text-gray-700 mb-4">{description}</p>

      <div className="flex gap-2">
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all">
          Assign to Staff
        </button>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all">
          Add Note
        </button>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all">
          View Details
        </button>
      </div>
    </div>
  );
}
