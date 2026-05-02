import { getSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const session = await getSession();
  if (!session) redirect('/auth/login');

  const isAdmin = session.role === 'ADMIN';

  // Fetch some stats
  const totalProjects = await prisma.project.count({
    where: isAdmin ? { ownerId: session.id } : { members: { some: { id: session.id } } }
  });

  const totalTasks = await prisma.task.count({
    where: isAdmin ? { project: { ownerId: session.id } } : { assigneeId: session.id }
  });

  const completedTasks = await prisma.task.count({
    where: {
      status: 'COMPLETED',
      ...(isAdmin ? { project: { ownerId: session.id } } : { assigneeId: session.id })
    }
  });

  return (
    <>
      <Navbar />
      <main className="container mt-8">
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>
          Welcome, {session.name || session.email} <span className="badge badge-progress">{session.role}</span>
        </h1>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <h3 style={{ color: 'var(--text-secondary)' }}>Projects</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)' }}>{totalProjects}</p>
          </div>
          <div className="card text-center">
            <h3 style={{ color: 'var(--text-secondary)' }}>Total Tasks</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--warning)' }}>{totalTasks}</p>
          </div>
          <div className="card text-center">
            <h3 style={{ color: 'var(--text-secondary)' }}>Completed Tasks</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--success)' }}>{completedTasks}</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Link href="/projects" className="btn btn-primary">View Projects</Link>
        </div>
      </main>
    </>
  );
}
