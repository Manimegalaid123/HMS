import { useState } from 'react';
import { ArrowLeft, MessageSquare, Image, Send, CheckCircle, Clock, XCircle, Wrench, Wifi, Droplet, Zap, BedDouble, AlertTriangle } from 'lucide-react';

interface ComplaintsProps {
  userRole: 'student' | 'parent' | 'admin' | null;
  onNavigate: (page: string) => void;
  onBack: () => void;
}

type ComplaintCategory = 'maintenance' | 'internet' | 'water' | 'electricity' | 'room' | 'other';

export function Complaints({ onBack }: ComplaintsProps) {
  const [view, setView] = useState<'list' | 'new'>('list');
  const [selectedCategory, setSelectedCategory] = useState<ComplaintCategory | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    roomNumber: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setView('list');
      setSelectedCategory(null);
      setFormData({ title: '', description: '', roomNumber: '' });
    }, 2000);
  };

  const categories = [
    { id: 'maintenance' as ComplaintCategory, icon: <Wrench className="w-8 h-8" />, label: 'Maintenance', color: 'orange' },
    { id: 'internet' as ComplaintCategory, icon: <Wifi className="w-8 h-8" />, label: 'Internet', color: 'blue' },
    { id: 'water' as ComplaintCategory, icon: <Droplet className="w-8 h-8" />, label: 'Water Supply', color: 'cyan' },
    { id: 'electricity' as ComplaintCategory, icon: <Zap className="w-8 h-8" />, label: 'Electricity', color: 'yellow' },
    { id: 'room' as ComplaintCategory, icon: <BedDouble className="w-8 h-8" />, label: 'Room Issues', color: 'purple' },
    { id: 'other' as ComplaintCategory, icon: <AlertTriangle className="w-8 h-8" />, label: 'Other', color: 'gray' },
  ];

  const colorClasses = {
    orange: 'bg-orange-500 hover:bg-orange-600',
    blue: 'bg-blue-500 hover:bg-blue-600',
    cyan: 'bg-cyan-500 hover:bg-cyan-600',
    yellow: 'bg-yellow-500 hover:bg-yellow-600',
    purple: 'bg-purple-500 hover:bg-purple-600',
    gray: 'bg-gray-500 hover:bg-gray-600',
  };

  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Side - Complaint Form or Categories */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl mb-2">Complaints & Issues</h1>
                    <p className="text-white/90">Report and track your concerns</p>
                  </div>
                  {view === 'list' && (
                    <button
                      onClick={() => setView('new')}
                      className="px-6 py-3 bg-white text-purple-600 rounded-lg hover:shadow-lg transition-all"
                    >
                      New Complaint
                    </button>
                  )}
                </div>
              </div>

              <div className="p-8">
                {view === 'list' ? (
                  <>
                    {/* My Complaints List */}
                    <h2 className="text-2xl mb-6 text-gray-800">My Complaints</h2>
                    <div className="space-y-4">
                      <ComplaintCard
                        title="AC not working in Room A-201"
                        category="Maintenance"
                        status="in-progress"
                        date="Dec 25, 2025"
                        description="The air conditioning unit has stopped working since yesterday."
                      />
                      <ComplaintCard
                        title="Slow internet connection"
                        category="Internet"
                        status="pending"
                        date="Dec 24, 2025"
                        description="Internet speed is very slow during evening hours."
                      />
                      <ComplaintCard
                        title="Water leakage in bathroom"
                        category="Water Supply"
                        status="resolved"
                        date="Dec 20, 2025"
                        description="Fixed: Plumber visited and repaired the pipe."
                      />
                    </div>
                  </>
                ) : !selectedCategory ? (
                  <>
                    {/* Category Selection */}
                    <button
                      onClick={() => setView('list')}
                      className="text-gray-600 hover:text-gray-800 mb-6 transition-all"
                    >
                      ← Back to list
                    </button>
                    <h2 className="text-2xl mb-6 text-gray-800">Select Complaint Category</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      {categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`p-6 ${colorClasses[category.color]} text-white rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all`}
                        >
                          <div className="flex items-center gap-4">
                            {category.icon}
                            <span className="text-xl">{category.label}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                ) : submitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="text-2xl mb-4 text-gray-800">Complaint Submitted!</h2>
                    <p className="text-gray-600">
                      Your complaint has been registered.<br />
                      Ticket ID: #{Math.floor(Math.random() * 10000)}
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Complaint Form */}
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className="text-gray-600 hover:text-gray-800 mb-6 transition-all"
                    >
                      ← Change category
                    </button>
                    <h2 className="text-2xl mb-6 text-gray-800">
                      File a {categories.find(c => c.id === selectedCategory)?.label} Complaint
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-gray-700 mb-2">Room Number</label>
                        <input
                          type="text"
                          value={formData.roomNumber}
                          onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-all"
                          placeholder="e.g., A-201"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 mb-2">Complaint Title</label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-all"
                          placeholder="Brief description of the issue"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 mb-2">Detailed Description</label>
                        <textarea
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          rows={6}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-all resize-none"
                          placeholder="Please provide as much detail as possible about the issue..."
                          required
                        ></textarea>
                      </div>

                      <div>
                        <label className="block text-gray-700 mb-2">
                          <Image className="w-4 h-4 inline mr-2" />
                          Attach Photos (Optional)
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-400 transition-all cursor-pointer">
                          <Image className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-600">Click to upload photos</p>
                          <p className="text-sm text-gray-500 mt-1">JPG, PNG up to 10MB</p>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                      >
                        <Send className="w-5 h-5" />
                        Submit Complaint
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Info & Stats */}
          <div className="space-y-6">
            {/* Response Time Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg mb-4 text-gray-800">Average Response Time</h3>
              <div className="text-4xl mb-2 text-indigo-600">4.5 hrs</div>
              <p className="text-gray-600 text-sm">We aim to respond within 24 hours</p>
            </div>

            {/* Status Guide */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg mb-4 text-gray-800">Status Guide</h3>
              <div className="space-y-3">
                <StatusItem
                  icon={<Clock className="w-5 h-5 text-yellow-600" />}
                  label="Pending"
                  description="Under review"
                />
                <StatusItem
                  icon={<MessageSquare className="w-5 h-5 text-blue-600" />}
                  label="In Progress"
                  description="Being resolved"
                />
                <StatusItem
                  icon={<CheckCircle className="w-5 h-5 text-green-600" />}
                  label="Resolved"
                  description="Issue fixed"
                />
                <StatusItem
                  icon={<XCircle className="w-5 h-5 text-red-600" />}
                  label="Closed"
                  description="No action needed"
                />
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg p-6 text-white">
              <h3 className="text-lg mb-3">💡 Tips for Faster Resolution</h3>
              <ul className="text-sm space-y-2 text-white/90">
                <li>• Be specific in your description</li>
                <li>• Include photos when possible</li>
                <li>• Mention room number clearly</li>
                <li>• Add urgency level if critical</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplaintCard({ title, category, status, date, description }: any) {
  const statusConfig = {
    'pending': { icon: <Clock className="w-5 h-5" />, color: 'bg-yellow-100 text-yellow-700', label: 'Pending' },
    'in-progress': { icon: <MessageSquare className="w-5 h-5" />, color: 'bg-blue-100 text-blue-700', label: 'In Progress' },
    'resolved': { icon: <CheckCircle className="w-5 h-5" />, color: 'bg-green-100 text-green-700', label: 'Resolved' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];

  return (
    <div className="border-2 border-gray-200 rounded-xl p-5 hover:border-purple-300 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg text-gray-800 mb-1">{title}</h3>
          <p className="text-sm text-gray-500">{category} • {date}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm flex items-center gap-1 ${config.color}`}>
          {config.icon}
          {config.label}
        </span>
      </div>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}

function StatusItem({ icon, label, description }: any) {
  return (
    <div className="flex items-center gap-3">
      {icon}
      <div>
        <div className="text-gray-800 text-sm">{label}</div>
        <div className="text-gray-500 text-xs">{description}</div>
      </div>
    </div>
  );
}
