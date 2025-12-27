import { useEffect, useState } from 'react';

type Role = 'student' | 'admin';

type User = {
  email: string;
  password: string;
  role: Role;
  name?: string;
};

function getUsers(): User[] {
  try {
    const raw = localStorage.getItem('hms_users');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: User[]) {
  localStorage.setItem('hms_users', JSON.stringify(users));
}

interface AdminSetupProps {
  onBack: () => void;
  onCreated: () => void;
}

export function AdminSetup({ onBack, onCreated }: AdminSetupProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    const hasAdmin = getUsers().some(u => u.role === 'admin');
    if (hasAdmin) setInfo('Admin already exists. Please login.');
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const users = getUsers();
    if (users.some(u => u.role === 'admin')) {
      setError('Admin already exists.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (users.find(u => u.email === email)) {
      setError('Email already in use.');
      return;
    }
    const admin: User = { name, email, password, role: 'admin' };
    const next = [admin, ...users];
    saveUsers(next);
    localStorage.setItem('hms_session', JSON.stringify({ email, role: 'admin' }));
    onCreated();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl text-gray-800">Admin Setup</h2>
          <button onClick={onBack} className="text-gray-600 hover:text-gray-800">Back</button>
        </div>
        {info && (
          <p className="mb-4 text-blue-600">{info}</p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Name</label>
            <input value={name} onChange={e=>setName(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Email</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Confirm Password</label>
            <input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" className="w-full py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900">Create Admin</button>
        </form>
      </div>
    </div>
  );
}
