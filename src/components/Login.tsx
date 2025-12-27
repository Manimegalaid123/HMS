import { useState } from 'react';

type LoginUser = {
  email: string;
  password: string;
  role: 'student' | 'admin';
  name?: string;
  room?: string;
  rollNo?: string;
};

interface LoginProps {
  onBack: () => void;
  onSuccess: (user: LoginUser) => void;
}

function getUsers(): LoginUser[] {
  try {
    const raw = localStorage.getItem('hms_users');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function Login({ onBack, onSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const users = getUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) {
      setError('Invalid email or password.');
      return;
    }
    // Persist session
    localStorage.setItem('hms_session', JSON.stringify({ email: found.email, role: found.role }));
    onSuccess(found);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl text-gray-800">Login</h2>
          <button onClick={onBack} className="text-gray-600 hover:text-gray-800">Back</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              required
            />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" className="w-full py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900">Login</button>
        </form>
        {/* Signup removed: Admin creates accounts */}
      </div>
    </div>
  );
}
