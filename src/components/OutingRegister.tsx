import { useState } from 'react';
import { ArrowLeft, ShoppingBag, CheckCircle, Clock } from 'lucide-react';

interface OutingRegisterProps {
  studentInfo: {
    name: string;
    room: string;
    rollNo: string;
  };
  onBack: () => void;
}

export function OutingRegister({ studentInfo, onBack }: OutingRegisterProps) {
  const [isCheckedOut, setIsCheckedOut] = useState(false);
  const [checkOutTime, setCheckOutTime] = useState<Date | null>(null);
  const [purpose, setPurpose] = useState('');
  const [destination, setDestination] = useState('');

  const handleCheckOut = () => {
    if (!purpose || !destination) return;
    setCheckOutTime(new Date());
    setIsCheckedOut(true);
  };

  const handleCheckIn = () => {
    setIsCheckedOut(false);
    setCheckOutTime(null);
    setPurpose('');
    setDestination('');
  };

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
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-8 text-white">
            <h1 className="text-3xl mb-2">Outing Register</h1>
            <p className="text-white/90">Digital check-in/out for shop visits - no paper register</p>
          </div>

          <div className="p-8">
            {/* Student Info */}
            <div className="bg-gray-50 rounded-lg p-4 mb-8">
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
                  <span className="text-gray-600">Status:</span>
                  <p className={isCheckedOut ? 'text-orange-600' : 'text-green-600'}>
                    {isCheckedOut ? '🔴 Checked Out' : '🟢 In Hostel'}
                  </p>
                </div>
              </div>
            </div>

            {!isCheckedOut ? (
              /* Check Out Form */
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">Purpose of Outing *</label>
                  <select
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none transition-all"
                  >
                    <option value="">Select purpose</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Medical">Medical/Pharmacy</option>
                    <option value="Stationery">Stationery</option>
                    <option value="Food">Food/Snacks</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Destination *</label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none transition-all"
                    placeholder="e.g., City Mall, Medical Store"
                  />
                </div>

                <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    📱 Quick check-out before leaving for shops on Friday<br />
                    ✓ No manual register needed<br />
                    ✓ Remember to check-in when you return
                  </p>
                </div>

                <button
                  onClick={handleCheckOut}
                  disabled={!purpose || !destination}
                  className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Check Out
                </button>
              </div>
            ) : (
              /* Checked Out Status */
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-10 h-10 text-orange-600" />
                </div>
                <h2 className="text-3xl mb-4 text-gray-800">You're Checked Out</h2>
                <p className="text-gray-600 mb-8">
                  Have a safe trip! Remember to check-in when you return.
                </p>

                <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-md mx-auto text-left">
                  <h3 className="text-gray-800 mb-4">Outing Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Purpose:</span>
                      <span className="text-gray-800">{purpose}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Destination:</span>
                      <span className="text-gray-800">{destination}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Check-out Time:</span>
                      <span className="text-gray-800">{checkOutTime?.toLocaleTimeString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="text-gray-800">
                        {Math.floor((Date.now() - (checkOutTime?.getTime() || 0)) / 60000)} mins
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCheckIn}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Check In (I'm Back)
                </button>
              </div>
            )}

            {/* Recent Outings */}
            {!isCheckedOut && (
              <div className="mt-8">
                <h3 className="text-lg mb-4 text-gray-800">Recent Outings</h3>
                <div className="space-y-3">
                  <OutingHistoryItem
                    purpose="Shopping"
                    destination="City Mall"
                    date="Dec 20, 2025"
                    duration="2h 15m"
                  />
                  <OutingHistoryItem
                    purpose="Medical"
                    destination="Apollo Pharmacy"
                    date="Dec 13, 2025"
                    duration="45m"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function OutingHistoryItem({ purpose, destination, date, duration }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
      <div className="flex items-center gap-3">
        <ShoppingBag className="w-5 h-5 text-gray-600" />
        <div>
          <p className="text-gray-800">{purpose}</p>
          <p className="text-sm text-gray-600">{destination}</p>
        </div>
      </div>
      <div className="text-right text-sm text-gray-600">
        <p>{date}</p>
        <p>{duration}</p>
      </div>
    </div>
  );
}
