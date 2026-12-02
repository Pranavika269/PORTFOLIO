# S. Pranavika — 3D React Portfolio

A responsive, dark technology-inspired portfolio built with React, Vite, Three.js / React Three Fiber, Drei, Framer Motion and Lucide icons.

## Included
- Animated 3D neural-core visual with orbit rings, stars and lighting
- Responsive navigation and mobile layout
- About, skills, internships, projects, education, workshops and contact sections
- Resume-derived profile content
- Email and phone contact links
- Smooth reveal animations and reduced-motion support

## Requirements
- Node.js 18 or newer (Node.js 20 LTS recommended)
- VS Code
- Internet connection for initial package installation and Google Fonts

## Run in VS Code (Windows)
1. Extract `pranavika-3d-portfolio.zip`.
2. Open VS Code.
3. Select **File → Open Folder** and choose `pranavika-3d-portfolio`.
4. Open **Terminal → New Terminal**.
5. Run:

   ```bash
   npm install
   npm run dev
   ```

6. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Create a production build
```bash
npm run build
npm run preview
```
The production site is generated in the `dist` folder.

## Personalise before publishing
Open `src/data.js`:
- Replace the LinkedIn URL with your actual public LinkedIn profile URL.
- Replace the GitHub URL with your actual GitHub profile URL.
- Add project repository/demo URLs if you want clickable project buttons.

The LinkedIn and GitHub links are prefilled from the profile details previously provided. Verify that both profiles are public and correct before publishing.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. Sign in to Vercel and import that repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## Content accuracy
Internship descriptions, education, skills and project summaries are based on the one-page resume supplied for this portfolio. No unverified project links, certificate links, or internship dates have been invented.
