import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
      <div style={{ background: 'var(--surface)', padding: '3rem', borderRadius: 'var(--radius-lg)', maxWidth: '600px', width: '100%', boxShadow: 'var(--shadow-glow)' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', background: 'linear-gradient(to right, #4f46e5, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Team Task Manager
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Streamline your workflow, manage projects effortlessly, and collaborate like never before. 
          The ultimate productivity tool for modern teams.
        </p>
        
        <div className="flex justify-center gap-4">
          <Link href="/auth/signup" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Get Started
          </Link>
          <Link href="/auth/login" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
