# LinkedIn Carousel Generator

A visual content creation studio for designing, customizing, saving, and exporting professional LinkedIn carousels and single-post graphics.

Built with React and Vite, this application provides an interactive slide editor with customizable layouts, typography, themes, technology icons, diagrams, and optional AI-powered content generation.

## Overview

LinkedIn Carousel Generator helps creators, developers, marketers, and automation professionals turn ideas, educational content, and technical workflows into visually engaging LinkedIn content.

The application supports two creation modes:

- **Carousel Mode:** Create and manage multi-slide LinkedIn carousels.
- **Single Post Mode:** Design individual LinkedIn graphics.

The slide canvas uses a 1080 × 1350 portrait format (4:5 ratio).

## Features

### 1. Carousel and Single Post Editor

- Create multi-slide carousels.
- Switch between carousel and single-post modes.
- Add, edit, and organize slides.
- Customize slide content, headings, labels, and visual elements.
- Preview designs while editing.

### 2. Multiple Slide Layouts

The application includes several slide types:

- Cover slides
- Standard content slides
- Icon lists
- Flow diagrams
- Checklists
- Timelines
- Key results and highlight slides
- Do and Don't comparisons
- Tools and technology grids
- Call-to-action slides

### 3. Customization and Design System

- Multiple color palettes and slide themes.
- Per-slide background and text color customization.
- Independent title and body font scaling.
- Multiple typography options.
- Apply selected themes and fonts across slides.
- Customizable brand settings and profile imagery.
- Light and dark theme-aware color handling.

### 4. Icon and Technology Library

Use the built-in icon picker to add visual elements to slides.

Icon categories include:

- AI and LLMs
- Marketing and SEO
- Automation and integrations
- Programming languages and frameworks
- Developer tools and databases
- Cloud and deployment
- CRM and business tools
- Social and streaming platforms
- General UI icons
- Process stages and system concepts

The icon system combines Lucide icons, developer/technology icons, and custom SVG representations.

### 5. Diagrams and Technical Visualizations

Create technical and automation-focused visual content using:

- Vertical and horizontal workflow diagrams.
- Branched process flows.
- Mermaid diagrams.
- Animated data-flow particles.
- Animated node sequences.
- Technical architecture visualizations.
- 3D visual canvases and diagram elements.

Motion presets and animation speed settings are available for supported visual elements.

### 6. Script Parsing

Paste a structured carousel script into the editor and use the script parser to organize the content into individual slides.

The parser detects slide blocks and uses text patterns to identify slide types, titles, and content.

### 7. AI-Powered Content Generation

The application includes optional AI-assisted carousel generation through:

- OpenAI
- OpenRouter
- Google Gemini

Users can select a provider, configure an API key, enter a topic or raw content, and request carousel slide content.

**Important implementation note:** API keys are currently stored in browser `localStorage`. For production deployment, a secure backend API proxy should be implemented instead of exposing provider credentials in the browser.

### 8. Export Options

Export created content in multiple formats:

- Single-slide PNG export.
- All-slide PNG export packaged as a ZIP file.
- Multi-page PDF export.
- Different export quality presets.

PDF exports can include embedded project metadata to support restoring editable projects created by the application.

### 9. PDF Import

Import PDF documents into the editor.

The importer supports:
- Restoring project data from PDFs containing the application's embedded metadata.
- Reconstructing editable slide content from external PDFs using text and visual information.

Reconstruction of external PDFs may not perfectly preserve the original layout.

### 10. Saved Projects Library

Manage your carousel projects directly in the application.

- Save projects in the browser.
- Create new projects.
- Duplicate existing projects.
- Rename projects.
- Search saved projects.
- Delete projects.
- Generate project thumbnails.
- Reopen and continue editing saved work.

Project persistence currently uses browser `localStorage`.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| JavaScript (ES Modules) | Application logic |
| Vite | Development and build tooling |
| CSS | Styling and responsive layouts |
| Lucide React | UI icons |
| Developer Icons | Technology and brand icons |
| React Three Fiber | 3D visualizations |
| Three.js | 3D rendering |
| Mermaid | Flowchart and diagram rendering |
| Motion | Animation |
| GSAP | Animation utilities |
| html2canvas | Slide capture and image rendering |
| jsPDF | PDF generation |
| PDF.js | PDF importing and parsing |
| JSZip | ZIP export |

## Project Structure

```text
Linkedin Carousel Generator/
│
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── application assets
│
├── src/
│   ├── components/
│   │   ├── motion/
│   │   │   ├── DataFlowParticles.jsx
│   │   │   ├── DynamicTechnicalDiagram.jsx
│   │   │   └── ThreeDVisualCanvas.jsx
│   │   │
│   │   ├── CarouselStudio.jsx
│   │   ├── ControlsSidebar.jsx
│   │   ├── SlidePreview.jsx
│   │   ├── SavedCarousels.jsx
│   │   ├── IconPicker.jsx
│   │   ├── DynamicIcon.jsx
│   │   └── MermaidDiagram.jsx
│   │
│   ├── theme/
│   │   ├── colorSystem.js
│   │   └── motionPresets.js
│   │
│   ├── utils/
│   │   ├── pdfImporter.js
│   │   └── projectStorage.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Linkedin-Carousel-Generator.git
```

### 2. Navigate to the project

```bash
cd "Linkedin Carousel Generator"
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production application |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |

## Storage and API Notes

- Saved carousel projects are stored in browser `localStorage`.
- AI provider credentials are currently stored in browser `localStorage`.
- AI generation sends the entered topic or content to the selected external AI provider when generation is requested.
- Some visual assets, fonts, icons, Mermaid scripts, and PDF worker resources are loaded from external CDNs.
- The current project does not include a dedicated backend or cloud-based project synchronization.

Avoid entering sensitive information into projects that may be shared publicly.

## Future Improvements

- Secure backend integration for AI providers.
- Server-side API key management.
- Cloud-based project storage.
- User authentication and account management.
- Team collaboration and shared workspaces.
- Additional slide templates and export options.

## License

No open-source license has currently been specified for this project.
