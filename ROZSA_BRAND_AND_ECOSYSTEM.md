# Rozsa Design · Rozsa Portal · RZ/OS — Brand & Ecosystem Guide

### This Repository's Role
- **Rozsa Design (`RozsaDesign.com`):** Parent studio website showcasing industrial design, manufacturing, custom fabrication, the public software suite, and **ObsidiKiln** under *Proprietary Studio Technology* (`Commission / Enquire` — no public download button).
- **Rozsa Portal (Desktop Label: `Rozsa`):** Calm, minimalist desktop launcher for Windows/Android installing public apps (`Vesaspace`, `Vralis Suite`, `Atelier`, `Fernhold`), delivering silent Cloudflare R2 updates, and tracking independent per-app 30-day trials. **Never display ObsidiKiln in public launcher builds.**
- **RZ/OS:** Shared local-first storage, auth, trial clocks, and modular service foundation across all apps.
- **UI Reference Included:** See `Rozsa_Portal_Launcher.html` alongside this file for the approved calm launcher motion, soft atmospheric lighting, Dark/Light master switching, and Studio Admin toggle pattern.

### Official Brand Assets in This Folder
- `rozsa_design_lockup_dark/` & `rozsa_design_lockup_white/` — Horizontal parent lockups (`.svg` + `1600×400` / `800×200` PNG)
- `rozsa_portal_dark/` & `rozsa_portal_white/` — Portal app icon (`.svg`, `.ico`, full `512`→`16` PNG ladder)
- `rzos_dark/` & `rzos_white/` — Official **RZ/OS** system mark (`.svg`, `.ico`, full `512`→`16` PNG ladder)

---

## Overall Rozsa Design Brand & Product Ecosystem

**Rozsa Design** (`RozsaDesign.com` · **Vesaspace**: `vesaspace.com` / `vesaspace.app` / `vesaspace.com.au` · **Vralis**: `vralis.app` / `vralis.com.au`) builds connected, local-first tools for everyday space planning, mechanical engineering, fabrication, and 3D production — grounded in owned technology and permanent file ownership.

### Brand Voice & Positioning
- **Tone:** Calm, sophisticated, practical, and grounded (Braun / Linear / Teenage Engineering). Avoid hype, filler, and AI buzzwords — let concrete capability and clean craft speak.
- **Zero-Hostage Ownership Promise:** No DRM. Every file created across the suite stays openable, measurable, renderable, and exportable to standard formats (`STEP`, `STL`, `DXF`, `GLB`, `PDF`) forever.
- **Fair, Unified 3-Tier Access Model (Updated 2026-12-04):**
  - **Tier 1 — Personal (Free Forever · No Sign-In Required):** **Vesaspace Personal**, **Vralis View**, and Personal/Basic editions of **Solid**, **Draft**, **Build** *(no Trades)*, **Fluid**, and **Tune**, plus **RZ/OS** free everyday Office, PDF & Lite Photo/Vector editors — 100% usable locally without an account.
  - **Tier 2 — Pro / Full Suite (1 Shared Rozsa Account · 30-Day No-Card Trial):** Unlocks full **Vralis Engineering** (Assemblies & Mates, Sheet Metal Unfold/Refold, Part Families, Vralis Rules, AS 1100/GD&T Drawings, GPU Analysis, **Trades Pack**, **CAM / CNC**, full **Fluid** & **Tune**) + Pro Bluebeam-class PDF & Pro Creative (Photo/Vector/Publisher). Pay monthly, yearly, or one-time — auto-renewal strictly optional; finished projects stay permanently openable and exportable forever.
  - **Tier 3 — Studio / Business (1 Shared Rozsa Account):** Everything in Pro / Full Suite + **Vesaspace Business** (Team Roster, Jobs, Quotes, Shared Revision Libraries, Site Field Mode, Client Sign-Off).
  - **Proprietary In-House Studio Stack:** **Both ObsidiKiln AND Atelier** are owned exclusively in-house by Rozsa Design (hidden from the public Rozsa Portal launcher; showcased on `RozsaDesign.com` for bespoke company model generation & commissions).

### Complete Ecosystem Map & Live Flows
1. **Everyday Planning & Building Flow (`Vesaspace ⇄ Vralis`):** **Vesaspace** is built for everyone — unifying tasks, notes, quotes, material lists, and interactive 3D Spaces. Users click **Design** inside Vesaspace to step straight into Vralis (`Build`, `Solid`, `Draft`, `Fluid`, `CAM`, `View`) on the same live geometry and flow right back without file conversion.
2. **Unified Engineering (`Vralis Suite`):** Single-host modular workspace (`Vralis Core`) with lazy loading and canonical module order: **Draft → Solid (incl. Assemblies & Mates) → Build → Fluid (Parametric Sculpting) → Tune (Procedural Foley) → CAM → View** (supporting open standards + `.DWFX` & planned SolidWorks display-mesh viewing).
3. **Clean-Room 3D Production (`ObsidiKiln ⇄ Atelier → Fernhold`):** Proprietary in-house stack — **ObsidiKiln** generates animation-ready quad characters, auto-moulded armour across 20+ builds, hair, physics/damage states, and VFX; **Atelier** drives it with human-first posing, Damage Arena, and Body → Motion → Sound QA; **Fernhold** proves it live in Godot 4.
4. **Owned Core Foundation (`Rozsette` + `RZ/OS` + `Rozsa Portal`):** Native Rust CAD kernel (`Rozsette`), silent Cloudflare R2 desktop delivery (`Rozsa Portal`, taskbar label: **`Rozsa`**, showing public apps **Vesaspace**, **Vralis Suite**, and **Fernhold**), and **RZ/OS** — our future concept for a Windows-familiar, hassle-free Linux distro with Plug-and-Play USB mode shipping with Steam, Wine/Proton, LibreOffice, and a long-term roadmap for Rozsa's own native PDF, Vector, Photo, and Publisher tools.


## Latest Brand & Ecosystem Updates (2026-12-03)
- **Parent `ROZSA DESIGN` Head Banner Sub-Line:** Subtle colour accents on `ROZSETTE · VRALIS · OBSIDIKILN · VESASPACE` (`ROZSETTE` glistening silver · `VRALIS` blue · `OBSIDIKILN` blue-to-ember orange/red glow · `VESASPACE` green).
- **Vralis PDF (+ PDF Revive), Vralis Vector & Vralis Canvas (`DominicR52/TectraCreative`):** Unified `.rzdoc` creative suite switching seamlessly between **Vralis PDF** (Bluebeam Snapshot `G`→`Ctrl+C`→`Ctrl+V`, architectural scale, revision compare, local **PDF Revive** OCR & auto-recenter), **Vralis Vector** (CAD-precision Bézier/fillets/DXF/SVG), and **Vralis Canvas** (non-destructive raster & compositing layers).
- **Vesaspace Lite Docs, Spreadsheets & Live Project Tables:** Lightweight docs, quotes, and tables connected live to Vesaspace Projects, 3D Spaces, and BOMs — paired on RZ/OS with pre-tuned LibreOffice + optional 1-click OnlyOffice for legacy `.docx`/`.xlsx`/`.pptx`.
- **RZ/OS Native Desktop Craft & Zero-Profile Privacy:** Windows-familiar KDE Plasma 6 desktop with **calm automatic OTA update checker**, **classic everyday tools & games** (Calculator, Solitaire, Chess, Minesweeper, Sudoku), **optional GPU 3D Desktop Cube**, **Unified Control Center** (`Windows` / `Type` / `Touch` modes, My Computer, Printers, AutoRead drivers), **Vralis Quick View**, **Instant Local Search**, **Rozsa Connect**, **Windows `.exe` Runner**, **Steam/Retro/Classic Mac (Basilisk II) Gaming Portability**, **On-Demand ClamAV Threat Scanner**, and 100% local zero-OS-profile mode.
