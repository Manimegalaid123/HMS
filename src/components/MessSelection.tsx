import { useState } from 'react';
import { ArrowLeft, Utensils, CheckCircle } from 'lucide-react';

interface MessSelectionProps {
  studentInfo: {
    name: string;
    room: string;
    rollNo: string;
  };
  onBack: () => void;
}

export function MessSelection({ studentInfo, onBack }: MessSelectionProps) {
  const [selections, setSelections] = useState<Record<string, 'veg' | 'non-veg'>>({
    tomorrow: 'veg',
  });
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 3000);
  };

  const days = [
    { id: 'tomorrow', label: 'Tomorrow', date: 'Dec 28' },
    { id: 'day2', label: 'Day After', date: 'Dec 29' },
    { id: 'day3', label: 'Dec 30', date: 'Dec 30' },
  ];

  if (showConfirmation) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl mb-4 text-gray-800">Selection Confirmed!</h2>
          <p className="text-gray-600 mb-8">
            Your mess food preferences have been saved.<br />
            No need to stand in queue for tokens!
          </p>

          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h3 className="text-gray-800 mb-4">Your Selections</h3>
            {days.map((day) => (
              <div key={day.id} className="flex justify-between items-center py-2">
                <span className="text-gray-600">{day.label} ({day.date})</span>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  selections[day.id] === 'veg' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {selections[day.id] === 'veg' ? '🥗 Veg' : '🍗 Non-Veg'}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={onBack}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-2xl transition-all"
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
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
            <h1 className="text-3xl mb-2">Mess Food Selection</h1>
            <p className="text-white/90">Select your meals in advance - skip the queue and token system</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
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
                  <span className="text-gray-600">Current Week:</span>
                  <p className="text-gray-800">Week 15</p>
                </div>
              </div>
            </div>

            {/* Meal Selection */}
            <div className="space-y-6">
              <h2 className="text-xl text-gray-800">Select Your Meals</h2>
              
              {days.map((day) => (
                <div key={day.id} className="border-2 border-gray-200 rounded-xl p-6 hover:border-purple-300 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg text-gray-800">{day.label}</h3>
                      <p className="text-gray-600 text-sm">{day.date}, 2025</p>
                    </div>
                    <Utensils className="w-6 h-6 text-gray-400" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setSelections({ ...selections, [day.id]: 'veg' })}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selections[day.id] === 'veg'
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <div className="text-3xl mb-2">🥗</div>
                      <div className="text-gray-800">Vegetarian</div>
                      {selections[day.id] === 'veg' && (
                        <div className="text-green-600 text-sm mt-1">✓ Selected</div>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelections({ ...selections, [day.id]: 'non-veg' })}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selections[day.id] === 'non-veg'
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200 hover:border-red-300'
                      }`}
                    >
                      <div className="text-3xl mb-2">🍗</div>
                      <div className="text-gray-800">Non-Vegetarian</div>
                      {selections[day.id] === 'non-veg' && (
                        <div className="text-red-600 text-sm mt-1">✓ Selected</div>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Info Box */}
            <div className="mt-8 bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Utensils className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-purple-800">
                  <p className="mb-1">Benefits of online selection:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>No need to stand in queue</li>
                    <li>No physical tokens required</li>
                    <li>Caretaker gets digital count automatically</li>
                    <li>Can change selection until 6 PM previous day</li>
                  </ul>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all"
            >
              Confirm Selections
            </button>

            <p className="text-center text-sm text-gray-500 mt-4">
              ✓ Replaces queue and token system<br />
              ✓ Caretaker gets automatic count<br />
              ✓ Change anytime before deadline
            </p>
          </form>

          {/* Current Week Summary */}
          <div className="p-8 bg-gray-50 border-t-2">
            <h3 className="text-lg mb-4 text-gray-800">This Week's Summary</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-white rounded-lg">
                <p className="text-gray-600 mb-1">Veg Meals</p>
                <p className="text-2xl text-green-600">4</p>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <p className="text-gray-600 mb-1">Non-Veg Meals</p>
                <p className="text-2xl text-red-600">3</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
