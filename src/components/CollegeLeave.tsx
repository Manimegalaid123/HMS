import { useState } from 'react';
import { ArrowLeft, Calendar, CheckCircle, FileText } from 'lucide-react';

interface CollegeLeaveProps {
  studentInfo: {
    name: string;
    room: string;
    rollNo: string;
  };
  onBack: () => void;
}

export function CollegeLeave({ studentInfo, onBack }: CollegeLeaveProps) {
  const [formData, setFormData] = useState({
    date: '',
    reason: '',
    classes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-2xl">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl mb-4 text-gray-800">Leave Letter Generated!</h2>
          <p className="text-gray-600 mb-8">
            Your digital leave letter has been created and sent for approval.
          </p>

          {/* Digital Leave Letter Preview */}
          <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-8 mb-8 text-left">
            <div className="text-center mb-6">
              <h3 className="text-xl text-gray-800">College Leave Application</h3>
            </div>
            
            <div className="space-y-4 text-sm">
              <div>
                <span className="text-gray-600">To: Hostel Warden</span>
              </div>
              <div>
                <span className="text-gray-600">Date:</span> {new Date().toLocaleDateString()}
              </div>
              <div className="mt-4">
                <p className="mb-2">Respected Sir/Madam,</p>
                <p className="mb-2">
                  I, <span className="text-gray-800">{studentInfo.name}</span>, 
                  student of Room No. <span className="text-gray-800">{studentInfo.room}</span>, 
                  Roll No. <span className="text-gray-800">{studentInfo.rollNo}</span>, 
                  request permission to be absent from hostel on{' '}
                  <span className="text-gray-800">{formData.date}</span>.
                </p>
                <p className="mb-2">
                  <span className="text-gray-600">Reason:</span> {formData.reason}
                </p>
                <p className="mb-2">
                  <span className="text-gray-600">Classes to be missed:</span> {formData.classes}
                </p>
                <p className="mt-4">
                  Kindly grant me permission for the same.
                </p>
                <p className="mt-4">Thanking you,</p>
              </div>
              <div className="mt-6 flex justify-between items-end">
                <div>
                  <p className="text-gray-800">{studentInfo.name}</p>
                  <p className="text-gray-600">{studentInfo.rollNo}</p>
                </div>
                <div className="text-right">
                  <div className="border-2 border-blue-600 rounded-lg px-4 py-2 inline-block">
                    <p className="text-blue-600 text-xs">DIGITALLY SIGNED</p>
                    <p className="text-gray-600 text-xs">Pending Warden Approval</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={onBack}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-2xl transition-all"
          >
            Back to Dashboard
          </button>

          <p className="text-sm text-gray-500 mt-6">
            ✓ No paper work required<br />
            ✓ Digital signatures<br />
            ✓ Instant approval notifications
          </p>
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
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-8 text-white">
            <h1 className="text-3xl mb-2">College Leave Application</h1>
            <p className="text-white/90">Digital leave letter - no paper, no manual signatures</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Student Info */}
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

            {/* Leave Date */}
            <div>
              <label className="block text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-2" />
                Leave Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                required
              />
            </div>

            {/* Reason */}
            <div>
              <label className="block text-gray-700 mb-2">Reason for Leave *</label>
              <textarea
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-all resize-none"
                placeholder="Medical appointment, family function, etc."
                required
              ></textarea>
            </div>

            {/* Classes */}
            <div>
              <label className="block text-gray-700 mb-2">Classes/Lectures to be Missed *</label>
              <input
                type="text"
                value={formData.classes}
                onChange={(e) => setFormData({ ...formData, classes: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                placeholder="e.g., CS101, MATH202"
                required
              />
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-blue-800">
                  <p className="mb-1">This will generate a digital leave letter automatically.</p>
                  <p>The warden will receive it for digital signature approval.</p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all"
            >
              Generate Leave Letter
            </button>

            <p className="text-center text-sm text-gray-500">
              ✓ Replaces paper leave letters<br />
              ✓ Digital warden signature<br />
              ✓ Instant approval process
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
