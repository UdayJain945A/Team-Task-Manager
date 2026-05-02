'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  return (
    <nav className="glass-nav" style={{ padding: '1rem 0' }}>
      <div className="container flex justify-between items-center">
        <Link href="/dashboard" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Task<span style={{ color: 'var(--primary)' }}>Manager</span>
        </Link>
        <div className="flex gap-4 items-center">
          <Link href="/projects" style={{ fontWeight: 500 }}>Projects</Link>
          <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
