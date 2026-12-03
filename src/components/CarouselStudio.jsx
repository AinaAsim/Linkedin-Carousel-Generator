import React, { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import JSZip from 'jszip';
import { 
  Download, 
  LayoutTemplate, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  Save, 
  Check, 
  Sliders, 
  X, 
  Loader2,
  FolderKanban,
  Plus,
  Copy,
  Edit3,
  Images,
  Upload
} from 'lucide-react';
import ControlsSidebar from './ControlsSidebar';
import SlidePreview from './SlidePreview';
import SavedCarousels from './SavedCarousels';
import { importPdfCarousel } from '../utils/pdfImporter';
import {
  initializeLibrary,
  getAllProjects,
  saveProject,
  createNewProject,
  duplicateProject,
  deleteProject,
  updateProjectThumbnail,
  setActiveProjectId,
  getProjectTitle,
  sanitizeFilename
} from '../utils/projectStorage';
import './CarouselStudio.css';

export const PRESET_SLIDES_AINA = [
  {
    id: '1',
    type: 'cover',
    categoryTag: 'PRODUCTION NOTE',
    title: 'The automation was working. That was the problem.',
    content: "What happens when \"working\" isn't enough?",
    themeKey: 'cream',
    slideNumber: 1,
    totalSlides: 9
  },
  {
    id: '2',
    type: 'content',
    categoryTag: 'THE PROBLEM',
    title: 'A workflow can run successfully and still create a business problem.',
    isBulletList: true,
    content: "The happy path worked.\nData came in.\nThe workflow ran.\nThe action happened.\nBut real businesses don't operate on the happy path.",
    themeKey: 'sand',
    slideNumber: 2,
    totalSlides: 9
  },
  {
    id: '3',
    type: 'icon_list',
    categoryTag: 'THE REAL IMPACT',
    title: "Production doesn't care about your happy path.",
    subtitle: 'The real test starts when something unexpected happens.',
    showDivider: true,
    items: [
      { icon: 'Users', label: 'A duplicate event.' },
      { icon: 'Clock', label: 'A timeout.' },
      { icon: 'Activity', label: 'Missing data.' },
      { icon: 'Sparkles', label: 'An uncertain AI response.' },
      { icon: 'User', label: 'A human who needs to take over.' }
    ],
    themeKey: 'dusty_pink',
    slideNumber: 3,
    totalSlides: 9
  },
  {
    id: '4',
    type: 'icon_list',
    categoryTag: 'THE QUESTIONS',
    title: 'So I started designing for the failure paths first.',
    subtitle: 'Before calling an automation "production-ready", I ask:',
    showDivider: true,
    items: [
      { icon: 'Users', label: 'What happens if the same event arrives twice?' },
      { icon: 'Clock', label: 'What happens if an API times out?' },
      { icon: 'Slack', label: 'Real-time notifications sent to Slack' },
      { icon: 'Check', label: 'What happens if the data is incomplete?' },
      { icon: 'OpenAI', label: "What happens if the AI isn't confident?" },
      { icon: 'User', label: 'What happens when a human needs to take over?' }
    ],
    themeKey: 'sand',
    slideNumber: 4,
    totalSlides: 9
  },
  {
    id: '5',
    type: 'flow',
    categoryTag: 'THE APPROACH',
    title: 'Production thinking looks different.',
    flowLayout: 'horizontal',
    flowNodes: [
      { label: 'Input', icon: 'MessageSquare' },
      { label: 'Validate', icon: 'CheckCircle2' },
      { label: 'Decide', icon: 'Sparkles' },
      { label: 'Act', icon: 'Zap' },
      { label: 'Verify', icon: 'UserCheck' },
      { label: 'Recover /\nEscalate', icon: 'Share2' }
    ],
    themeKey: 'cream',
    slideNumber: 5,
    totalSlides: 9
  },
  {
    id: '6',
    type: 'content',
    categoryTag: 'KEY DECISIONS',
    title: 'The real automation isn\'t "if everything goes right → do X."',
    isBulletList: true,
    content: "It's knowing what to do when things don't go right.\nIf the system can safely recover → recover.\nIf it needs more information → stop and validate.\nIf the decision needs human context → escalate.\nDon't let automation turn **uncertainty into an action**.",
    themeKey: 'sand',
    slideNumber: 6,
    totalSlides: 9
  },
  {
    id: '7',
    type: 'icon_list',
    categoryTag: 'THE REALITY',
    title: 'Reliability is not another feature.',
    subtitle: "It's part of the automation.",
    showDivider: true,
    items: [
      { icon: 'TrendingUp', label: 'VALIDATE' },
      { icon: 'Target', label: 'VERIFY' },
      { icon: 'UserCheck', label: 'ESCALATE' }
    ],
    themeKey: 'dusty_pink',
    slideNumber: 7,
    totalSlides: 9
  },
  {
    id: '8',
    type: 'dark_results',
    categoryTag: 'THE TAKEAWAY',
    title: "A workflow isn't production-ready because it works once.",
    subtitle: "It's production-ready when you know:",
    showDivider: true,
    content: '**how it fails,**\n**how it recovers,**\nand **when it should stop.**',
    themeKey: 'burgundy',
    slideNumber: 8,
    totalSlides: 9
  },
  {
    id: '9',
    type: 'cta',
    categoryTag: 'YOUR TURN',
    title: 'Before you automate another process, ask one question.',
    subtitle: '“What happens when this doesn\'t go as planned?”',
    content: "That's where production automation starts.",
    ctaButtonText: "Lets's connect!",
    themeKey: 'cream',
    slideNumber: 9,
    totalSlides: 9
  }
];

export const DEFAULT_SINGLE_SLIDE = {
  id: 'single-1',
  type: 'single',
  singleLayout: 'statement',
  categoryTag: '',
  title: 'The workflow worked.\nThat was the problem.',
  subtitle: 'When speed increases without alignment, mistakes happen faster.',
  content: 'Fix the workflow, not the people.',
  
  problemTitle: 'THE PROBLEM',
  problemText: "Your team isn't slow.\n\nYour systems are making them repeat the same work.",
  insightTitle: 'THE INSIGHT',
  insightText: 'Fix the workflow, not the people.',

  beforeTitle: 'BEFORE',
  beforeText: 'Manual → Copy → CRM → Follow-up',
  afterTitle: 'AFTER',
  afterText: 'Capture → Automate → Sync → Human',

  metricValue: '9 weeks/year',
  metricLabel: 'Saved per engineer by automating pull request reviews and deployments.',

  principleNumber: 'TECHNICAL PRINCIPLE #04',
  principleQuote: '"Don\'t automate the decision.\nAutomate everything around it."',

  imageUrl: '',
  singleImagePlacement: 'none',
  imageTreatment: 'editorial',
  imageFit: 'cover',
  imageShape: 'rounded',
  imageSize: 'medium',
  imageOpacity: 100,
  imageOverlay: false,
  imageOverlayColor: '#000000',
  imageOverlayOpacity: 40,
  imageBorder: false,
  imageBorderWidth: 2,
  imageBorderColor: '#4D0710',
  imageShadow: false,
  imageZIndex: 1,

  freeX: 50,
  freeY: 50,
  freeWidth: 460,
  freeHeight: 320,
  freeScale: 100,

  themeKey: 'cream',
  showBlob: true
};

export const PRESETS = {
  aina: {
    brandName: 'Aina',
    brandHandle: 'aina',
    footerText: 'AI Automation Engineer',
    linkedinLink: 'linkedin.com/in/aina',
    colors: {
      primary: '#4D0710',
      background: '#F4E9E2',
      darkBackground: '#4D0710',
      text: '#241A17',
      mutedText: '#6E5C5E',
      accent: '#DCC4AB',
      grid: '#E6D8CC',
      border: '#DCC4AB'
    },
    templateStyle: 'nude_editorial',
    fontFamily: 'cormorant'
  },
  // Option 2 – Purple / White / Black Modern Microblog style
  purple_modern: {
    brandName: 'Microblog',
    brandHandle: 'microblog',
    footerText: 'Modern Microblog',
    linkedinLink: 'linkedin.com/in/microblog',
    colors: {
      background: '#181818',
      primary: '#7868F0',
      text: '#FFFFFF',
      cyan: '#4DDDE4',
      orange: '#FF914D',
      coral: '#F96F6F',
      aqua: '#5CE1E6',
      card: '#484848',
      grid: '#282828',
      muted: '#303030',
      darkBackground: '#181818',
      mutedText: '#303030',
      accent: '#7868F0',
      border: '#282828'
    },
    templateStyle: 'modern_microblog',
    fontFamily: 'inter'
  }

};

export const EXPORT_PRESETS = {
  hd: {
    id: 'hd',
    name: 'LinkedIn HD (Recommended)',
    scale: 2,
    format: 'JPEG',
    quality: 0.92,
    description: 'Crisp 2K resolution (2160x2700). Sharp text & icons, tiny total file size (~3-8 MB). Guaranteed <95MB LinkedIn limit.',
    estimatedSizePerSlide: '~400 - 600 KB'
  },
  ultrahd: {
    id: 'ultrahd',
    name: 'Ultra Quality (Max Sharpness)',
    scale: 2.5,
    format: 'JPEG',
    quality: 0.96,
    description: 'Ultra 2.5x resolution (2700x3375). Maximum sharpness (~8-15 MB).',
    estimatedSizePerSlide: '~900 KB - 1.5 MB'
  },
  compact: {
    id: 'compact',
    name: 'Compact File Size',
    scale: 1.5,
    format: 'JPEG',
    quality: 0.85,
    description: 'Ultra lightweight (~1-3 MB total). Fast upload on slower connections.',
    estimatedSizePerSlide: '~150 - 300 KB'
  },
  png: {
    id: 'png',
    name: 'Lossless PNG (Large)',
    scale: 2,
    format: 'PNG',
    quality: 1.0,
    description: 'Uncompressed PNG format. Warning: High file size (~25-50 MB).',
    estimatedSizePerSlide: '~3 - 5 MB'
  }
};

export default function CarouselStudio() {
  const [viewMode, setViewMode] = useState('editor'); // 'editor' | 'library'
  const [projects, setProjects] = useState([]);
  const [currentProjectId, setCurrentProjectId] = useState(null);
  const [projectTitle, setProjectTitle] = useState('');

  // Active Editor States
  const [slides, setSlides] = useState(PRESET_SLIDES_AINA);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [mode, setMode] = useState('carousel');
  const [singleSlideState, setSingleSlideState] = useState(DEFAULT_SINGLE_SLIDE);
  const [brandSettings, setBrandSettings] = useState(PRESETS.aina);
  const [customProfilePhoto, setCustomProfilePhoto] = useState('/aina-profile.jpg');
  const [lastSavedTime, setLastSavedTime] = useState(null);

  const [toastMessage, setToastMessage] = useState('');

  // PDF & PNG Export Optimization States
  const [pdfQualityPreset, setPdfQualityPreset] = useState('hd');
  const [isExporting, setIsExporting] = useState(false);
  const [exportType, setExportType] = useState('pdf'); // 'pdf' | 'pngs' | 'frame'
  const [exportProgress, setExportProgress] = useState({ current: 0, total: 0 });
  const [showExportModal, setShowExportModal] = useState(false);

  const slideRef = useRef(null);
  const pdfFileInputRef = useRef(null);

  const triggerImportPDF = () => {
    if (pdfFileInputRef.current) {
      pdfFileInputRef.current.click();
    }
  };

  const handleFileSelected = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setToastMessage('⏳ Importing PDF carousel... Parsing slides & layout...');
      const { projectData, isFromMetadata } = await importPdfCarousel(file, DEFAULT_SINGLE_SLIDE, PRESETS.aina);
      
      saveProject(projectData);
      const allProjs = getAllProjects();
      setProjects(allProjs);
      loadProjectIntoState(projectData);
      setViewMode('editor');

      const msg = isFromMetadata
        ? `✅ Imported "${projectData.title}" with 100% editable metadata!`
        : `✅ Imported "${projectData.title}"! Visual layout preserved & text extracted.`;
      setToastMessage(msg);
      setTimeout(() => setToastMessage(''), 5000);
    } catch (err) {
      console.error('PDF Import failed:', err);
      setToastMessage('⚠️ Failed to import PDF. Please try another PDF file.');
      setTimeout(() => setToastMessage(''), 4000);
    } finally {
      if (pdfFileInputRef.current) pdfFileInputRef.current.value = '';
    }
  };

  // Initialize Project Library on mount
  useEffect(() => {
    const { projects: loadedProjects, activeProject } = initializeLibrary(
      PRESET_SLIDES_AINA,
      DEFAULT_SINGLE_SLIDE,
      PRESETS.aina
    );
    setProjects(loadedProjects);
    if (activeProject) {
      loadProjectIntoState(activeProject);
    }
  }, []);

  const loadProjectIntoState = (proj) => {
    setCurrentProjectId(proj.id);
    setProjectTitle(proj.title || getProjectTitle(proj.slides, proj.singleSlideState, proj.mode));
    setSlides(proj.slides || PRESET_SLIDES_AINA);
    setActiveSlideIndex(proj.activeSlideIndex !== undefined ? proj.activeSlideIndex : 0);
    setMode(proj.mode || 'carousel');
    setSingleSlideState(proj.singleSlideState || DEFAULT_SINGLE_SLIDE);
    setBrandSettings(proj.brandSettings || PRESETS.aina);
    setCustomProfilePhoto(proj.customProfilePhoto || '');
    if (proj.pdfQualityPreset) setPdfQualityPreset(proj.pdfQualityPreset);
    setActiveProjectId(proj.id);
  };

  // Escape key handler to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && showExportModal) {
        setShowExportModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showExportModal]);

  // Auto-Save Effect: Automatically syncs active project to local storage
  useEffect(() => {
    if (!currentProjectId) return;

    try {
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const currentTitle = projectTitle || getProjectTitle(slides, singleSlideState, mode);

      const projectData = {
        id: currentProjectId,
        title: currentTitle,
        slides,
        singleSlideState,
        mode,
        activeSlideIndex,
        brandSettings,
        customProfilePhoto,
        pdfQualityPreset
      };

      saveProject(projectData);
      setProjects(getAllProjects());
      setLastSavedTime(timeStr);
    } catch (err) {
      console.error('Error auto-saving active project:', err);
    }
  }, [currentProjectId, slides, singleSlideState, mode, activeSlideIndex, brandSettings, customProfilePhoto, projectTitle, pdfQualityPreset]);

  // Helper to generate thumbnail snapshot of cover slide
  const captureThumbnail = async (projId) => {
    const targetId = projId || currentProjectId;
    if (!slideRef.current || !targetId) return;
    try {
      const canvas = await generateHighQualityCanvas(slideRef.current, 0.25);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
      updateProjectThumbnail(targetId, dataUrl);
      setProjects(getAllProjects());
    } catch (err) {
      console.error('Failed to capture thumbnail:', err);
    }
  };

  const handleManualSave = async () => {
    try {
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const currentTitle = projectTitle || getProjectTitle(slides, singleSlideState, mode);

      const projectData = {
        id: currentProjectId,
        title: currentTitle,
        slides,
        singleSlideState,
        mode,
        activeSlideIndex,
        brandSettings,
        customProfilePhoto,
        pdfQualityPreset
      };

      saveProject(projectData);
      await captureThumbnail();
      setProjects(getAllProjects());
      setLastSavedTime(timeStr);
      setToastMessage('✅ Saved carousel to project library!');
      setTimeout(() => setToastMessage(''), 3000);
    } catch (err) {
      console.error('Error manually saving project:', err);
      setToastMessage('⚠️ Failed to save project.');
      setTimeout(() => setToastMessage(''), 3000);
    }
  };

  const handleSaveAsCopy = async () => {
    if (!currentProjectId) return;
    await captureThumbnail();
    const copyProj = duplicateProject(currentProjectId);
    if (copyProj) {
      setProjects(getAllProjects());
      loadProjectIntoState(copyProj);
      setToastMessage('📋 Saved as a new duplicate carousel!');
      setTimeout(() => setToastMessage(''), 3000);
    }
  };

  const handleCreateNewProject = async () => {
    if (viewMode === 'editor') {
      await captureThumbnail();
    }
    const newProj = createNewProject(PRESET_SLIDES_AINA, DEFAULT_SINGLE_SLIDE, PRESETS.aina);
    setProjects(getAllProjects());
    loadProjectIntoState(newProj);
    setViewMode('editor');
    setToastMessage('✨ Created new carousel project!');
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleSelectProject = (projId) => {
    const proj = projects.find(p => p.id === projId);
    if (proj) {
      loadProjectIntoState(proj);
      setViewMode('editor');
      setToastMessage(`📂 Loaded "${proj.title}"`);
      setTimeout(() => setToastMessage(''), 3000);
    }
  };

  const handleDuplicateProject = (projId) => {
    const copy = duplicateProject(projId);
    if (copy) {
      setProjects(getAllProjects());
      setToastMessage('📋 Carousel duplicated!');
      setTimeout(() => setToastMessage(''), 3000);
    }
  };

  const handleDeleteProject = (projId) => {
    const updated = deleteProject(projId);
    setProjects(updated);
    if (projId === currentProjectId) {
      if (updated.length > 0) {
        loadProjectIntoState(updated[0]);
      } else {
        const newProj = createNewProject(PRESET_SLIDES_AINA, DEFAULT_SINGLE_SLIDE, PRESETS.aina);
        setProjects([newProj]);
        loadProjectIntoState(newProj);
      }
    }
    setToastMessage('🗑️ Carousel deleted.');
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleRenameProjectInLibrary = (projId, newTitle) => {
    const projectsList = getAllProjects();
    const target = projectsList.find(p => p.id === projId);
    if (target) {
      target.title = newTitle;
      saveProject(target);
      setProjects(getAllProjects());
      if (projId === currentProjectId) {
        setProjectTitle(newTitle);
      }
    }
  };

  const handleExportPDFProject = (proj) => {
    if (proj.id !== currentProjectId) {
      loadProjectIntoState(proj);
      setViewMode('editor');
      setTimeout(() => {
        exportCarouselPDF();
      }, 350);
    } else {
      if (viewMode !== 'editor') setViewMode('editor');
      setTimeout(() => {
        exportCarouselPDF();
      }, 100);
    }
  };

  const handleExportPNGsProject = (proj) => {
    if (proj.id !== currentProjectId) {
      loadProjectIntoState(proj);
      setViewMode('editor');
      setTimeout(() => {
        exportCarouselPNGs();
      }, 350);
    } else {
      if (viewMode !== 'editor') setViewMode('editor');
      setTimeout(() => {
        exportCarouselPNGs();
      }, 100);
    }
  };

  const handleResetDraft = () => {
    if (window.confirm("Are you sure you want to reset this project to default? All your custom edits on this carousel will be replaced with the initial preset.")) {
      setSlides(PRESET_SLIDES_AINA);
      setSingleSlideState(DEFAULT_SINGLE_SLIDE);
      setBrandSettings(PRESETS.aina);
      setCustomProfilePhoto('');
      setActiveSlideIndex(0);
      setMode('carousel');
      setProjectTitle(getProjectTitle(PRESET_SLIDES_AINA, DEFAULT_SINGLE_SLIDE, 'carousel'));
      setToastMessage('🔄 Project reset to default template.');
      setTimeout(() => setToastMessage(''), 3000);
    }
  };

  const applyPreset = (presetName) => {
    setBrandSettings(PRESETS[presetName]);
    // Ensure slide content stays consistent across presets
    if (presetName === 'aina' || presetName === 'purple_modern') {
      setSlides(PRESET_SLIDES_AINA);
      setActiveSlideIndex(0);
    }
  };

  const updateBrandSetting = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setBrandSettings(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setBrandSettings(prev => ({ ...prev, [field]: value }));
    }
  };

  const generateHighQualityCanvas = async (el, scale = 2) => {
    const originalTransform = el.style.transform;
    el.style.transform = 'scale(1)';
    await new Promise(r => setTimeout(r, 100));
    const canvas = await html2canvas(el, {
      scale: scale,
      useCORS: true,
      logging: false,
      backgroundColor: brandSettings.colors.background || '#F4E9E2',
    });
    el.style.transform = originalTransform || '';
    return canvas;
  };

  const exportCurrentSlidePNG = async () => {
    if (!slideRef.current) return;
    try {
      setExportType('frame');
      setIsExporting(true);
      setExportProgress({ current: 1, total: 1 });
      const presetConfig = EXPORT_PRESETS[pdfQualityPreset] || EXPORT_PRESETS.hd;
      const canvas = await generateHighQualityCanvas(slideRef.current, presetConfig.scale);
      const link = document.createElement('a');
      const rawTitle = projectTitle || getProjectTitle(slides, singleSlideState, mode);
      const safeTitle = sanitizeFilename(rawTitle);
      link.download = mode === 'single' ? `${safeTitle}.png` : `${safeTitle} ${activeSlideIndex + 1}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
      await captureThumbnail();
      setToastMessage('✅ Slide PNG exported successfully!');
      setTimeout(() => setToastMessage(''), 3000);
    } catch (err) {
      console.error('Error exporting slide:', err);
      setToastMessage('⚠️ Image export failed.');
      setTimeout(() => setToastMessage(''), 3000);
    } finally {
      setIsExporting(false);
      setExportProgress({ current: 0, total: 0 });
    }
  };

  const exportCarouselPDF = async (overridePresetKey) => {
    const presetKey = overridePresetKey || pdfQualityPreset;
    const config = EXPORT_PRESETS[presetKey] || EXPORT_PRESETS.hd;

    setExportType('pdf');
    setIsExporting(true);
    setExportProgress({ current: 0, total: slides.length });

    try {
      const pdf = new jsPDF('portrait', 'px', [1080, 1350]);

      // Embed structured carousel project metadata into PDF properties for 100% loss-free re-importing
      const projectMetadata = {
        version: '1.0',
        app: 'LinkedIn Carousel Generator',
        exportedAt: new Date().toISOString(),
        title: projectTitle || getProjectTitle(slides, singleSlideState, mode),
        mode,
        slides,
        singleSlideState,
        brandSettings,
        customProfilePhoto,
        pdfQualityPreset
      };

      pdf.setProperties({
        title: projectTitle || 'LinkedIn Carousel',
        subject: 'LinkedIn Carousel Generator Project',
        author: brandSettings.authorName || 'Carousel Studio',
        keywords: `LCG_PROJECT_DATA:${JSON.stringify(projectMetadata)}`,
        creator: 'LinkedIn Carousel Generator'
      });

      const originalIndex = activeSlideIndex;

      for (let i = 0; i < slides.length; i++) {
        setExportProgress({ current: i + 1, total: slides.length });
        setActiveSlideIndex(i);
        await new Promise(resolve => setTimeout(resolve, 350));

        if (slideRef.current) {
          const canvas = await generateHighQualityCanvas(slideRef.current, config.scale);
          const isJpeg = config.format === 'JPEG';
          const imgData = isJpeg 
            ? canvas.toDataURL('image/jpeg', config.quality)
            : canvas.toDataURL('image/png');

          if (i > 0) pdf.addPage([1080, 1350]);
          pdf.addImage(imgData, isJpeg ? 'JPEG' : 'PNG', 0, 0, 1080, 1350, undefined, 'FAST');
        }
      }

      setActiveSlideIndex(originalIndex);

      // Calculate output PDF size
      const pdfBuffer = pdf.output('arraybuffer');
      const sizeMB = (pdfBuffer.byteLength / (1024 * 1024)).toFixed(2);

      const safeTitle = (projectTitle || 'linkedin-carousel').toLowerCase().replace(/[^a-z0-9]/g, '-');
      pdf.save(`${safeTitle}-${Date.now()}.pdf`);

      await captureThumbnail();

      setToastMessage(`✅ PDF Exported (${sizeMB} MB) — Saved to project library!`);
      setTimeout(() => setToastMessage(''), 6000);
    } catch (err) {
      console.error('Error exporting PDF:', err);
      setToastMessage('⚠️ PDF Export failed. Please try again.');
      setTimeout(() => setToastMessage(''), 4000);
    } finally {
      setIsExporting(false);
      setExportProgress({ current: 0, total: 0 });
    }
  };

  const exportCarouselPNGs = async (overridePresetKey) => {
    const presetKey = overridePresetKey || pdfQualityPreset;
    const config = EXPORT_PRESETS[presetKey] || EXPORT_PRESETS.hd;

    setExportType('pngs');
    setIsExporting(true);
    const targetSlides = mode === 'single' ? [singleSlideState] : slides;
    setExportProgress({ current: 0, total: targetSlides.length });

    try {
      const zip = new JSZip();
      const originalIndex = activeSlideIndex;
      const rawTitle = projectTitle || getProjectTitle(slides, singleSlideState, mode);
      const safeTitle = sanitizeFilename(rawTitle);

      for (let i = 0; i < targetSlides.length; i++) {
        setExportProgress({ current: i + 1, total: targetSlides.length });
        if (mode === 'carousel') {
          setActiveSlideIndex(i);
          await new Promise(resolve => setTimeout(resolve, 350));
        }

        if (slideRef.current) {
          const canvas = await generateHighQualityCanvas(slideRef.current, config.scale || 2);
          
          const pngBlob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
          if (pngBlob) {
            const fileName = mode === 'single'
              ? `${safeTitle}.png`
              : `${safeTitle} ${i + 1}.png`;
            
            zip.file(fileName, pngBlob);
          }
        }
      }

      if (mode === 'carousel') {
        setActiveSlideIndex(originalIndex);
      }

      const zipBlob = await zip.generateAsync({
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 }
      });

      const sizeMB = (zipBlob.size / (1024 * 1024)).toFixed(2);
      const zipFileName = `${safeTitle}.zip`;

      const link = document.createElement('a');
      link.href = URL.createObjectURL(zipBlob);
      link.download = zipFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);

      await captureThumbnail();

      setToastMessage(`✅ Exported ${targetSlides.length} slide PNGs (${sizeMB} MB ZIP) — Saved to project library!`);
      setTimeout(() => setToastMessage(''), 6000);
    } catch (err) {
      console.error('Error exporting PNGs:', err);
      setToastMessage('⚠️ PNG Export failed. Please try again.');
      setTimeout(() => setToastMessage(''), 4000);
    } finally {
      setIsExporting(false);
      setExportProgress({ current: 0, total: 0 });
    }
  };

  const handleExport = () => {
    if (mode === 'carousel') {
      exportCarouselPDF();
    } else {
      exportCurrentSlidePNG();
    }
  };

  const handleUpdateSlide = (id, field, value) => {
    if (mode === 'single') {
      setSingleSlideState(prev => ({ ...prev, [field]: value }));
    } else {
      setSlides(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
    }
  };

  const handleUpdateSlideMultiple = (id, fieldsToUpdate) => {
    if (mode === 'single') {
      setSingleSlideState(prev => ({ ...prev, ...fieldsToUpdate }));
    } else {
      setSlides(prev => prev.map(s => s.id === id ? { ...s, ...fieldsToUpdate } : s));
    }
  };

  const handleApplyThemeToAllSlides = (themeId) => {
    if (mode === 'single') {
      setSingleSlideState(prev => ({ ...prev, themeKey: themeId, bgColor: undefined, overrides: undefined }));
    } else {
      setSlides(prev => prev.map(s => ({
        ...s,
        themeKey: themeId,
        bgColor: undefined,
        overrides: undefined,
        titleColor: undefined,
        textColor: undefined,
        accentColor: undefined
      })));
    }
  };

  const handleAddSlide = () => {
    const newSlide = {
      id: Date.now().toString(),
      type: 'content',
      categoryTag: 'NEW SECTION',
      title: 'New Slide Title',
      content: 'Start writing your content here...',
      imageUrl: ''
    };
    const newSlides = [...slides];
    newSlides.splice(activeSlideIndex + 1, 0, newSlide);
    setSlides(newSlides);
    setActiveSlideIndex(activeSlideIndex + 1);
  };

  const handleDeleteSlide = (id) => {
    if (slides.length <= 1) return;
    const newSlides = slides.filter(s => s.id !== id);
    setSlides(newSlides);
    if (activeSlideIndex >= newSlides.length) {
      setActiveSlideIndex(newSlides.length - 1);
    }
  };

  return (
    <div className="studio-layout">
      {/* Top Application Navigation Header */}
      <header className="studio-header-nav">
        <div className="nav-left-group">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <LayoutTemplate size={22} color="var(--primary)" />
            <h3 style={{ color: 'var(--primary)', fontFamily: 'var(--font-heading)', fontSize: '18px', margin: 0, fontWeight: '700' }}>
              Aina Carousel Studio
            </h3>
          </div>

          <div className="nav-tabs">
            <button 
              className={`nav-tab-btn ${viewMode === 'editor' ? 'active' : ''}`}
              onClick={() => setViewMode('editor')}
            >
              <Edit3 size={15} /> Editor
            </button>
            <button 
              className={`nav-tab-btn ${viewMode === 'library' ? 'active' : ''}`}
              onClick={async () => {
                if (viewMode === 'editor') await captureThumbnail();
                setViewMode('library');
              }}
            >
              <FolderKanban size={15} /> My Carousels 
              <span className="tab-badge">{projects.length}</span>
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {viewMode === 'editor' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input 
                type="text"
                className="topbar-project-title-input"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                placeholder="Carousel Title..."
                title="Edit Project Title"
              />
              {lastSavedTime && (
                <div style={{ fontSize: '11px', color: '#2E9A66', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Check size={12} color="#2E9A66" />
                  <span>Auto-saved ({lastSavedTime})</span>
                </div>
              )}
            </div>
          )}

          <input 
            type="file" 
            ref={pdfFileInputRef} 
            accept=".pdf" 
            style={{ display: 'none' }} 
            onChange={handleFileSelected} 
          />

          <button 
            className="btn-secondary"
            onClick={triggerImportPDF}
            title="Upload and import an existing PDF carousel"
            style={{ padding: '8px 14px', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <Upload size={16} /> Import PDF
          </button>

          <button 
            className="btn-primary"
            onClick={handleCreateNewProject}
            style={{ padding: '8px 14px', fontSize: '13px' }}
          >
            <Plus size={16} /> New Carousel
          </button>
        </div>
      </header>

      {/* Main Body: Switch between Editor and Library */}
      <div className="studio-main-body">
        {viewMode === 'library' ? (
          <SavedCarousels 
            projects={projects}
            activeProjectId={currentProjectId}
            onSelectProject={handleSelectProject}
            onCreateNewProject={handleCreateNewProject}
            onImportPDF={triggerImportPDF}
            onDuplicateProject={handleDuplicateProject}
            onDeleteProject={handleDeleteProject}
            onExportPDFProject={handleExportPDFProject}
            onExportPNGsProject={handleExportPNGsProject}
            onRenameProject={handleRenameProjectInLibrary}
          />
        ) : (
          <>
            <div className="studio-sidebar">
              <ControlsSidebar 
                slides={slides}
                setSlides={setSlides}
                activeSlideIndex={activeSlideIndex}
                setActiveSlideIndex={setActiveSlideIndex}
                mode={mode}
                setMode={setMode}
                singleSlideState={singleSlideState}
                brandSettings={brandSettings}
                updateBrandSetting={updateBrandSetting}
                applyPreset={applyPreset}
                customProfilePhoto={customProfilePhoto}
                setCustomProfilePhoto={setCustomProfilePhoto}
                onUpdateSlide={handleUpdateSlide}
                onUpdateSlideMultiple={handleUpdateSlideMultiple}
                onApplyThemeToAllSlides={handleApplyThemeToAllSlides}
                onAddSlide={handleAddSlide}
                onDeleteSlide={handleDeleteSlide}
              />
            </div>
            
            <div className="studio-main" style={{ backgroundColor: brandSettings.colors.grid || '#EAE0D4' }}>
              <div className="studio-topbar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button 
                    className="btn-secondary" 
                    onClick={handleManualSave} 
                    title="Save project changes and update thumbnail" 
                    disabled={isExporting}
                    style={{ padding: '6px 12px', fontSize: '12px' }}
                  >
                    <Save size={14} /> Save Carousel
                  </button>
                  <button 
                    className="btn-secondary" 
                    onClick={handleSaveAsCopy} 
                    title="Save current carousel as a new copy" 
                    disabled={isExporting}
                    style={{ padding: '6px 12px', fontSize: '12px' }}
                  >
                    <Copy size={14} /> Save as Copy
                  </button>
                  <button 
                    className="btn-secondary" 
                    onClick={handleResetDraft} 
                    title="Reset slides to initial preset template" 
                    disabled={isExporting}
                    style={{ padding: '6px 12px', fontSize: '12px' }}
                  >
                    <RotateCcw size={14} /> Reset
                  </button>
                </div>

                <div className="topbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {mode === 'carousel' && (
                    <>
                      <button className="btn-secondary" onClick={exportCurrentSlidePNG} disabled={isExporting} title="Export current frame as PNG">
                        <Download size={15} /> Export Frame
                      </button>
                      <button 
                        className="btn-secondary" 
                        onClick={() => setShowExportModal(true)} 
                        disabled={isExporting}
                        title="Configure export resolution & file size limits"
                        style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                      >
                        <Sliders size={15} /> Settings
                      </button>
                    </>
                  )}
                  <button className="btn-primary" onClick={exportCarouselPDF} disabled={isExporting} title="Download carousel as a single PDF document">
                    {isExporting && exportType === 'pdf' ? <Loader2 className="animate-spin" size={16} /> : <Download size={16} />} 
                    {isExporting && exportType === 'pdf' ? ' Exporting PDF...' : (mode === 'carousel' ? 'Download as PDF' : 'Download PNG')}
                  </button>
                  {mode === 'carousel' && (
                    <button 
                      className="btn-secondary btn-export-pngs" 
                      onClick={() => exportCarouselPNGs()} 
                      disabled={isExporting}
                      title="Download every slide as a separate high-quality PNG image packaged in a ZIP file"
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold' }}
                    >
                      {isExporting && exportType === 'pngs' ? <Loader2 className="animate-spin" size={16} /> : <Images size={16} />} 
                      {isExporting && exportType === 'pngs' ? ' Exporting PNGs...' : 'Download All as PNGs'}
                    </button>
                  )}
                </div>
              </div>

              {toastMessage && (
                <div style={{
                  padding: '8px 16px',
                  backgroundColor: '#2E9A66',
                  color: '#FFFFFF',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  textAlign: 'center',
                  borderRadius: '8px',
                  margin: '8px 24px -4px 24px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  zIndex: 100
                }}>
                  {toastMessage}
                </div>
              )}

              <div className="studio-preview-container" style={{ position: 'relative' }}>
                {mode === 'carousel' && activeSlideIndex > 0 && (
                  <button 
                    onClick={() => setActiveSlideIndex(activeSlideIndex - 1)}
                    style={{ position: 'absolute', left: '20px', zIndex: 10, background: '#FFF', border: '1px solid #CCC', borderRadius: '50%', padding: '12px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  >
                    <ChevronLeft size={24} color="#000" />
                  </button>
                )}

                {(() => {
                  const activeSlide = mode === 'single' ? singleSlideState : slides[activeSlideIndex];
                  return (
                    <SlidePreview 
                      ref={slideRef}
                      slide={activeSlide} 
                      brandSettings={brandSettings}
                      customProfilePhoto={customProfilePhoto}
                      mode={mode}
                      isLastSlide={activeSlideIndex === slides.length - 1}
                      slideIndex={activeSlideIndex}
                      totalSlides={slides.length}
                      onUpdateSlideMultiple={handleUpdateSlideMultiple}
                      isExporting={isExporting}
                    />
                  );
                })()}

                {mode === 'carousel' && activeSlideIndex < slides.length - 1 && (
                  <button 
                    onClick={() => setActiveSlideIndex(activeSlideIndex + 1)}
                    style={{ position: 'absolute', right: '20px', zIndex: 10, background: '#FFF', border: '1px solid #CCC', borderRadius: '50%', padding: '12px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  >
                    <ChevronRight size={24} color="#000" />
                  </button>
                )}
              </div>
              
              {mode === 'carousel' && (
                <div className="carousel-navigation">
                  {slides.map((_, index) => (
                    <div 
                      key={index} 
                      className={`dot ${index === activeSlideIndex ? 'active' : ''}`}
                      onClick={() => setActiveSlideIndex(index)}
                      style={{ backgroundColor: index === activeSlideIndex ? brandSettings.colors.primary : '#ccc' }}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* PDF Settings Modal */}
      {showExportModal && (
        <div 
          onClick={() => setShowExportModal(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(4px)',
            zIndex: 9998,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#FFFFFF',
              borderRadius: '16px',
              width: '520px',
              maxWidth: '95vw',
              maxHeight: '85vh',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 24px 48px rgba(0,0,0,0.3)',
              border: '1px solid var(--border)',
              overflow: 'hidden'
            }}
          >
            {/* Sticky Top Header */}
            <div style={{ 
              padding: '16px 20px', 
              borderBottom: '1px solid #EAE0D4', 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              backgroundColor: '#FAF6F0'
            }}>
              <div>
                <h3 style={{ margin: 0, color: 'var(--primary)', fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 'bold' }}>
                  PDF Export Settings
                </h3>
                <span style={{ fontSize: '12px', color: 'var(--mutedText)' }}>Choose quality & file size limit preset</span>
              </div>
              <button 
                onClick={() => setShowExportModal(false)}
                style={{ 
                  background: '#4D0710', 
                  border: 'none', 
                  borderRadius: '8px', 
                  cursor: 'pointer', 
                  color: '#F4E9E2', 
                  padding: '6px 14px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
                }}
                title="Close Settings Window"
              >
                <X size={16} /> Close Window
              </button>
            </div>

            {/* Scrollable Body */}
            <div style={{ padding: '20px', overflowY: 'auto', flex: 1 }}>
              <p style={{ fontSize: '13px', color: 'var(--mutedText)', marginTop: 0, marginBottom: '16px', lineHeight: '1.4' }}>
                LinkedIn limits PDF uploads to <strong>95.37 MB</strong>. Select an optimization preset to ensure maximum clarity without exceeding upload limits.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {Object.entries(EXPORT_PRESETS).map(([key, preset]) => {
                  const isSelected = pdfQualityPreset === key;
                  return (
                    <div 
                      key={key}
                      onClick={() => setPdfQualityPreset(key)}
                      style={{
                        padding: '14px 16px',
                        borderRadius: '12px',
                        border: isSelected ? '2px solid var(--primary)' : '1px solid #E6D8CC',
                        backgroundColor: isSelected ? 'rgba(77, 7, 16, 0.05)' : '#FAF6F0',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        transition: 'all 0.2s'
                      }}
                    >
                      <input 
                        type="radio" 
                        name="pdfPreset" 
                        checked={isSelected}
                        onChange={() => setPdfQualityPreset(key)}
                        style={{ marginTop: '3px', accentColor: 'var(--primary)', cursor: 'pointer' }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: 'bold', fontSize: '14px', color: 'var(--primary)' }}>
                            {preset.name}
                          </span>
                          <span style={{ fontSize: '11px', background: '#EAE0D4', padding: '2px 8px', borderRadius: '12px', fontWeight: '600' }}>
                            {preset.estimatedSizePerSlide} / slide
                          </span>
                        </div>
                        <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: 'var(--mutedText)' }}>
                          {preset.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sticky Bottom Footer */}
            <div style={{ 
              padding: '14px 20px', 
              borderTop: '1px solid #EAE0D4', 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              backgroundColor: '#FAF6F0'
            }}>
              <button 
                className="btn-secondary" 
                onClick={() => setShowExportModal(false)}
                style={{ padding: '8px 16px', fontSize: '12px', fontWeight: 'bold' }}
              >
                ✕ Close / Cancel
              </button>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                  className="btn-secondary"
                  onClick={() => setShowExportModal(false)}
                  style={{ padding: '8px 14px', fontSize: '12px', fontWeight: 'bold' }}
                >
                  Save & Close
                </button>
                <button 
                  className="btn-primary" 
                  onClick={() => { setShowExportModal(false); exportCarouselPDF(pdfQualityPreset); }}
                  style={{ padding: '8px 16px', fontSize: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Download size={15} /> Export PDF Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Export Progress Modal */}
      {isExporting && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(4px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            padding: '32px 40px',
            width: '420px',
            textAlign: 'center',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            border: '1px solid #EAE0D4'
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'rgba(77, 7, 16, 0.1)',
              color: '#4D0710',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px auto'
            }}>
              <Loader2 className="animate-spin" size={28} />
            </div>
            <h3 style={{ margin: '0 0 8px 0', color: '#4D0710', fontSize: '20px', fontFamily: 'var(--font-heading)' }}>
              {exportType === 'pngs' ? 'Exporting Carousel PNGs Archive...' : (exportType === 'frame' ? 'Exporting Slide PNG...' : 'Generating Carousel PDF...')}
            </h3>
            <p style={{ margin: '0 0 20px 0', color: '#6E5C5E', fontSize: '14px' }}>
              {exportType === 'pngs' 
                ? `Capturing and compressing PNG for slide ${exportProgress.current} of ${exportProgress.total}...`
                : `Processing slide ${exportProgress.current} of ${exportProgress.total} in HD quality...`
              }
            </p>
            
            <div style={{
              width: '100%',
              height: '10px',
              backgroundColor: '#F4E9E2',
              borderRadius: '5px',
              overflow: 'hidden',
              marginBottom: '16px'
            }}>
              <div style={{
                width: `${(exportProgress.current / (exportProgress.total || 1)) * 100}%`,
                height: '100%',
                backgroundColor: '#4D0710',
                transition: 'width 0.3s ease'
              }} />
            </div>

            <div style={{
              fontSize: '12px',
              color: '#2E9A66',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}>
              <Check size={14} />
              <span>Optimizing file size & saving to project library</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
