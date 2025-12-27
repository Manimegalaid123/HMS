import { useEffect, useState } from 'react';

interface ChangePasswordProps {
  onBack: () => void;
}

type User = {
  email: string;
  password: string;
  role: 'student' | 'admin';
  name?: string;
  room?: string;
  rollNo?: string;
};

function getSession(): { email: string; role: 'student' | 'admin' } | null {
  try {
    const raw = localStorage.getItem('hms_session');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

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

export function ChangePassword({ onBack }: ChangePasswordProps) {
  const [email, setEmail] = useState('');
  const [oldPw, setOldPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const s = getSession();
    if (s?.email) setEmail(s.email);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    if (!email) {
      setError('Not logged in.');
      return;
    }
    if (newPw.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (newPw !== confirmPw) {
      setError('New passwords do not match.');
      return;
    }
    const users = getUsers();
    const idx = users.findIndex(u => u.email === email);
    if (idx === -1) {
      setError('User not found.');
      return;
    }
    if (users[idx].password !== oldPw) {
      setError('Old password is incorrect.');
      return;
    }
    users[idx].password = newPw;
    saveUsers(users);
    setMessage('Password updated successfully.');
    setOldPw('');
    setNewPw('');
    setConfirmPw('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl text-gray-800">Change Password</h2>
          <button onClick={onBack} className="text-gray-600 hover:text-gray-800">Back</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Email</label>
            <input value={email} readOnly className="w-full px-4 py-2 border rounded-lg bg-gray-100" />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Old Password</label>
            <input type="password" value={oldPw} onChange={e=>setOldPw(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">New Password</label>
            <input type="password" value={newPw} onChange={e=>setNewPw(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Confirm New Password</label>
            <input type="password" value={confirmPw} onChange={e=>setConfirmPw(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          {message && <p className="text-green-600 text-sm">{message}</p>}
          <button type="submit" className="w-full py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900">Update Password</button>
        </form>
      </div>
    </div>
  );
}
