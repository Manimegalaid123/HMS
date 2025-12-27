import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, UserPlus, Trash2, RefreshCw, Copy } from 'lucide-react';

type Role = 'student' | 'admin';

type User = {
  email: string;
  password: string;
  role: Role;
  name?: string;
  room?: string;
  rollNo?: string;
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

function genPassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#$%';
  let pw = '';
  for (let i = 0; i < 10; i++) pw += chars[Math.floor(Math.random() * chars.length)];
  return pw;
}

interface AdminUsersProps {
  onBack: () => void;
}

export function AdminUsers({ onBack }: AdminUsersProps) {
  const [name, setName] = useState('');
  const [room, setRoom] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(genPassword());
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  const submitDisabled = useMemo(() => !email || !password || !name || !room || !rollNo, [email, password, name, room, rollNo]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const existing = getUsers();
    if (existing.find(u => u.email === email)) {
      setError('Email already exists');
      return;
    }
    const newUser: User = { email, password, role: 'student', name, room, rollNo };
    const next = [newUser, ...existing];
    saveUsers(next);
    setUsers(next);
  };

  const handleDelete = (emailToDelete: string) => {
    const next = users.filter(u => u.email !== emailToDelete);
    saveUsers(next);
    setUsers(next);
  };

  const copyCreds = (u: User) => {
    const text = `HostelEase Login\nEmail: ${u.email}\nPassword: ${u.password}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-7xl">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-all">
          <ArrowLeft className="w-5 h-5" /> Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl text-gray-800 mb-8 flex items-center gap-2"><UserPlus className="w-8 h-8 text-blue-600"/> Add Student Account</h1>
          <form onSubmit={handleAdd} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input value={name} onChange={e=>setName(e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition" placeholder="Student name" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Room</label>
                <input value={room} onChange={e=>setRoom(e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition" placeholder="e.g., A-201" required />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Roll No</label>
                <input value={rollNo} onChange={e=>setRollNo(e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition" placeholder="e.g., CS21B1001" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition" placeholder="student@example.com" required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="flex gap-2">
                <input value={password} onChange={e=>setPassword(e.target.value)} className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition" required />
                <button type="button" onClick={()=>setPassword(genPassword())} className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2" title="Generate password">
                  <RefreshCw className="w-5 h-5"/>
                </button>
              </div>
            </div>

            {error && <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded"><p className="font-medium">{error}</p></div>}

            <div className="pt-4">
              <button disabled={submitDisabled} className="w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition">
                Add Student Account
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Student Accounts</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-700 border-b-2 border-gray-200">
                  <th className="p-4 font-semibold">Name</th>
                  <th className="p-4 font-semibold">Email</th>
                  <th className="p-4 font-semibold">Room</th>
                  <th className="p-4 font-semibold">Roll No</th>
                  <th className="p-4 font-semibold text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 && (
                  <tr><td className="p-4 text-gray-500 text-center" colSpan={5}>No students added yet</td></tr>
                )}
                {users.map(u => (
                  <tr key={u.email} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="p-4 font-medium text-gray-800">{u.name}</td>
                    <td className="p-4 text-gray-700">{u.email}</td>
                    <td className="p-4 text-gray-700">{u.room}</td>
                    <td className="p-4 text-gray-700">{u.rollNo}</td>
                    <td className="p-4 flex gap-2 justify-center">
                      <button onClick={()=>copyCreds(u)} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition font-medium text-sm flex items-center gap-1">
                        <Copy className="w-4 h-4"/>Copy
                      </button>
                      <button onClick={()=>handleDelete(u.email)} className="px-3 py-1 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-medium text-sm flex items-center gap-1">
                        <Trash2 className="w-4 h-4"/>Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
