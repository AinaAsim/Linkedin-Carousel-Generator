import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit3, 
  Copy, 
  Trash2, 
  Download, 
  FolderKanban, 
  Calendar, 
  Clock, 
  Check, 
  X,
  Layers,
  Images,
  Upload
} from 'lucide-react';
import './SavedCarousels.css';

export default function SavedCarousels({
  projects = [],
  activeProjectId,
  onSelectProject,
  onCreateNewProject,
  onImportPDF,
  onDuplicateProject,
  onDeleteProject,
  onExportPDFProject,
  onExportPNGsProject,
  onRenameProject
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingTitleId, setEditingTitleId] = useState(null);
  const [tempTitle, setTempTitle] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const filteredProjects = projects.filter(project => {
    const query = searchTerm.toLowerCase().trim();
    if (!query) return true;
    const titleMatch = project.title?.toLowerCase().includes(query);
    const modeMatch = project.mode?.toLowerCase().includes(query);
    return titleMatch || modeMatch;
  });

  const handleStartRename = (e, project) => {
    e.stopPropagation();
    setEditingTitleId(project.id);
    setTempTitle(project.title || '');
  };

  const handleSaveRename = (projectId) => {
    if (tempTitle.trim() && onRenameProject) {
      onRenameProject(projectId, tempTitle.trim());
    }
    setEditingTitleId(null);
  };

  const handleRenameKeyDown = (e, projectId) => {
    if (e.key === 'Enter') {
      handleSaveRename(projectId);
    } else if (e.key === 'Escape') {
      setEditingTitleId(null);
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return isoString;
    }
  };

  return (
    <div className="saved-carousels-container">
      {/* Header Section */}
      <div className="saved-header">
        <div className="saved-title-group">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FolderKanban size={28} color="var(--saas-accent)" />
            <h2>My Saved Carousels</h2>
          </div>
          <p>Manage, edit, duplicate, import, and export all your saved LinkedIn carousels</p>
        </div>

        <div className="saved-actions-top">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search carousels..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                style={{ position: 'absolute', right: '10px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--saas-text-tertiary)' }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {onImportPDF && (
            <button 
              className="btn-secondary" 
              onClick={onImportPDF}
              title="Upload and import an existing carousel PDF"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '9px 16px', fontSize: '13px' }}
            >
              <Upload size={18} /> Import Carousel
            </button>
          )}

          <button className="btn-primary" onClick={onCreateNewProject}>
            <Plus size={18} /> Create New Carousel
          </button>
        </div>
      </div>

      {/* Grid of Projects */}
      {filteredProjects.length > 0 ? (
        <div className="carousels-grid">
          {filteredProjects.map(project => {
            const isActive = project.id === activeProjectId;
            const isSingle = project.mode === 'single';
            const slideCount = isSingle ? 1 : (project.slides?.length || 0);

            return (
              <div 
                key={project.id} 
                className={`carousel-card ${isActive ? 'is-active' : ''}`}
              >
                {isActive && <div className="active-badge">Currently Editing</div>}

                {/* Thumbnail Snapshot */}
                <div 
                  className="card-thumbnail-wrapper"
                  onClick={() => onSelectProject(project.id)}
                  title="Click to Edit Carousel"
                >
                  {project.thumbnail ? (
                    <img src={project.thumbnail} alt={project.title} />
                  ) : (
                    <div 
                      className="thumbnail-placeholder"
                    >
                      <Layers size={36} color="var(--saas-accent)" />
                      <div className="thumbnail-placeholder-title">
                        {project.title || 'Untitled Carousel'}
                      </div>
                    </div>
                  )}

                  {/* Hover Overlay */}
                  <div className="card-overlay">
                    <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                      <Edit3 size={15} /> Edit Project
                    </button>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="card-body">
                  <div className="card-title-row">
                    {editingTitleId === project.id ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', width: '100%' }}>
                        <input 
                          type="text"
                          className="card-title-input"
                          value={tempTitle}
                          onChange={(e) => setTempTitle(e.target.value)}
                          onKeyDown={(e) => handleRenameKeyDown(e, project.id)}
                          autoFocus
                        />
                        <button 
                          onClick={() => handleSaveRename(project.id)}
                          style={{ background: 'var(--saas-accent)', color: '#FFF', border: 'none', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer' }}
                        >
                          <Check size={14} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <h4 className="card-title" title={project.title}>
                          {project.title || 'Untitled Carousel'}
                        </h4>
                        <button 
                          className="edit-title-btn"
                          onClick={(e) => handleStartRename(e, project)}
                          title="Rename Carousel"
                        >
                          <Edit3 size={15} />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="card-meta">
                    <span className="type-pill">
                      {isSingle ? 'Single Post' : `${slideCount} Slides`}
                    </span>
                    {project.brandSettings?.brandName && (
                      <span style={{ fontSize: '11px', color: 'var(--saas-text-secondary)' }}>
                        Brand: <strong>{project.brandSettings.brandName}</strong>
                      </span>
                    )}
                  </div>

                  <div className="card-dates">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} />
                      <span>Last edited: {formatDate(project.updatedAt)}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={12} />
                      <span>Created: {formatDate(project.createdAt)}</span>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="card-actions">
                    <button 
                      className="btn-card-action btn-primary-action"
                      onClick={() => onSelectProject(project.id)}
                    >
                      <Edit3 size={14} /> Edit
                    </button>
                    <button 
                      className="btn-card-action"
                      onClick={() => onDuplicateProject(project.id)}
                      title="Make a duplicate copy"
                    >
                      <Copy size={14} /> Duplicate
                    </button>
                    <button 
                      className="btn-card-action"
                      onClick={() => onExportPDFProject(project)}
                      title="Download PDF"
                    >
                      <Download size={14} /> PDF
                    </button>
                    <button 
                      className="btn-card-action"
                      onClick={() => onExportPNGsProject && onExportPNGsProject(project)}
                      title="Download All as PNGs (ZIP)"
                    >
                      <Images size={14} /> PNGs
                    </button>
                    <button 
                      className="btn-card-action btn-danger btn-full-width"
                      onClick={() => setDeleteConfirmId(project.id)}
                      title="Delete saved carousel"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon-wrapper">
            <Layers size={36} />
          </div>
          <h3>No carousels found</h3>
          <p>
            {searchTerm 
              ? `No saved carousels match "${searchTerm}". Try a different search term.` 
              : "You haven't saved any carousels yet. Create or import your first carousel!"}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
            {onImportPDF && (
              <button className="btn-secondary" onClick={onImportPDF}>
                <Upload size={18} /> Import Carousel
              </button>
            )}
            <button className="btn-primary" onClick={onCreateNewProject}>
              <Plus size={18} /> Create Your First Carousel
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="modal-backdrop" onClick={() => setDeleteConfirmId(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 12px 0', color: '#DC2626', fontFamily: 'var(--font-heading)', fontSize: '20px' }}>
              Delete Saved Carousel?
            </h3>
            <p style={{ color: 'var(--saas-text-secondary)', fontSize: '14px', margin: '0 0 24px 0', lineHeight: '1.5' }}>
              Are you sure you want to delete this carousel? This action cannot be undone and all slide content will be permanently removed.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                className="btn-card-action" 
                onClick={() => setDeleteConfirmId(null)}
              >
                Cancel
              </button>
              <button 
                className="btn-card-action btn-danger" 
                style={{ backgroundColor: '#DC2626', color: '#FFF' }}
                onClick={() => {
                  onDeleteProject(deleteConfirmId);
                  setDeleteConfirmId(null);
                }}
              >
                Yes, Delete Carousel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
