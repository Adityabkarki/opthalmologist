# NetraSim — Eye Layer Simulator

Educational web app for ophthalmologists to explain eye anatomy and disease to patients, especially when using Nepali terms like **parda** (curtain), **jholyo** (blur), or **diabetes le garda bhako**.

## Live demo (GitHub Pages)

**https://adityabkarki.github.io/opthalmologist/**

### Enable the site (one time)

1. Open [repo Settings → Pages](https://github.com/Adityabkarki/opthalmologist/settings/pages).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. **Branch:** `gh-pages` · **Folder:** `/ (root)` · **Save**.
4. Wait for the [Actions](https://github.com/Adityabkarki/opthalmologist/actions) workflow to finish (green checkmark), then open the demo URL above.

Pushes to `main` rebuild and update `gh-pages` automatically.

## Features

- **Medical 3D eye (GLB)** — [HuBMAP / Visible Human](https://hubmapconsortium.github.io/ccf/pages/ccf-3d-reference-library.html) female right eye (`VH_F_Eye_R.glb`, CC BY 4.0): cornea, iris, lens, retina, choroid, optic disc, vitreous, and more.
- **3D layered peel** — Rotate, zoom, cutaway, and explode layers like an onion for patient education.
- **Condition demo** — Highlight affected layers for diabetic retinopathy, cataract, glaucoma, retinal detachment, and AMD.
- **Bilingual UI** — English and Nepali labels for layers and explanations.
- **Diagnostic chat** — Enter patient complaints and doctor notes; get suggested diagnoses, layer mapping, and treatment options (medication, injection, laser, surgery).
- **Optional AI** — Set `VITE_OPENAI_API_KEY` in `.env` for richer chat responses; works offline without it.

## Quick start

```bash
npm install
# If models/VH_F_Eye_R.glb is missing (~9 MB):
powershell -File scripts/download-eye-model.ps1
npm run dev
```

Open http://localhost:5173

## Usage for doctors

1. Use the **slider** or **Peel next** to reveal deeper structures while explaining.
2. Pick a **condition** to color affected layers and show treatments below the 3D view.
3. In **Diagnostic assistant**, type what the patient said (e.g. `parda dekhchu`, `diabetes le garda dhilo`) and your findings, then **Analyze**.

## Disclaimer

This tool is for **patient education and clinical discussion support only**. It does not replace examination, imaging, or professional judgment.

## Tech stack

React, TypeScript, Vite, React Three Fiber, Three.js, Tailwind CSS.

## 3D model

| File | Source |
|------|--------|
| `public/models/VH_F_Eye_R.glb` | [ccf-releases v1.2](https://github.com/hubmapconsortium/ccf-releases/blob/main/v1.2/models/VH_F_Eye_R.glb) |

Layer-to-mesh mapping: `src/data/glbLayerMap.ts`. Peel logic: `src/components/eye/GlbEyeModel.tsx`.

## Extending

- Add conditions in `src/data/conditions.ts`
- Add Nepali terms in `src/data/nepaliGlossary.ts`
- Adjust layer patterns in `src/data/glbLayerMap.ts`
