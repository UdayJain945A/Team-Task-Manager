'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import CreateProjectModal from '@/components/CreateProjectModal';

interface Project {
  id: string;
  name: string;
  description: string;
  owner: { name: string };
  _count: { tasks: number; members: number };
}

interface User {
  id: string;
  role: string;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchProjects = () => {
    setLoading(true);
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setProjects(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProjects();
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (!data.error) setUser(data);
      });
  }, []);

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchProjects();
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to delete project');
      }
    } catch (err) {
      alert('Failed to delete project');
    }
  };

  return (
    <>
      <Navbar />
      <main className="container mt-8">
        <div className="flex justify-between items-center mb-6">
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Projects</h1>
          {user?.role === 'ADMIN' && (
            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>+ New Project</button>
          )}
        </div>

        {loading ? (
          <p>Loading projects...</p>
        ) : (
          <div className="grid grid-cols-2 gap-6">
            {projects.map(project => (
              <Link href={`/projects/${project.id}`} key={project.id} className="card" style={{ position: 'relative' }}>
                <div className="flex justify-between items-start">
                  <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{project.name}</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{project.description || 'No description'}</p>
                  </div>
                  {user?.role === 'ADMIN' && (
                    <button 
                      className="btn btn-secondary" 
                      style={{ padding: '0.25rem 0.5rem', color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.2)' }}
                      onClick={(e) => handleDelete(e, project.id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
                <div className="flex justify-between items-center" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  <span>Tasks: {project._count.tasks}</span>
                  <span>Owner: {project.owner?.name}</span>
                </div>
              </Link>
            ))}
            {projects.length === 0 && <p>No projects found.</p>}
          </div>
        )}
      </main>

      <CreateProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchProjects} 
      />
    </>
  );
}
