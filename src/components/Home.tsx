import { Building2, FileText, Phone, Calendar, ShoppingBag, Utensils, Bell } from 'lucide-react';

interface HomeProps {
  onLogin: () => void;
  onAdminSetup: () => void;
}

export function Home({ onLogin, onAdminSetup }: HomeProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        
        <nav className="relative container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Building2 className="w-8 h-8" />
            <span className="text-2xl">HostelEase</span>
          </div>
          <button
            onClick={() => onLogin()}
            className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all"
          >
            Login
          </button>
          <button
            onClick={() => onAdminSetup()}
            className="ml-3 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all"
          >
            Admin Setup
          </button>
        </nav>

        <div className="relative container mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl mb-4">
            Digital Hostel Management
          </h1>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Say goodbye to paper notes, long queues, and manual registers. 
            Manage everything digitally in one place.
          </p>
          <button
            onClick={() => onLogin()}
            className="px-10 py-4 bg-white text-blue-600 rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all text-lg"
          >
            Get Started (Login)
          </button>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#f0f9ff"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            ></path>
          </svg>
        </div>
      </header>

      {/* Problems We Solve */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-4xl text-center mb-12 text-gray-800">
          Problems We Solve
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <ProblemCard
            icon={<FileText className="w-10 h-10 text-red-600" />}
            problem="Writing complaints in office room with paper notes"
            solution="Submit complaints online instantly from your phone"
            color="red"
          />
          <ProblemCard
            icon={<Phone className="w-10 h-10 text-orange-600" />}
            problem="Hostel caretaker manually calls parents for leave"
            solution="Digital parent verification via phone/SMS"
            color="orange"
          />
          <ProblemCard
            icon={<Calendar className="w-10 h-10 text-blue-600" />}
            problem="Writing and getting signatures on college leave letters"
            solution="Digital leave letters with electronic signatures"
            color="blue"
          />
          <ProblemCard
            icon={<ShoppingBag className="w-10 h-10 text-green-600" />}
            problem="Manual register for Friday shop outings"
            solution="Quick digital check-in/check-out system"
            color="green"
          />
          <ProblemCard
            icon={<Utensils className="w-10 h-10 text-purple-600" />}
            problem="Long queues for veg/non-veg mess selection"
            solution="Pre-select meals on your phone, skip the line"
            color="purple"
          />
          <ProblemCard
            icon={<Bell className="w-10 h-10 text-pink-600" />}
            problem="Missing important hostel updates and announcements"
            solution="Instant notifications for all updates"
            color="pink"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white text-center">
          <h2 className="text-4xl mb-4">Ready to Go Digital?</h2>
          <p className="text-xl mb-8 text-white/90">
            Join hundreds of students already using HostelEase
          </p>
          <button
            onClick={() => onLogin()}
            className="px-10 py-4 bg-white text-blue-600 rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all text-lg"
          >
            Get Started Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Building2 className="w-6 h-6" />
            <span className="text-xl">HostelEase</span>
          </div>
          <p className="text-gray-400">
            Making hostel life easier, one click at a time.
          </p>
        </div>
      </footer>
    </div>
  );
}

interface ProblemCardProps {
  icon: React.ReactNode;
  problem: string;
  solution: string;
  color: string;
}

function ProblemCard({ icon, problem, solution, color }: ProblemCardProps) {
  const borderColors: Record<string, string> = {
    red: 'border-red-200 hover:border-red-400',
    orange: 'border-orange-200 hover:border-orange-400',
    blue: 'border-blue-200 hover:border-blue-400',
    green: 'border-green-200 hover:border-green-400',
    purple: 'border-purple-200 hover:border-purple-400',
    pink: 'border-pink-200 hover:border-pink-400',
  };

  return (
    <div className={`p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all border-2 ${borderColors[color]}`}>
      <div className="mb-4">{icon}</div>
      <div className="mb-3">
        <span className="text-xs text-red-600 uppercase tracking-wide">❌ Problem</span>
        <p className="text-gray-700 mt-1">{problem}</p>
      </div>
      <div>
        <span className="text-xs text-green-600 uppercase tracking-wide">✅ Solution</span>
        <p className="text-gray-900 mt-1">{solution}</p>
      </div>
    </div>
  );
}
