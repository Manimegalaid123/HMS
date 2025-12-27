import { useState } from 'react';

type SignupUser = {
  email: string;
  password: string;
  role: 'student' | 'admin';
  name?: string;
  room?: string;
  rollNo?: string;
};

interface SignupProps {
  onBack: () => void;
  onSuccess: (user: SignupUser) => void;
}

function getUsers(): SignupUser[] {
  try {
    const raw = localStorage.getItem('hms_users');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: SignupUser[]) {
  localStorage.setItem('hms_users', JSON.stringify(users));
}

export function Signup({ onBack, onSuccess }: SignupProps) {
  const [name, setName] = useState('');
  const [room, setRoom] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'admin'>('student');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const users = getUsers();
    if (users.find(u => u.email === email)) {
      setError('Email already registered.');
      return;
    }
    const newUser: SignupUser = { email, password, role, name, room, rollNo };
    saveUsers([...users, newUser]);
    onSuccess(newUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl text-gray-800">Create Account</h2>
          <button onClick={onBack} className="text-gray-600 hover:text-gray-800">Back</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Room</label>
              <input value={room} onChange={(e) => setRoom(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none" required />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Roll No</label>
              <input value={rollNo} onChange={(e) => setRollNo(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none" required />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value as 'student' | 'admin')} className="w-full px-4 py-2 border rounded-lg focus:outline-none">
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" className="w-full py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900">Sign Up</button>
        </form>
      </div>
    </div>
  );
}
