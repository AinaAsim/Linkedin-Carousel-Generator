const LIBRARY_STORAGE_KEY = 'linkedin_carousels_library_v1';
const ACTIVE_PROJECT_KEY = 'linkedin_carousel_active_project_id_v1';
const DRAFT_STORAGE_KEY_V2 = 'linkedin_carousel_project_draft_v2';

export const generateId = () => {
  return 'proj_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
};

export const getProjectTitle = (slides, singleState, mode) => {
  if (mode === 'single') {
    return singleState?.title ? singleState.title.replace(/\n/g, ' ').substring(0, 45) : 'Single Post';
  }
  const coverSlide = slides && slides.length > 0 ? slides[0] : null;
  if (coverSlide && coverSlide.title) {
    return coverSlide.title.replace(/\n/g, ' ').substring(0, 50);
  }
  return 'Untitled Carousel';
};

export const sanitizeFilename = (title) => {
  if (!title || typeof title !== 'string') return 'linkedin-carousel';
  // Strip control chars and invalid OS filename characters: \ / : * ? " < > |
  let sanitized = title.replace(/[\x00-\x1F\x7F]/g, '').replace(/[\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim();
  // Strip trailing periods or spaces which are invalid in Windows filenames
  sanitized = sanitized.replace(/[.\s]+$/, '');
  return sanitized || 'linkedin-carousel';
};

export const getAllProjects = () => {
  try {
    const raw = localStorage.getItem(LIBRARY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Failed to read projects from localStorage:', err);
  }
  return [];
};

export const getActiveProjectId = () => {
  try {
    return localStorage.getItem(ACTIVE_PROJECT_KEY) || null;
  } catch (err) {
    return null;
  }
};

export const setActiveProjectId = (id) => {
  try {
    if (id) {
      localStorage.setItem(ACTIVE_PROJECT_KEY, id);
    } else {
      localStorage.removeItem(ACTIVE_PROJECT_KEY);
    }
  } catch (err) {
    console.error('Failed to set active project id:', err);
  }
};

export const saveProject = (projectData) => {
  try {
    const projects = getAllProjects();
    const now = new Date().toISOString();
    
    let existingIndex = projects.findIndex(p => p.id === projectData.id);
    
    const formattedTitle = projectData.title || getProjectTitle(projectData.slides, projectData.singleSlideState, projectData.mode);
    
    const updatedProject = {
      ...projectData,
      title: formattedTitle,
      updatedAt: now,
      createdAt: existingIndex >= 0 ? (projects[existingIndex].createdAt || now) : (projectData.createdAt || now)
    };

    if (existingIndex >= 0) {
      // Preserve existing thumbnail if new one is not provided
      if (!updatedProject.thumbnail && projects[existingIndex].thumbnail) {
        updatedProject.thumbnail = projects[existingIndex].thumbnail;
      }
      projects[existingIndex] = updatedProject;
    } else {
      projects.unshift(updatedProject);
    }

    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(projects));
    setActiveProjectId(updatedProject.id);
    return updatedProject;
  } catch (err) {
    console.error('Failed to save project:', err);
    throw err;
  }
};

export const updateProjectThumbnail = (projectId, thumbnailDataUrl) => {
  try {
    const projects = getAllProjects();
    const index = projects.findIndex(p => p.id === projectId);
    if (index >= 0) {
      projects[index].thumbnail = thumbnailDataUrl;
      localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(projects));
    }
  } catch (err) {
    console.error('Failed to update project thumbnail:', err);
  }
};

export const createNewProject = (defaultSlides, defaultSingleSlide, defaultBrandSettings) => {
  const now = new Date().toISOString();
  const id = generateId();
  const newProj = {
    id,
    title: 'New Carousel Project',
    createdAt: now,
    updatedAt: now,
    thumbnail: null,
    mode: 'carousel',
    activeSlideIndex: 0,
    slides: defaultSlides,
    singleSlideState: defaultSingleSlide,
    brandSettings: defaultBrandSettings,
    customProfilePhoto: '',
    pdfQualityPreset: 'hd'
  };
  newProj.title = getProjectTitle(defaultSlides, defaultSingleSlide, 'carousel');
  return saveProject(newProj);
};

export const duplicateProject = (projectId) => {
  const projects = getAllProjects();
  const original = projects.find(p => p.id === projectId);
  if (!original) return null;

  const now = new Date().toISOString();
  const duplicate = JSON.parse(JSON.stringify(original));
  duplicate.id = generateId();
  duplicate.title = `${original.title || 'Carousel'} (Copy)`;
  duplicate.createdAt = now;
  duplicate.updatedAt = now;

  projects.unshift(duplicate);
  localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(projects));
  return duplicate;
};

export const deleteProject = (projectId) => {
  try {
    let projects = getAllProjects();
    projects = projects.filter(p => p.id !== projectId);
    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(projects));
    
    if (getActiveProjectId() === projectId) {
      setActiveProjectId(projects.length > 0 ? projects[0].id : null);
    }
    return projects;
  } catch (err) {
    console.error('Failed to delete project:', err);
    return getAllProjects();
  }
};

export const initializeLibrary = (defaultSlides, defaultSingleSlide, defaultBrandSettings) => {
  let projects = getAllProjects();

  // If projects array is empty, check for legacy draft or create initial default project
  if (projects.length === 0) {
    let initialProjectData = null;
    try {
      const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY_V2);
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        if (parsed && (parsed.slides || parsed.singleSlideState)) {
          initialProjectData = {
            id: generateId(),
            title: getProjectTitle(parsed.slides || defaultSlides, parsed.singleSlideState || defaultSingleSlide, parsed.mode || 'carousel'),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            thumbnail: null,
            mode: parsed.mode || 'carousel',
            activeSlideIndex: parsed.activeSlideIndex || 0,
            slides: parsed.slides || defaultSlides,
            singleSlideState: parsed.singleSlideState || defaultSingleSlide,
            brandSettings: parsed.brandSettings || defaultBrandSettings,
            customProfilePhoto: parsed.customProfilePhoto || '',
            pdfQualityPreset: 'hd'
          };
        }
      }
    } catch (e) {
      console.error('Error attempting legacy draft migration:', e);
    }

    if (!initialProjectData) {
      const now = new Date().toISOString();
      initialProjectData = {
        id: generateId(),
        title: getProjectTitle(defaultSlides, defaultSingleSlide, 'carousel'),
        createdAt: now,
        updatedAt: now,
        thumbnail: null,
        mode: 'carousel',
        activeSlideIndex: 0,
        slides: defaultSlides,
        singleSlideState: defaultSingleSlide,
        brandSettings: defaultBrandSettings,
        customProfilePhoto: '',
        pdfQualityPreset: 'hd'
      };
    }

    saveProject(initialProjectData);
    projects = [initialProjectData];
  }

  let activeId = getActiveProjectId();
  let activeProject = projects.find(p => p.id === activeId);
  if (!activeProject) {
    activeProject = projects[0];
    setActiveProjectId(activeProject.id);
  }

  return { projects, activeProject };
};
