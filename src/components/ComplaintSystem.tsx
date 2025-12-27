import { useState } from 'react';
import { ArrowLeft, Send, CheckCircle } from 'lucide-react';

interface ComplaintSystemProps {
  studentInfo: {
    name: string;
    room: string;
    rollNo: string;
  };
  onBack: () => void;
}

export function ComplaintSystem({ studentInfo, onBack }: ComplaintSystemProps) {
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    description: '',
    priority: 'normal',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ category: '', title: '', description: '', priority: 'normal' });
    }, 3000);
  };

  const categories = [
    'Room Maintenance',
    'Electricity Issue',
    'Water Supply',
    'Internet/WiFi',
    'Cleanliness',
    'Security',
    'Other'
  ];

  if (submitted) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl mb-4 text-gray-800">Complaint Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Your complaint has been registered.<br />
            Ticket ID: <span className="text-gray-800">#{Math.floor(Math.random() * 10000)}</span>
          </p>
          <p className="text-sm text-gray-500 mb-8">
            No need to visit the office room. We'll notify you once it's resolved.
          </p>
          <button
            onClick={onBack}
            className="px-8 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg hover:shadow-lg transition-all"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-3xl">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-red-600 to-orange-600 p-8 text-white">
            <h1 className="text-3xl mb-2">File a Complaint</h1>
            <p className="text-white/90">No need to visit office room - submit complaints digitally</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Student Info (Auto-filled) */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Name:</span>
                  <p className="text-gray-800">{studentInfo.name}</p>
                </div>
                <div>
                  <span className="text-gray-600">Room:</span>
                  <p className="text-gray-800">{studentInfo.room}</p>
                </div>
                <div>
                  <span className="text-gray-600">Roll No:</span>
                  <p className="text-gray-800">{studentInfo.rollNo}</p>
                </div>
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-gray-700 mb-2">Complaint Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none transition-all"
                required
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Title */}
            <div>
              <label className="block text-gray-700 mb-2">Complaint Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none transition-all"
                placeholder="Brief description of the issue"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 mb-2">Detailed Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={6}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-500 focus:outline-none transition-all resize-none"
                placeholder="Explain the issue in detail..."
                required
              ></textarea>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-gray-700 mb-2">Priority Level</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="priority"
                    value="normal"
                    checked={formData.priority === 'normal'}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="w-4 h-4"
                  />
                  <span className="text-gray-700">Normal</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="priority"
                    value="urgent"
                    checked={formData.priority === 'urgent'}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="w-4 h-4"
                  />
                  <span className="text-gray-700">Urgent</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Submit Complaint
            </button>

            <p className="text-center text-sm text-gray-500">
              ✓ No need to write paper notes<br />
              ✓ Track status online<br />
              ✓ Get notified when resolved
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
