import { useState } from 'react';
import { ArrowLeft, Phone, Calendar, User, AlertCircle, CheckCircle2, Loader } from 'lucide-react';

interface LeaveRequestProps {
  userRole: 'student' | 'parent' | 'admin' | null;
  onNavigate: (page: string) => void;
  onBack: () => void;
}

type Step = 'form' | 'verification' | 'success';

export function LeaveRequest({ userRole, onBack }: LeaveRequestProps) {
  const [step, setStep] = useState<Step>('form');
  const [formData, setFormData] = useState({
    studentName: '',
    roomNumber: '',
    fromDate: '',
    toDate: '',
    reason: '',
    parentPhone: '',
    destination: '',
  });
  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('verification');
  };

  const handleVerification = () => {
    setIsVerifying(true);
    // Simulate phone verification
    setTimeout(() => {
      setIsVerifying(false);
      setStep('success');
    }, 2000);
  };

  const isParent = userRole === 'parent';

  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Progress Indicator */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
            <h1 className="text-3xl mb-4">Leave Permission Request</h1>
            <div className="flex items-center gap-4">
              <StepIndicator active={step === 'form'} completed={step !== 'form'} label="Details" />
              <div className="flex-1 h-1 bg-white/30 rounded"></div>
              <StepIndicator active={step === 'verification'} completed={step === 'success'} label="Verification" />
              <div className="flex-1 h-1 bg-white/30 rounded"></div>
              <StepIndicator active={step === 'success'} completed={false} label="Complete" />
            </div>
          </div>

          <div className="p-8">
            {/* Form Step */}
            {step === 'form' && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      Student Name
                    </label>
                    <input
                      type="text"
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-all"
                      placeholder="Enter student name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Room Number</label>
                    <input
                      type="text"
                      value={formData.roomNumber}
                      onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-all"
                      placeholder="e.g., A-201"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      From Date
                    </label>
                    <input
                      type="date"
                      value={formData.fromDate}
                      onChange={(e) => setFormData({ ...formData, fromDate: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      To Date
                    </label>
                    <input
                      type="date"
                      value={formData.toDate}
                      onChange={(e) => setFormData({ ...formData, toDate: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Destination</label>
                  <input
                    type="text"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-all"
                    placeholder="Where will you be staying?"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Reason for Leave</label>
                  <textarea
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-all resize-none"
                    placeholder="Please explain the reason for leave..."
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Parent/Guardian Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.parentPhone}
                    onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-all"
                    placeholder="+1 (555) 000-0000"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    A verification code will be sent to this number
                  </p>
                </div>

                <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-blue-800">
                    <p className="mb-1">Parent verification is required for all leave requests.</p>
                    <p>Once submitted, a verification code will be sent to the provided phone number.</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all"
                >
                  Continue to Verification
                </button>
              </form>
            )}

            {/* Verification Step */}
            {step === 'verification' && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone className="w-10 h-10 text-indigo-600" />
                </div>
                <h2 className="text-2xl mb-4 text-gray-800">Phone Verification</h2>
                <p className="text-gray-600 mb-8">
                  A 6-digit verification code has been sent to<br />
                  <span className="text-gray-800">{formData.parentPhone}</span>
                </p>

                <div className="max-w-md mx-auto mb-8">
                  <label className="block text-gray-700 mb-2">Enter Verification Code</label>
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition-all text-center text-2xl tracking-widest"
                    placeholder="000000"
                    maxLength={6}
                  />
                </div>

                <button
                  onClick={handleVerification}
                  disabled={verificationCode.length !== 6 || isVerifying}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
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
                  className="mt-4 text-gray-600 hover:text-gray-800 transition-all"
                >
                  Change phone number
                </button>
              </div>
            )}

            {/* Success Step */}
            {step === 'success' && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-2xl mb-4 text-gray-800">Leave Request Submitted!</h2>
                <p className="text-gray-600 mb-8">
                  Your leave request has been successfully submitted and verified.<br />
                  You'll be notified once it's reviewed by the administration.
                </p>

                <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-md mx-auto text-left">
                  <h3 className="text-gray-800 mb-4">Request Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Student:</span>
                      <span className="text-gray-800">{formData.studentName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Room:</span>
                      <span className="text-gray-800">{formData.roomNumber}</span>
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
                      <span className="text-yellow-600">Pending Review</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={onBack}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all"
                >
                  Return to Dashboard
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepIndicator({ active, completed, label }: { active: boolean; completed: boolean; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center ${
          completed
            ? 'bg-green-400'
            : active
            ? 'bg-white text-indigo-600'
            : 'bg-white/30'
        }`}
      >
        {completed ? (
          <CheckCircle2 className="w-6 h-6 text-white" />
        ) : (
          <div className="w-2 h-2 bg-current rounded-full"></div>
        )}
      </div>
      <span className="text-xs text-white/90">{label}</span>
    </div>
  );
}
