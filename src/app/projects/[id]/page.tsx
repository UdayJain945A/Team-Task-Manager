'use client';

import { useState, useEffect, use } from 'react';
import Navbar from '@/components/Navbar';
import CreateTaskModal from '@/components/CreateTaskModal';

interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  assignee: { name: string } | null;
}

interface Project {
  id: string;
  name: string;
  description: string;
  tasks: Task[];
}

interface User {
  id: string;
  role: string;
}

export default function ProjectDetails({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchProject = () => {
    setLoading(true);
    fetch(`/api/projects/${resolvedParams.id}`)
      .then(res => res.json())
      .then(data => {
        if (data && !data.error) setProject(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProject();
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (!data.error) setUser(data);
      });
  }, [resolvedParams.id]);

  if (loading) return <><Navbar /><main className="container mt-8"><p>Loading...</p></main></>;
  if (!project) return <><Navbar /><main className="container mt-8"><p>Project not found</p></main></>;

  const handleStatusChange = async (taskId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setProject({ ...project, tasks: project.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t) });
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to update status');
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      const res = await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
      if (res.ok) {
        fetchProject();
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to delete task');
      }
    } catch (err) {
      alert('Failed to delete task');
    }
  };

  return (
    <>
      <Navbar />
      <main className="container mt-8">
        <div className="mb-8">
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>{project.name}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{project.description}</p>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Tasks</h2>
          {user?.role === 'ADMIN' && (
            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>+ Add Task</button>
          )}
        </div>

        <div className="flex-col gap-4">
          {project.tasks.map(task => (
            <div key={task.id} className="card flex justify-between items-center" style={{ padding: '1rem 1.5rem' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{task.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Assignee: {task.assignee?.name || 'Unassigned'}</p>
              </div>
              <div className="flex gap-4 items-center">
                <select 
                  className="input" 
                  style={{ width: 'auto', padding: '0.5rem' }} 
                  value={task.status} 
                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                >
                  <option value="PENDING">Pending</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="OVERDUE">Overdue</option>
                </select>
                <span className={`badge badge-${task.status.toLowerCase().replace('_', '-')}`}>{task.status.replace('_', ' ')}</span>
                {user?.role === 'ADMIN' && (
                  <button 
                    className="btn btn-secondary" 
                    style={{ padding: '0.4rem', color: 'var(--danger)', fontSize: '0.75rem' }}
                    onClick={() => handleDeleteTask(task.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
          {project.tasks.length === 0 && <p>No tasks found.</p>}
        </div>
      </main>

      <CreateTaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchProject} 
        projectId={project.id}
      />
    </>
  );
}
