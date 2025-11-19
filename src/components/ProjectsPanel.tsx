import { useState, useEffect } from 'react'
import './ProjectsPanel.css'

interface Project {
  id: string
  name: string
  description: string
  created: string
  modified: string
  recordings: number
  models: number
}

function ProjectsPanel() {
  const [projects, setProjects] = useState<Project[]>([])
  const [showNewProjectDialog, setShowNewProjectDialog] = useState(false)
  const [newProjectName, setNewProjectName] = useState('')
  const [newProjectDescription, setNewProjectDescription] = useState('')

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    if (window.electron) {
      const savedProjects = await window.electron.store.get('projects')
      if (savedProjects) {
        setProjects(savedProjects)
      }
    }
  }

  const createProject = async () => {
    if (!newProjectName.trim()) {
      alert('Please enter a project name')
      return
    }

    const newProject: Project = {
      id: `project-${Date.now()}`,
      name: newProjectName,
      description: newProjectDescription,
      created: new Date().toISOString(),
      modified: new Date().toISOString(),
      recordings: 0,
      models: 0
    }

    const updatedProjects = [...projects, newProject]
    setProjects(updatedProjects)

    if (window.electron) {
      await window.electron.store.set('projects', updatedProjects)
      await window.electron.log.info(`Project created: ${newProjectName}`)
    }

    setShowNewProjectDialog(false)
    setNewProjectName('')
    setNewProjectDescription('')
  }

  const deleteProject = async (projectId: string) => {
    if (confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      const updatedProjects = projects.filter(p => p.id !== projectId)
      setProjects(updatedProjects)

      if (window.electron) {
        await window.electron.store.set('projects', updatedProjects)
      }
    }
  }

  return (
    <div className="projects-panel">
      <div className="panel-header">
        <div>
          <h2>Projects</h2>
          <p className="panel-description">
            Organize your voice cloning work into projects
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowNewProjectDialog(true)}
        >
          <span className="btn-icon">➕</span>
          New Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="empty-state-large">
          <div className="empty-icon-large">📁</div>
          <h3>No projects yet</h3>
          <p>Create your first project to organize your recordings and voice models</p>
          <button
            className="btn btn-primary btn-large"
            onClick={() => setShowNewProjectDialog(true)}
          >
            <span className="btn-icon">➕</span>
            Create First Project
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <div className="project-icon">📁</div>
                <button
                  className="btn-icon-only btn-danger-ghost"
                  onClick={() => deleteProject(project.id)}
                  title="Delete project"
                >
                  🗑️
                </button>
              </div>
              <h3 className="project-name">{project.name}</h3>
              {project.description && (
                <p className="project-description">{project.description}</p>
              )}
              <div className="project-stats">
                <div className="stat">
                  <span className="stat-value">{project.recordings}</span>
                  <span className="stat-label">Recordings</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{project.models}</span>
                  <span className="stat-label">Models</span>
                </div>
              </div>
              <div className="project-footer">
                <span className="project-date">
                  Modified: {new Date(project.modified).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {showNewProjectDialog && (
        <div className="modal-overlay" onClick={() => setShowNewProjectDialog(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create New Project</h3>
              <button
                className="btn-close"
                onClick={() => setShowNewProjectDialog(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Project Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Podcast Series, Audiobook"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description (Optional)</label>
                <textarea
                  className="form-textarea"
                  rows={3}
                  placeholder="Brief description of the project..."
                  value={newProjectDescription}
                  onChange={(e) => setNewProjectDescription(e.target.value)}
                ></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setShowNewProjectDialog(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={createProject}
                disabled={!newProjectName.trim()}
              >
                <span className="btn-icon">✓</span>
                Create Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectsPanel
