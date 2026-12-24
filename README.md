# Aditya Chillarge — Developer Portfolio

Personal portfolio website for **Aditya Chillarge** (`Backend Developer | Python & Django`), built with React 19, TypeScript, and Vite.

## Getting Started

```bash
npm install
npm run dev
```

Build for production and preview:

```bash
npm run build
npm run preview
```

## Setup Checklist Before Deploying

1. **Add your Resume PDF**  
   Place your resume PDF at:
   ```text
   public/resume.pdf
   ```
   All `Download Resume` links in the navigation bar, mobile drawer, and contact section point directly to `/resume.pdf` (`download="Aditya_Chillarge_Resume.pdf"`).

2. **Add Project Repository URLs**  
   Open `src/data/portfolio.ts` and replace `repoUrl: null` on each project inside `PROJECTS` with the exact verified GitHub repository URLs once available. Until set, project cards link to your GitHub profile (`https://github.com/adityachillarge005`) and show a clear placeholder note.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Custom CSS Design System** (`src/styles/tokens.css`, `src/styles/global.css`)
- **lucide-react** for minimal UI icons
- **Inter** & **JetBrains Mono** typography (with system font fallbacks)
