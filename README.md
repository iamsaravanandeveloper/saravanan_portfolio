# Saravanan Portfolio - Visual Enhancement V3

This version fixes the hero layout and adds a lightweight Jupiter-style technology planet with an orbiting React mark.

## Main fixes

- Portrait is cropped and positioned higher, so the full face stays visible.
- The code card overlaps only the lower shoulder area, not the face.
- Added a Jupiter-style planet with an orbiting and rotating React mark.
- Added static Java, Spring Boot and PostgreSQL visual chips.
- Fixed direct hash navigation such as `/#contact` and navbar active-state tracking.
- Removed `content-visibility` because it could prevent reliable hash scrolling.
- Kept only transform-based orbit animations plus one small background-band animation.
- Mobile hides the planet and floating chips for clarity and performance.
- Duplicate content remains removed across Hero, About, Skills and Learning.

## Copy into your project

Replace the matching files and folders in your existing Vite project.

Delete these old files if they are still present:

```text
src/App.css
src/assets/
```

## Required dependencies

Your existing project already has these. Otherwise run:

```powershell
npm install motion lucide-react
```

## Resume

Place your final resume PDF here:

```text
public/Saravanan_ES_Resume.pdf
```

## Run and verify

```powershell
npm run dev
npm run build
```
