import { useState } from 'react';
import { ArrowLeft, Phone, CheckCircle, Loader } from 'lucide-react';

interface ParentLeaveProps {
  studentInfo: {
    name: string;
    room: string;
    rollNo: string;
  };
  onBack: () => void;
}

type Step = 'form' | 'verify' | 'success';

export function ParentLeave({ studentInfo, onBack }: ParentLeaveProps) {
  const [step, setStep] = useState<Step>('form');
  const [formData, setFormData] = useState({
    fromDate: '',
    toDate: '',
    reason: '',
    destination: '',
    parentPhone: '',
  });
  const [otp, setOtp] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('verify');
  };

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setStep('success');
    }, 2000);
  };

  if (step === 'verify') {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md w-full">
          <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Phone className="w-10 h-10 text-orange-600" />
          </div>
          <h2 className="text-3xl mb-4 text-gray-800">Parent Verification</h2>
          <p className="text-gray-600 mb-8">
            OTP sent to parent's phone:<br />
            <span className="text-gray-800">{formData.parentPhone}</span>
          </p>

          <div className="mb-8">
            <label className="block text-gray-700 mb-2">Enter 6-digit OTP</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-all text-center text-2xl tracking-widest"
              placeholder="000000"
              maxLength={6}
            />
          </div>

          <button
            onClick={handleVerify}
            disabled={otp.length !== 6 || isVerifying}
            className="w-full py-4 bg-gradient-to-r from-orange-600 to-yellow-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none mb-4"
          >
            {isVerifying ? (
              <span className="flex items-center gap-2 justify-center">
                <Loader className="w-5 h-5 animate-spin" />
                Verifying...
              </span>
            ) : (
              'Verify & Submit'
            )}
          </button>

          <button
            onClick={() => setStep('form')}
            className="text-gray-600 hover:text-gray-800 transition-all"
          >
            ← Change phone number
          </button>

          <p className="text-sm text-gray-500 mt-8">
            ✓ No manual calls from caretaker<br />
            ✓ Instant parent verification<br />
            ✓ Digital record maintained
          </p>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl mb-4 text-gray-800">Leave Request Approved!</h2>
          <p className="text-gray-600 mb-8">
            Parent verification successful.<br />
            Your home leave has been recorded.
          </p>

          <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left text-sm">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Student:</span>
                <span className="text-gray-800">{studentInfo.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration:</span>
                <span className="text-gray-800">{formData.fromDate} to {formData.toDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Destination:</span>
                <span className="text-gray-800">{formData.destination}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="text-green-600">✓ Verified</span>
              </div>
            </div>
          </div>

          <button
            onClick={onBack}
            className="w-full py-4 bg-gradient-to-r from-orange-600 to-yellow-600 text-white rounded-lg hover:shadow-2xl transition-all"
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
          <div className="bg-gradient-to-r from-orange-600 to-yellow-600 p-8 text-white">
            <h1 className="text-3xl mb-2">Home Leave Request</h1>
            <p className="text-white/90">Digital parent verification - no manual calls needed</p>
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

            {/* Dates */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">From Date *</label>
                <input
                  type="date"
                  value={formData.fromDate}
                  onChange={(e) => setFormData({ ...formData, fromDate: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">To Date *</label>
                <input
                  type="date"
                  value={formData.toDate}
                  onChange={(e) => setFormData({ ...formData, toDate: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-all"
                  required
                />
              </div>
            </div>

            {/* Destination */}
            <div>
              <label className="block text-gray-700 mb-2">Destination (Home Address) *</label>
              <input
                type="text"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-all"
                placeholder="Where are you going?"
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
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-all resize-none"
                placeholder="Explain the reason..."
                required
              ></textarea>
            </div>

            {/* Parent Phone */}
            <div>
              <label className="block text-gray-700 mb-2">
                <Phone className="w-4 h-4 inline mr-2" />
                Parent/Guardian Phone Number *
              </label>
              <input
                type="tel"
                value={formData.parentPhone}
                onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-all"
                placeholder="+91 98765 43210"
                required
              />
              <p className="text-sm text-gray-500 mt-2">
                OTP will be sent to this number for verification
              </p>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-orange-600 to-yellow-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all"
            >
              Send OTP to Parent
            </button>

            <p className="text-center text-sm text-gray-500">
              ✓ Replaces manual caretaker calls<br />
              ✓ Instant parent verification via OTP<br />
              ✓ Digital record of all leaves
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
