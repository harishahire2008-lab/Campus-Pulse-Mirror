# CampusPulse — Transparent College Admission & Parent Decision Ecosystem

> **Challenge:** Campus & Industries | Build Smarter Ecosystems  
> **Chosen Vertical:** **Campus** (Student Utilities, Admission Transparency & Parent Decision Intelligence)  
> **Reference Institution:** PCET's Nutan Maharashtra Institute of Engineering & Technology (NMIET), Talegaon Dabhade, Pune (**DTE Code: 6310**)  
> **Live Deployed Link:** `TBD — add your Vercel / Netlify public URL after deployment`  
> **Public GitHub Repository:** `TBD — add your single-branch public GitHub repo URL`

---

## 1. Problem Statement

During the engineering admission window (MHT-CET / JEE Main CAP & ACAP rounds), incoming students and especially **outstation parents** face severe **information asymmetry and decision stress**:

1. **Fragmented & Buried Official Information:** Tuition tables, Maharashtra FRA category waivers (OPEN, OBC/EBC/EWS, Girls 100% Tuition Waiver, TFWS, SC/ST/VJNT), compulsory mess policies, and SPPU exam fees are scattered across brochures and PDFs.
2. **Unstructured & Unverified Reviews:** Candid student feedback about hostel room condition, curfew enforcement, attendance rules, and realistic placement CGPA cutoffs lives in scattered forums with no structured link to official numbers.
3. **Hidden Costs & Third-Party Markups:** Parents receive third-party counselor quotes with inflated or unauthorized charges (e.g., extra placement fees or CAP processing charges) without an easy way to cross-check them.
4. **Physical Distance & Multi-Year Uncertainty:** Outstation families struggle to inspect real hostel rooms, weekly mess menus, commute options, and the 4-year financial + placement trajectory before reporting day.

---

## 2. Chosen Vertical & Target Audience

- **Vertical:** **Campus** — Making campuses smarter, transparent, and easier to navigate during the critical onboarding & admission phase.
- **Target Audience:**
  - **Parents & Guardians** evaluating total 4-year cost, safety, hostel vs. day-scholar commute, and realistic ROI.
  - **Incoming Engineering Students** checking branch CAP cutoffs, lab facilities, training & placement trends, and peer experiences.

---

## 3. Solution & How the UI Progresses

**CampusPulse** unifies verified institutional data, visual campus exploration, financial/academic simulation, and unfiltered community Q&A in a single responsive React web application.

### UI Progression & User Flow

1. **Top Command Navbar & Live Campus Pulse Ticker (`Navbar.jsx`, `App.jsx`)**
   - Instant keyword search across channels, fee tables, highlights, and reviews.
   - **3-Language Switcher (`EN` / `मराठी` / `हिंदी`)** (`src/utils/i18n.js`) for regional accessibility across Maharashtra families.
   - **Midnight Dark / Light Mode** toggle and quick-launch pills for all parent decision tools, Saved Dossier filter, and quick Ask/Review composer (`AskQuickModal.jsx`).
   - Continuous top marquee ticker highlighting key DTE 6310 facts, fee waivers, and hostel tariffs.

2. **Reddit-Inspired 3-Column Feed & Channel Navigation (`LeftSidebar.jsx`, `ArtifactFeedCard.jsx`, `RightSidebar.jsx`)**
   - **Left Rail:** Filter across all 7 Campus Artifact Channels (`a/NMIET_*`) or launch any decision suite modal.
   - **Center Feed:** Hero action bar + sort controls (*Top Voted*, *Highest Honesty*, *Most Discussed*) displaying 7 structured artifact cards with upvote/downvote rails, Truth Score badges, quick-highlight KPIs, 3-photo preview strips, and pinned student takes:
     1. `a/NMIET_HostelManagement` — Boys/Girls hostels, Old (₹1.14L) vs. New (₹1.26L) + compulsory ₹55k mess, room inventory, and 7-day Nutan mess menu.
     2. `a/NMIET_AcademicsAndLabs` — Main Academic Block, PL-I Lab 321, Project Lab 325, Smart Class 317, Central Library, and FRA tuition breakdown.
     3. `a/NMIET_Placements` — 2022–25 branch-wise placement chart (Comp 83, IT 35, E&TC 21, Mech 20), PCET joint drives, and realistic CTC expectations.
     4. `a/NMIET_FRA_FeesAndAid` — 4-year category-wise fees (₹1,37,000 OPEN / ₹77,435 OBC Boys / ₹17,870 Girls EBC & TFWS/SC/ST), MahaDBT & loan checklist.
     5. `a/NMIET_CampusBuildingsAndLife` — Central courtyard, outdoor badminton/sports complex, indoor gymkhana, and anti-ragging safety.
     6. `a/NMIET_TransportAndTalegaon` — College bus routes, PMPML Route 305, Pune–Lonavala local train timings, and parent stay options.
     7. `a/NMIET_Admissions2026` — DTE 6310 CAP/ACAP reporting workflow and mandatory original + 3x photocopy document checklist.
   - **Right Rail:** Official campus verification card, interactive **ROI Payback Estimator (`RoiPaybackWidget.jsx`)**, interactive **5-item Parent Readiness Checklist**, and **Top Honest Student Takes**.

3. **Deep-Dive Artifact Detail View (`ArtifactDetailView.jsx`, `ReviewSection.jsx`, `ReviewThread.jsx`)**
   - Fullscreen-zoomable **Photo Gallery + Lightbox** with keyboard navigation (`←`, `→`, `Esc`).
   - Side-by-side **Official College Specification** vs. **Honest Student Reality Check** + **Parent Swarm Consensus** summary.
   - Copyable **Fee Structure Tables**, interactive **7-Day Weekly Mess Menu** (day card & full-week table), **Room & Floor Inventory**, and **Bus/Train Timings**.
   - **Private Parent Notes** pad per artifact (auto-saved) + **Nested Reddit-Style Reviews & Live Q&A** with `Parent` / `Student` flairs, Pros/Cons tags, collapsible reply trees, sort/role filters, and in-thread search.

4. **Interactive Parent Decision Suite (Modals)**
   - **4-Year Parent Time-Machine (`ParentTimeMachineModal.jsx` + `simulatorEngine.js`):** Interactive 5-stage simulation (Year 1–4 + Post-Grad Year +1) computing yearly/cumulative cash outflow, top-3 branch CAP allotment probabilities, placement trajectory, **Dynamic Parent Anxiety Index**, and **3 Parallel Universes** comparison (Primary Choice vs. Safety Net vs. Private Pune City Alternative).
   - **Truth Layer & Hidden Cost Detector (`TruthLayerModal.jsx` + `truthEngine.js`):** 3-source verification matrix (Official vs. Student vs. Parent reality + gap explanation) and a receipt/quote parser that catches unauthorized charges (e.g., extra placement or counseling fees) and surfaces unlisted annual expenses.
   - **Interactive 3D Campus Twin & 3D Hostel Room (`Campus3DExplorerModal.jsx`):** WebGL `Three.js` 360° campus model with Day/Night lighting, animated campus shuttle, clickable building hotspots, Live Twin Telemetry overlay, parent building pins, and a cutaway 3-sharing 3D hostel room with working fan & light toggles.
   - **CAP Cutoff & Waiver Eligibility Checker (`EligibilityCheckerModal.jsx`):** Classifies branches as `Safe` / `Target` / `Stretch` from MHT-CET %ile and recommends the best Maharashtra FRA/MahaDBT waiver with one-click transfer into the Cost Calculator.
   - **4-Year Cost Calculator (`CostCalculatorModal.jsx`) & Hostel/Commute Compare (`CompareModal.jsx`):** Itemized 4-year net fee calculation and 3-way side-by-side living comparison.
   - **Parent Admission Dossier (`ParentDossierModal.jsx`) & Command Center (`ParentCommandCenterModal.jsx`):** Shortlist summary, printable PDF view (`window.print()`), JSON backup Export/Import, post-admission attendance/CGPA/DSA readiness tracker, Silent Guardian alert toggles, and a sealed **2030 Graduation Letter** time-capsule.

---

## 4. Approach & Architecture

- **Zero-Backend Deterministic Architecture:** All business logic—FRA fee math (`calculatorUtils.js`), 5-stage timeline & anxiety modeling (`simulatorEngine.js`), receipt red-flag auditing (`truthEngine.js`), immutable nested thread updates (`reviewUtils.js`), and multi-language resolution (`i18n.js`)—is isolated in pure, unit-tested ES modules under `src/utils/`.
- **Resilient Client Persistence (`storage.js`):** Uses versioned `localStorage` keys (`STORAGE_SCHEMA_VERSION = 3`) wrapped with an in-memory `Map` fallback and a top-level React `ErrorBoundary` so the app never crashes even in restricted browser environments or standalone HTML mode.
- **Asset & Deployment Optimization:** Bundles 20 real campus/hostel/lab/placement images locally in `src/assets/` with Vite, keeping the source repository well under the **10 MB** hackathon limit while supporting both standard static hosting (`npm run build` -> `dist/`) and portable single-file builds (`npm run build:html` -> `dist-single/`).

---

## 5. Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **UI Framework** | React 19 + Vite 6 | Fast component-driven SPA & optimized production bundling |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) | Responsive 3-column layout, print styles & Midnight Dark theme |
| **3D Visualization** | Three.js (`OrbitControls` + WebGL) | Interactive 3D Campus Twin & 3D Hostel Room cutaway |
| **Icons** | `lucide-react` | Crisp UI iconography across navigation, badges & modals |
| **Testing** | Node.js built-in test runner (`node:test`) | Deterministic unit tests for fees, CAP odds, simulator, receipt audit, storage & i18n |
| **Portable Build** | `vite-plugin-singlefile` | Optional self-contained single-HTML build |

---

## 6. Project Structure

```text
├── index.html                          # App entry HTML & Google Fonts (Inter, Plus Jakarta Sans, Noto Sans Devanagari)
├── campuspulse.html                    # Pre-built standalone offline single-file HTML bundle
├── package.json                        # Scripts (dev, build, build:html, preview) & dependencies
├── vite.config.js                      # Standard Vite + React + Tailwind v4 build config
├── vite.singlefile.config.js           # Single-file HTML bundle config (outputs to dist-single/)
├── tests/
│   └── appUtils.test.js                # 7 deterministic unit tests for utils & engines
└── src/
    ├── main.jsx                        # React 19 root wrapped in ErrorBoundary
    ├── index.css                       # Tailwind v4 import, Midnight Dark rules & ticker animation
    ├── App.jsx                         # Main orchestration, state persistence & 3-column layout
    ├── assets/                         # 20 verified NMIET campus, hostel, lab & placement JPGs
    ├── data/
    │   └── artifactsData.js            # 7 structured campus artifacts, weekly mess menu, bus timings & reviews
    ├── utils/
    │   ├── calculatorUtils.js          # FRA fee math, living options & MHT-CET eligibility evaluator
    │   ├── simulatorEngine.js          # 5-stage 4-Yr Time-Machine, anxiety score & 3 parallel universes
    │   ├── truthEngine.js              # Official vs Student vs Parent truth data & receipt red-flag parser
    │   ├── reviewUtils.js              # Immutable nested comment counter, reply insertion & trending collector
    │   ├── storage.js                  # Safe localStorage wrapper + in-memory fallback + JSON export/import
    │   └── i18n.js                     # English / Marathi / Hindi UI strings & artifact localization
    └── components/
        ├── Navbar.jsx                  # Sticky header, search, language switcher, dark mode & modal triggers
        ├── LeftSidebar.jsx             # Feed switcher, 7 artifact channels & Parent Decision Suite
        ├── RightSidebar.jsx            # Institute card, ROI widget, readiness checklist & trending reviews
        ├── RoiPaybackWidget.jsx        # Interactive placement CTC vs 4-year fee payback slider
        ├── ArtifactFeedCard.jsx        # Reddit-style feed card with vote rail, truth badge & photo preview
        ├── ArtifactDetailView.jsx      # Gallery lightbox, fee tables, mess menu, bus schedule & parent notes
        ├── ReviewSection.jsx           # Review/question composer, sort/role filters & in-thread search
        ├── ReviewThread.jsx            # Recursive collapsible nested review & reply thread
        ├── ParentTimeMachineModal.jsx  # 4-Year Time-Machine & Parallel Universes simulator UI
        ├── TruthLayerModal.jsx         # 3-source Truth Matrix & Hidden Cost Detector receipt auditor
        ├── Campus3DExplorerModal.jsx   # Three.js 3D Campus Twin, Live Telemetry, pins & 3D Hostel Room
        ├── ParentCommandCenterModal.jsx# Post-admission console, Silent Guardian & 2030 Graduation Letter
        ├── CostCalculatorModal.jsx     # 4-Year Cost & FRA Scholarship Estimator modal
        ├── EligibilityCheckerModal.jsx # MHT-CET branch odds & fee waiver eligibility modal
        ├── CompareModal.jsx            # 3-way Hostel & Commute comparison matrix
        ├── ParentDossierModal.jsx      # Saved shortlist, notes, print PDF & JSON backup manager
        ├── AskQuickModal.jsx           # Quick parent question / student review modal
        ├── ErrorBoundary.jsx           # Graceful crash recovery with local cache reset
        └── Toast.jsx                   # Auto-dismissing action feedback toast
```

---

## 7. Assumptions & Data Attribution

1. **Institutional Reference Data:** Building/facility photos, FRA fee slabs (`₹1,37,000` OPEN / `₹77,435` OBC/EBC/EWS Boys / `₹17,870` Girls EBC/TFWS/SC/ST), hostel tariffs (`₹1,14,000` Old / `₹1,26,000` New incl. ₹55,000 compulsory mess), placement counts (`2022–25`), and contact helplines reflect **PCET's NMIET, Talegaon Dabhade (DTE Code: 6310)** sourced from `https://www.nmiet.edu.in/`.
2. **Illustrative Community & Telemetry Data:** Pre-seeded student/parent Q&A threads, Truth Layer vote counts, and the 3D Live Campus Twin bed-vacancy feed are representative/simulated demonstrations; user-posted reviews, votes, notes, and building pins persist locally in the browser.
3. **Simulation & Cutoff Estimates:** CAP closing percentiles (`PROGRAMS`), allotment probabilities, miscellaneous annual expenses (`₹12k–₹18k/yr`), private city PG benchmarks, and Year +1 net savings rates (`~48%`) in `simulatorEngine.js` are planning heuristics for family budgeting—not official CET Cell guarantees.
4. **Client-Side Storage:** All user state lives in browser `localStorage` (with in-memory fallback and JSON Export/Import backup) so no external database or API keys are required.
5. **Receipt Parser Scope:** The Hidden Cost Detector (`analyzeFeeReceiptText`) parses pasted text and plain-text files (`.txt`, `.csv`, `.md`, or text-extractable `.pdf`); scanned image-only or compressed binary PDFs should be copied as text before pasting.

---

## 8. Local Setup, Testing & Build

> **Windows PowerShell note:** If `npm` is blocked by PowerShell script execution policy, use `npm.cmd` instead.

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run unit tests (7/7 tests in tests/appUtils.test.js)
node --test tests/appUtils.test.js

# 4. Build production bundle (outputs to dist/)
npm run build

# 5. Preview production build locally
npm run preview

# 6. Optional: Build standalone single-file HTML (outputs to dist-single/)
npm run build:html
```

---

## 9. Submission & Deployment Checklist

- **Single Branch (`main`) & Public Repo (< 10 MB):** Ensure generated folders (`dist/`, `dist-single/`) and `node_modules/` are excluded via `.gitignore`. With `campuspulse.html` included, the repository is ~5.8 MB (under the 10 MB limit).
- **Static Hosting (Vercel / Netlify):**
  - **Build Command:** `npm run build`
  - **Output Directory:** `dist`
- Once deployed, update the **Live Deployed Link** and **Public GitHub Repository** fields at the top of this `README.md` before final submission.
