# Guru Bakyesvara Pandiyan — Author Portfolio

A responsive, high-performance personal portfolio website for **Guru Bakyesvara Pandiyan** (Author, Copywriter, Chess Player & Coach) based on the concept **CHESS × LITERATURE × PSYCHOLOGY**.

Built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **Three.js** (via `@react-three/fiber` and `@react-three/drei`).

---

## Source of Truth & Client Customization

All personal details, biographical facts, contact information, and editable placeholders are consolidated in a single file:
[`src/data/content.ts`](file:///c:/Users/Admin/Desktop/Guru%20Bakyeswara%20author/src/data/content.ts)

### How to Update Placeholders:

1. **Author Portrait Image:**
   - Place the client's photograph into `/public/images/guru-portrait.jpg` (recommended aspect ratio: `4:5` or `3:4`).
   - In `src/data/content.ts`, update:
     ```ts
     portraitSrc: "/images/guru-portrait.jpg",
     ```
   - When set to `null`, an editorial silhouette placeholder is displayed with a dignified notice.

2. **Featured Book Cover (Front & Back):**
   - Place high-resolution front and back cover images into `/public/images/`.
   - In `src/data/content.ts`, update:
     ```ts
     novel: {
       ...
       coverSrc: "/images/book-cover-front.jpg",
       backCoverSrc: "/images/book-cover-back.jpg",
     }
     ```
   - The book showcase preserves the original aspect ratio with `object-fit: contain`, subtle 3D hover tilt, and a dual-view front/back toggle.

3. **Retail & Pre-order Links:**
   - In `src/data/content.ts`, populate URLs in the `purchaseLinks` array:
     ```ts
     purchaseLinks: [
       { label: "Amazon", url: "https://amazon.in/dp/..." },
       { label: "Flipkart", url: "https://flipkart.com/..." },
     ],
     ```
   - Empty URLs automatically render a clean `"Purchase links coming soon"` notice—preventing fake or broken links.

4. **Official Contact Email:**
   - In `src/data/content.ts`, update:
     ```ts
     contactEmail: "author@gurubakyesvara.com",
     ```
   - When `null`, a clean `"your-email@example.com — to be provided"` placeholder is displayed. When set to a valid address, direct `mailto:` and copy-to-clipboard buttons activate automatically.

5. **Canonical URL & Open Graph Meta:**
   - In `src/data/content.ts`, update:
     ```ts
     seo: {
       canonicalUrl: "https://gurubakyesvara.com",
       ogImage: "/images/book-cover-front.jpg",
       metaDescription: "...",
     }
     ```

---

## Development & Production Commands

```bash
# Start Vite development server
npm run dev

# Compile TypeScript and build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## Architecture & Features

- **3D Chess Scenes:** Built procedurally with Three.js Lathe geometries (King, Queen, Knight, Pawn) and PBR `MeshPhysicalMaterial` studio lighting. Lazy-loaded via `React.lazy` + `Suspense` with an SVG fallback.
- **Accessibility & Motion Safety:** Full `prefers-reduced-motion` support. Parallax and floats gracefully deactivate for users requesting reduced motion.
- **Responsive Layout:** Fluid clamp typography and adaptive Bento grid tailored across 1440px, 1024px, 768px, and 390px widths with 0 horizontal overflow.
