# 3D Medical Model Viewer

An interactive heart model viewer built with React, TypeScript, Three.js, and Vite. The `medical-model` branch loads an STL heart model and renders it in the browser.

**Live demo:** [https://nas10ka.github.io/3D-viewer/](https://nas10ka.github.io/3D-viewer/)

## Features

- Load the bundled heart model from `public/models/heart.stl`.
- Automatically center and scale the model to fit the scene.
- Display a shaded surface with a wireframe overlay.
- Rotate, zoom, and pan with damped orbit controls.
- Resize the renderer and camera when the viewer container changes size.
- Release model, renderer, and control resources when the viewer unmounts.

## Run locally

Use Node.js 24 and npm to match the deployment workflow.

```bash
git switch medical-model
npm ci
npm run dev
```

Open the local URL printed by Vite, including the `/3D-viewer/` base path.

## Controls

- **Rotate:** drag with the left mouse button.
- **Zoom:** scroll the mouse wheel or pinch with two fingers.
- **Pan:** drag with the right mouse button or move two fingers on a touch screen.

## Available commands

```bash
npm run dev      # Start the development server
npm run build    # Type-check and build into dist/
npm run preview  # Serve the production build locally
npm run lint     # Run ESLint
```

## Project structure

- `src/ThreeScene.tsx` connects React to the viewer, loads the STL geometry, and normalizes its size and position.
- `src/HeartViewer.ts` manages the Three.js scene, camera, renderer, lighting, orbit controls, and render loop.
- `src/HeartModel.ts` creates the shaded heart mesh and wireframe overlay.
- `src/loaders/GeometryLoader.ts` defines the geometry loader interface.
- `src/loaders/STLLoaderAdapter.ts` loads STL files through the Three.js STL loader.
- `public/models/heart.stl` contains the bundled model.

To use another STL model, replace `public/models/heart.stl` or update the model URL in `src/ThreeScene.tsx`.

## Deployment

GitHub Actions builds and deploys the `medical-model` branch to GitHub Pages on each push. The workflow can also be started manually for that branch.

The workflow in `.github/workflows/deploy.yml` installs dependencies with `npm ci`, runs `npm run build`, and publishes `dist/`.

Vite uses `base: '/3D-viewer/'` in `vite.config.ts` so the application and model assets resolve under the deployed project path.
