# ============================================
# SCRIPT DE CRÉATION DE L'ARCHITECTURE CSS
# VehicleManagement - Expert Design
# ============================================

Write-Host "🚀 Création de l'architecture CSS..." -ForegroundColor Cyan
Write-Host ""

# --- Variables ---
$projectRoot = "C:\Users\Ultra Tech\Desktop\projets react\vehiculmanagement"
$stylesPath = "$projectRoot\src\styles"

# --- Créer la structure des dossiers ---
Write-Host "📁 Création des dossiers..." -ForegroundColor Yellow

$folders = @(
    "$stylesPath\base",
    "$stylesPath\components",
    "$stylesPath\layouts",
    "$stylesPath\themes",
    "$stylesPath\animations"
)

foreach ($folder in $folders) {
    if (!(Test-Path $folder)) {
        New-Item -ItemType Directory -Path $folder -Force | Out-Null
        Write-Host "  ✓ $folder" -ForegroundColor Green
    } else {
        Write-Host "  ⚠️ $folder existe déjà" -ForegroundColor Yellow
    }
}

Write-Host ""

# --- FONCTION: Créer un fichier avec contenu ---
function Create-File {
    param(
        [string]$Path,
        [string]$Content
    )
    
    if (!(Test-Path $Path)) {
        $Content | Out-File -FilePath $Path -Encoding UTF8
        Write-Host "  ✓ $Path" -ForegroundColor Green
    } else {
        Write-Host "  ⚠️ $Path existe déjà" -ForegroundColor Yellow
    }
}

# ============================================
# 1. BASE - RESET.CSS
# ============================================

Write-Host "📄 Création des fichiers BASE..." -ForegroundColor Yellow

$resetContent = @'
/* ============================================
   RESET CSS - MODERN NORMALIZE
   ============================================ */

*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  min-height: 100vh;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
  line-height: 1.5;
  text-rendering: optimizeLegibility;
}

img,
picture,
video,
canvas,
svg {
  display: block;
  max-width: 100%;
}

input,
button,
textarea,
select {
  font: inherit;
}

p,
h1,
h2,
h3,
h4,
h5,
h6 {
  overflow-wrap: break-word;
}

a {
  text-decoration: none;
  color: inherit;
}

ul,
ol {
  list-style: none;
}

button {
  background: none;
  border: none;
  cursor: pointer;
}

:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}

::selection {
  background: #2563eb;
  color: white;
}
'@

Create-File -Path "$stylesPath\base\reset.css" -Content $resetContent

# --- VARIABLES.CSS ---
$variablesContent = @'
/* ============================================
   VARIABLES CSS - DESIGN SYSTEM
   ============================================ */

:root {
  /* Couleurs primaires */
  --primary-50: #eff6ff;
  --primary-100: #dbeafe;
  --primary-200: #bfdbfe;
  --primary-300: #93c5fd;
  --primary-400: #60a5fa;
  --primary-500: #3b82f6;
  --primary-600: #2563eb;
  --primary-700: #1d4ed8;
  --primary-800: #1e40af;
  --primary-900: #1e3a8a;
  
  /* Couleurs neutres */
  --neutral-50: #fafafa;
  --neutral-100: #f5f5f5;
  --neutral-200: #e5e5e5;
  --neutral-300: #d4d4d4;
  --neutral-400: #a3a3a3;
  --neutral-500: #737373;
  --neutral-600: #525252;
  --neutral-700: #404040;
  --neutral-800: #262626;
  --neutral-900: #171717;
  
  /* Couleurs sémantiques */
  --success: #22c55e;
  --warning: #f59e0b;
  --danger: #ef4444;
  --info: #3b82f6;
  
  /* Typographie */
  --font-family: "Inter", system-ui, -apple-system, sans-serif;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;
  --font-size-4xl: 2.25rem;
  --font-size-5xl: 3rem;
  
  /* Espacements */
  --spacing-0: 0;
  --spacing-1: 0.25rem;
  --spacing-2: 0.5rem;
  --spacing-3: 0.75rem;
  --spacing-4: 1rem;
  --spacing-5: 1.25rem;
  --spacing-6: 1.5rem;
  --spacing-8: 2rem;
  --spacing-10: 2.5rem;
  --spacing-12: 3rem;
  --spacing-16: 4rem;
  --spacing-20: 5rem;
  --spacing-24: 6rem;
  
  /* Rayons */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-2xl: 1.5rem;
  --radius-full: 9999px;
  
  /* Ombres */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1);
  --shadow-2xl: 0 25px 50px rgba(0, 0, 0, 0.15);
  
  /* Transitions */
  --transition-fast: 150ms;
  --transition-base: 250ms;
  --transition-slow: 350ms;
  
  /* Breakpoints */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
  
  /* Z-index */
  --z-dropdown: 1000;
  --z-sticky: 1020;
  --z-fixed: 1030;
  --z-modal-backdrop: 1040;
  --z-modal: 1050;
  --z-popover: 1060;
  --z-tooltip: 1070;
  --z-toast: 1080;
}
'@

Create-File -Path "$stylesPath\base\variables.css" -Content $variablesContent

# --- TYPOGRAPHY.CSS ---
$typographyContent = @'
/* ============================================
   TYPOGRAPHIE - DESIGN SYSTEM
   ============================================ */

body {
  font-family: var(--font-family);
  font-size: var(--font-size-base);
  line-height: 1.6;
  color: var(--text-primary);
}

h1, .h1 {
  font-size: var(--font-size-4xl);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

h2, .h2 {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.015em;
}

h3, .h3 {
  font-size: var(--font-size-2xl);
  font-weight: 600;
  line-height: 1.3;
}

h4, .h4 {
  font-size: var(--font-size-xl);
  font-weight: 600;
  line-height: 1.35;
}

h5, .h5 {
  font-size: var(--font-size-lg);
  font-weight: 600;
  line-height: 1.4;
}

h6, .h6 {
  font-size: var(--font-size-base);
  font-weight: 600;
  line-height: 1.45;
}

p {
  margin-bottom: var(--spacing-4);
}

p:last-child {
  margin-bottom: 0;
}

.text-xs { font-size: var(--font-size-xs); }
.text-sm { font-size: var(--font-size-sm); }
.text-base { font-size: var(--font-size-base); }
.text-lg { font-size: var(--font-size-lg); }
.text-xl { font-size: var(--font-size-xl); }
.text-2xl { font-size: var(--font-size-2xl); }
.text-3xl { font-size: var(--font-size-3xl); }
.text-4xl { font-size: var(--font-size-4xl); }
.text-5xl { font-size: var(--font-size-5xl); }

.font-light { font-weight: 300; }
.font-normal { font-weight: 400; }
.font-medium { font-weight: 500; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }
.font-extrabold { font-weight: 800; }

.text-center { text-align: center; }
.text-left { text-align: left; }
.text-right { text-align: right; }
.text-justify { text-align: justify; }

.text-uppercase { text-transform: uppercase; }
.text-lowercase { text-transform: lowercase; }
.text-capitalize { text-transform: capitalize; }

.text-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.text-wrap {
  overflow-wrap: break-word;
  word-wrap: break-word;
}

a {
  color: var(--primary-600);
  text-decoration: none;
  transition: color var(--transition-fast);
}

a:hover {
  color: var(--primary-700);
}

ul, ol {
  padding-left: var(--spacing-6);
}

ul {
  list-style-type: disc;
}

ol {
  list-style-type: decimal;
}

code, pre {
  font-family: "Fira Code", "Consolas", monospace;
  font-size: 0.9em;
}

code {
  padding: 0.1rem 0.3rem;
  border-radius: var(--radius-sm);
  background: var(--bg-secondary);
}

pre {
  padding: var(--spacing-4);
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  overflow-x: auto;
}
'@

Create-File -Path "$stylesPath\base\typography.css" -Content $typographyContent

# --- UTILITIES.CSS ---
$utilitiesContent = @'
/* ============================================
   UTILITAIRES - CLASSES REUTILISABLES
   ============================================ */

.d-block { display: block; }
.d-inline { display: inline; }
.d-inline-block { display: inline-block; }
.d-flex { display: flex; }
.d-grid { display: grid; }
.d-none { display: none; }
.d-hidden { visibility: hidden; }

.flex-row { flex-direction: row; }
.flex-column { flex-direction: column; }
.flex-wrap { flex-wrap: wrap; }
.flex-nowrap { flex-wrap: nowrap; }

.justify-start { justify-content: flex-start; }
.justify-center { justify-content: center; }
.justify-end { justify-content: flex-end; }
.justify-between { justify-content: space-between; }
.justify-around { justify-content: space-around; }
.justify-evenly { justify-content: space-evenly; }

.items-start { align-items: flex-start; }
.items-center { align-items: center; }
.items-end { align-items: flex-end; }
.items-stretch { align-items: stretch; }

.gap-1 { gap: var(--spacing-1); }
.gap-2 { gap: var(--spacing-2); }
.gap-3 { gap: var(--spacing-3); }
.gap-4 { gap: var(--spacing-4); }
.gap-6 { gap: var(--spacing-6); }
.gap-8 { gap: var(--spacing-8); }

.grid-cols-1 { grid-template-columns: repeat(1, 1fr); }
.grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
.grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
.grid-cols-5 { grid-template-columns: repeat(5, 1fr); }

.m-0 { margin: 0; }
.m-1 { margin: var(--spacing-1); }
.m-2 { margin: var(--spacing-2); }
.m-3 { margin: var(--spacing-3); }
.m-4 { margin: var(--spacing-4); }
.m-6 { margin: var(--spacing-6); }
.m-8 { margin: var(--spacing-8); }

.mt-1 { margin-top: var(--spacing-1); }
.mt-2 { margin-top: var(--spacing-2); }
.mt-3 { margin-top: var(--spacing-3); }
.mt-4 { margin-top: var(--spacing-4); }
.mt-6 { margin-top: var(--spacing-6); }
.mt-8 { margin-top: var(--spacing-8); }
.mt-12 { margin-top: var(--spacing-12); }

.mb-1 { margin-bottom: var(--spacing-1); }
.mb-2 { margin-bottom: var(--spacing-2); }
.mb-3 { margin-bottom: var(--spacing-3); }
.mb-4 { margin-bottom: var(--spacing-4); }
.mb-6 { margin-bottom: var(--spacing-6); }
.mb-8 { margin-bottom: var(--spacing-8); }
.mb-12 { margin-bottom: var(--spacing-12); }

.mx-auto { margin-left: auto; margin-right: auto; }
.my-auto { margin-top: auto; margin-bottom: auto; }

.p-0 { padding: 0; }
.p-1 { padding: var(--spacing-1); }
.p-2 { padding: var(--spacing-2); }
.p-3 { padding: var(--spacing-3); }
.p-4 { padding: var(--spacing-4); }
.p-6 { padding: var(--spacing-6); }
.p-8 { padding: var(--spacing-8); }

.px-2 { padding-left: var(--spacing-2); padding-right: var(--spacing-2); }
.px-4 { padding-left: var(--spacing-4); padding-right: var(--spacing-4); }
.px-6 { padding-left: var(--spacing-6); padding-right: var(--spacing-6); }
.px-8 { padding-left: var(--spacing-8); padding-right: var(--spacing-8); }

.py-2 { padding-top: var(--spacing-2); padding-bottom: var(--spacing-2); }
.py-4 { padding-top: var(--spacing-4); padding-bottom: var(--spacing-4); }
.py-6 { padding-top: var(--spacing-6); padding-bottom: var(--spacing-6); }
.py-8 { padding-top: var(--spacing-8); padding-bottom: var(--spacing-8); }

.w-full { width: 100%; }
.w-auto { width: auto; }
.w-screen { width: 100vw; }
.w-1-2 { width: 50%; }
.w-1-3 { width: 33.333333%; }
.w-2-3 { width: 66.666667%; }
.w-1-4 { width: 25%; }
.w-3-4 { width: 75%; }

.h-full { height: 100%; }
.h-auto { height: auto; }
.h-screen { height: 100vh; }

.relative { position: relative; }
.absolute { position: absolute; }
.fixed { position: fixed; }
.sticky { position: sticky; }

.top-0 { top: 0; }
.right-0 { right: 0; }
.bottom-0 { bottom: 0; }
.left-0 { left: 0; }

.z-10 { z-index: 10; }
.z-20 { z-index: 20; }
.z-30 { z-index: 30; }
.z-40 { z-index: 40; }
.z-50 { z-index: 50; }
.z-auto { z-index: auto; }

.border { border: 1px solid var(--border-color); }
.border-t { border-top: 1px solid var(--border-color); }
.border-r { border-right: 1px solid var(--border-color); }
.border-b { border-bottom: 1px solid var(--border-color); }
.border-l { border-left: 1px solid var(--border-color); }
.border-none { border: none; }

.rounded { border-radius: var(--radius-md); }
.rounded-sm { border-radius: var(--radius-sm); }
.rounded-lg { border-radius: var(--radius-lg); }
.rounded-xl { border-radius: var(--radius-xl); }
.rounded-full { border-radius: var(--radius-full); }

.bg-primary { background: var(--primary-600); }
.bg-secondary { background: var(--bg-secondary); }
.bg-card { background: var(--bg-card); }
.bg-transparent { background: transparent; }

.text-primary { color: var(--primary-600); }
.text-secondary { color: var(--text-secondary); }
.text-success { color: var(--success); }
.text-warning { color: var(--warning); }
.text-danger { color: var(--danger); }
.text-white { color: white; }
.text-black { color: black; }

.overflow-hidden { overflow: hidden; }
.overflow-auto { overflow: auto; }
.overflow-scroll { overflow: scroll; }
.overflow-visible { overflow: visible; }

.cursor-pointer { cursor: pointer; }
.cursor-default { cursor: default; }
.cursor-not-allowed { cursor: not-allowed; }

.select-none { user-select: none; }
.select-text { user-select: text; }
.select-all { user-select: all; }
'@

Create-File -Path "$stylesPath\base\utilities.css" -Content $utilitiesContent

# ============================================
# 2. COMPONENTS
# ============================================

Write-Host "📄 Création des fichiers COMPONENTS..." -ForegroundColor Yellow

# --- BUTTONS.CSS ---
$buttonsContent = @'
/* ============================================
   BOUTONS - DESIGN SYSTEM
   ============================================ */

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  padding: var(--spacing-3) var(--spacing-6);
  border-radius: var(--radius-md);
  font-weight: 600;
  font-size: var(--font-size-sm);
  line-height: 1;
  transition: all var(--transition-fast);
  cursor: pointer;
  border: none;
  text-decoration: none;
  white-space: nowrap;
  user-select: none;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

.btn-primary {
  background: var(--primary-600);
  color: white;
}

.btn-primary:hover {
  background: var(--primary-700);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
}

.btn-secondary {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.btn-secondary:hover {
  background: var(--bg-hover);
  transform: translateY(-1px);
}

.btn-outline {
  background: transparent;
  color: var(--primary-600);
  border: 2px solid var(--primary-600);
}

.btn-outline:hover {
  background: var(--primary-600);
  color: white;
  transform: translateY(-1px);
}

.btn-success {
  background: var(--success);
  color: white;
}

.btn-success:hover {
  background: #16a34a;
  transform: translateY(-1px);
}

.btn-danger {
  background: var(--danger);
  color: white;
}

.btn-danger:hover {
  background: #dc2626;
  transform: translateY(-1px);
}

.btn-warning {
  background: var(--warning);
  color: white;
}

.btn-warning:hover {
  background: #d97706;
  transform: translateY(-1px);
}

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
}

.btn-ghost:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.btn-sm {
  padding: var(--spacing-2) var(--spacing-4);
  font-size: var(--font-size-xs);
}

.btn-lg {
  padding: var(--spacing-4) var(--spacing-8);
  font-size: var(--font-size-base);
}

.btn-xl {
  padding: var(--spacing-5) var(--spacing-10);
  font-size: var(--font-size-lg);
}

.btn-block {
  width: 100%;
  justify-content: center;
}

.btn-icon {
  padding: var(--spacing-3);
  width: 2.75rem;
  height: 2.75rem;
  border-radius: var(--radius-full);
}

.btn-icon.btn-sm {
  width: 2.25rem;
  height: 2.25rem;
  padding: var(--spacing-2);
}

.btn-icon.btn-lg {
  width: 3.25rem;
  height: 3.25rem;
  padding: var(--spacing-4);
}

.btn-loading {
  position: relative;
  color: transparent;
}

.btn-loading::after {
  content: "";
  position: absolute;
  width: 1.25rem;
  height: 1.25rem;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: var(--radius-full);
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.btn-group {
  display: inline-flex;
  gap: 0;
}

.btn-group .btn:not(:first-child) {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

.btn-group .btn:not(:last-child) {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-right: none;
}
'@

Create-File -Path "$stylesPath\components\buttons.css" -Content $buttonsContent

# --- CARDS.CSS ---
$cardsContent = @'
/* ============================================
   CARTES - DESIGN SYSTEM
   ============================================ */

.card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-base);
  overflow: hidden;
}

.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.card-header {
  padding: var(--spacing-4) var(--spacing-6);
  border-bottom: 1px solid var(--border-color);
}

.card-body {
  padding: var(--spacing-6);
}

.card-footer {
  padding: var(--spacing-4) var(--spacing-6);
  border-top: 1px solid var(--border-color);
  background: var(--bg-secondary);
}

.card-title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-primary);
}

.card-subtitle {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin-top: var(--spacing-1);
}

.card-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.card-hover {
  transition: all var(--transition-base);
}

.card-hover:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.card-clickable {
  cursor: pointer;
}

.card-glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.dark .card-glass {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.05);
}
'@

Create-File -Path "$stylesPath\components\cards.css" -Content $cardsContent

# --- FORMS.CSS ---
$formsContent = @'
/* ============================================
   FORMULAIRES - DESIGN SYSTEM
   ============================================ */

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-4);
}

.form-label {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--text-secondary);
}

.form-input {
  padding: var(--spacing-3) var(--spacing-4);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-input);
  color: var(--text-primary);
  transition: all var(--transition-fast);
  width: 100%;
  font-size: var(--font-size-base);
}

.form-input:focus {
  outline: none;
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.form-input-error {
  border-color: var(--danger);
}

.form-input-error:focus {
  border-color: var(--danger);
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.form-error {
  color: var(--danger);
  font-size: var(--font-size-sm);
  margin-top: var(--spacing-1);
}

.form-help {
  color: var(--text-muted);
  font-size: var(--font-size-sm);
  margin-top: var(--spacing-1);
}

.form-select {
  appearance: none;
  padding-right: var(--spacing-8);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E");
  background-position: right var(--spacing-3) center;
  background-repeat: no-repeat;
  background-size: 1.5em 1.5em;
}

.form-textarea {
  min-height: 120px;
  resize: vertical;
}

.form-checkbox {
  width: 1.25rem;
  height: 1.25rem;
  accent-color: var(--primary-600);
  cursor: pointer;
}

.form-radio {
  width: 1.25rem;
  height: 1.25rem;
  accent-color: var(--primary-600);
  cursor: pointer;
}

.form-inline {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-4);
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}
'@

Create-File -Path "$stylesPath\components\forms.css" -Content $formsContent

# --- MODALS.CSS ---
$modalsContent = @'
/* ============================================
   MODALES - DESIGN SYSTEM
   ============================================ */

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: var(--z-modal-backdrop);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: modalFadeIn 0.2s ease-out;
}

@keyframes modalFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal {
  background: var(--bg-card);
  border-radius: var(--radius-xl);
  max-width: 600px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: var(--shadow-2xl);
  animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
  from {
    transform: translateY(20px) scale(0.95);
    opacity: 0;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

.modal-header {
  padding: var(--spacing-4) var(--spacing-6);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
}

.modal-close {
  padding: var(--spacing-2);
  border-radius: var(--radius-full);
  transition: all var(--transition-fast);
  color: var(--text-secondary);
}

.modal-close:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.modal-body {
  padding: var(--spacing-6);
}

.modal-footer {
  padding: var(--spacing-4) var(--spacing-6);
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-3);
}

.modal-sm { max-width: 400px; }
.modal-lg { max-width: 800px; }
.modal-xl { max-width: 1000px; }
.modal-full {
  max-width: 95vw;
  max-height: 95vh;
}
'@

Create-File -Path "$stylesPath\components\modals.css" -Content $modalsContent

# --- TABLES.CSS ---
$tablesContent = @'
/* ============================================
   TABLEAUX - DESIGN SYSTEM
   ============================================ */

.table-container {
  overflow-x: auto;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--font-size-sm);
}

.table th {
  padding: var(--spacing-3) var(--spacing-4);
  text-align: left;
  font-weight: 600;
  color: var(--text-secondary);
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  white-space: nowrap;
}

.table td {
  padding: var(--spacing-3) var(--spacing-4);
  border-bottom: 1px solid var(--border-color);
}

.table tr:last-child td {
  border-bottom: none;
}

.table tbody tr:hover {
  background: var(--bg-hover);
}

.table-striped tbody tr:nth-child(even) {
  background: var(--bg-secondary);
}

.table-striped tbody tr:nth-child(even):hover {
  background: var(--bg-hover);
}

.table-bordered {
  border: 1px solid var(--border-color);
}

.table-bordered th,
.table-bordered td {
  border: 1px solid var(--border-color);
}

.table-hover tbody tr {
  transition: background var(--transition-fast);
}

.table-hover tbody tr:hover {
  background: var(--bg-hover);
}

.table-responsive {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.table-empty {
  text-align: center;
  padding: var(--spacing-8);
  color: var(--text-muted);
}

.table-actions {
  display: flex;
  gap: var(--spacing-2);
}
'@

Create-File -Path "$stylesPath\components\tables.css" -Content $tablesContent

# ============================================
# 3. LAYOUTS
# ============================================

Write-Host "📄 Création des fichiers LAYOUTS..." -ForegroundColor Yellow

# --- CONTAINER.CSS ---
$containerContent = @'
/* ============================================
   CONTENEURS - DESIGN SYSTEM
   ============================================ */

.container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--spacing-4);
  padding-right: var(--spacing-4);
}

.container-sm { max-width: 640px; }
.container-md { max-width: 768px; }
.container-lg { max-width: 1024px; }
.container-xl { max-width: 1280px; }
.container-2xl { max-width: 1536px; }
.container-full { max-width: 100%; }

.container-fluid {
  width: 100%;
  padding-left: var(--spacing-4);
  padding-right: var(--spacing-4);
}

.container-center {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}

@media (min-width: 640px) {
  .container {
    padding-left: var(--spacing-6);
    padding-right: var(--spacing-6);
  }
}

@media (min-width: 1024px) {
  .container {
    padding-left: var(--spacing-8);
    padding-right: var(--spacing-8);
  }
}
'@

Create-File -Path "$stylesPath\layouts\container.css" -Content $containerContent

# --- GRID.CSS ---
$gridContent = @'
/* ============================================
   GRILLE - DESIGN SYSTEM
   ============================================ */

.grid {
  display: grid;
  gap: var(--spacing-4);
}

.grid-cols-1 { grid-template-columns: repeat(1, 1fr); }
.grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
.grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
.grid-cols-5 { grid-template-columns: repeat(5, 1fr); }
.grid-cols-6 { grid-template-columns: repeat(6, 1fr); }
.grid-cols-12 { grid-template-columns: repeat(12, 1fr); }

.col-span-1 { grid-column: span 1; }
.col-span-2 { grid-column: span 2; }
.col-span-3 { grid-column: span 3; }
.col-span-4 { grid-column: span 4; }
.col-span-5 { grid-column: span 5; }
.col-span-6 { grid-column: span 6; }
.col-span-12 { grid-column: span 12; }

.gap-0 { gap: 0; }
.gap-1 { gap: var(--spacing-1); }
.gap-2 { gap: var(--spacing-2); }
.gap-3 { gap: var(--spacing-3); }
.gap-4 { gap: var(--spacing-4); }
.gap-6 { gap: var(--spacing-6); }
.gap-8 { gap: var(--spacing-8); }

@media (max-width: 640px) {
  .grid-cols-2, .grid-cols-3, .grid-cols-4, .grid-cols-5, .grid-cols-6 {
    grid-template-columns: repeat(1, 1fr);
  }
}

@media (min-width: 641px) and (max-width: 768px) {
  .grid-cols-3, .grid-cols-4, .grid-cols-5, .grid-cols-6 {
    grid-template-columns: repeat(2, 1fr);
  }
}
'@

Create-File -Path "$stylesPath\layouts\grid.css" -Content $gridContent

# --- SPACING.CSS ---
$spacingContent = @'
/* ============================================
   ESPACEMENTS - DESIGN SYSTEM
   ============================================ */

.section {
  padding-top: var(--spacing-8);
  padding-bottom: var(--spacing-8);
}

.section-sm {
  padding-top: var(--spacing-4);
  padding-bottom: var(--spacing-4);
}

.section-lg {
  padding-top: var(--spacing-16);
  padding-bottom: var(--spacing-16);
}

.section-xl {
  padding-top: var(--spacing-20);
  padding-bottom: var(--spacing-20);
}

.space-y-1 > * + * { margin-top: var(--spacing-1); }
.space-y-2 > * + * { margin-top: var(--spacing-2); }
.space-y-3 > * + * { margin-top: var(--spacing-3); }
.space-y-4 > * + * { margin-top: var(--spacing-4); }
.space-y-6 > * + * { margin-top: var(--spacing-6); }
.space-y-8 > * + * { margin-top: var(--spacing-8); }

.space-x-1 > * + * { margin-left: var(--spacing-1); }
.space-x-2 > * + * { margin-left: var(--spacing-2); }
.space-x-3 > * + * { margin-left: var(--spacing-3); }
.space-x-4 > * + * { margin-left: var(--spacing-4); }
.space-x-6 > * + * { margin-left: var(--spacing-6); }
.space-x-8 > * + * { margin-left: var(--spacing-8); }
'@

Create-File -Path "$stylesPath\layouts\spacing.css" -Content $spacingContent

# ============================================
# 4. THEMES
# ============================================

Write-Host "📄 Création des fichiers THEMES..." -ForegroundColor Yellow

# --- LIGHT.CSS ---
$lightContent = @'
/* ============================================
   THEME CLAIR
   ============================================ */

.light {
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-card: #ffffff;
  --bg-input: #ffffff;
  --bg-hover: #f1f5f9;
  
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #94a3b8;
  
  --border-color: #e2e8f0;
  --shadow-color: rgba(0, 0, 0, 0.05);
  
  --scrollbar-track: #f1f5f9;
  --scrollbar-thumb: #cbd5e1;
}
'@

Create-File -Path "$stylesPath\themes\light.css" -Content $lightContent

# --- DARK.CSS ---
$darkContent = @'
/* ============================================
   THEME SOMBRE
   ============================================ */

.dark {
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --bg-card: #1e293b;
  --bg-input: #1e293b;
  --bg-hover: #334155;
  
  --text-primary: #f8fafc;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  
  --border-color: #334155;
  --shadow-color: rgba(0, 0, 0, 0.3);
  
  --scrollbar-track: #1e293b;
  --scrollbar-thumb: #475569;
}

.dark ::-webkit-scrollbar-track {
  background: var(--scrollbar-track);
}

.dark ::-webkit-scrollbar-thumb {
  background: var(--scrollbar-thumb);
}

.dark ::-webkit-scrollbar-thumb:hover {
  background: #64748b;
}
'@

Create-File -Path "$stylesPath\themes\dark.css" -Content $darkContent

# ============================================
# 5. ANIMATIONS
# ============================================

Write-Host "📄 Création des fichiers ANIMATIONS..." -ForegroundColor Yellow

# --- TRANSITIONS.CSS ---
$transitionsContent = @'
/* ============================================
   TRANSITIONS - DESIGN SYSTEM
   ============================================ */

.transition {
  transition: all var(--transition-base);
}

.transition-fast {
  transition: all var(--transition-fast);
}

.transition-slow {
  transition: all var(--transition-slow);
}

.transition-colors {
  transition: background-color var(--transition-base), color var(--transition-base), border-color var(--transition-base);
}

.transition-transform {
  transition: transform var(--transition-base);
}

.transition-opacity {
  transition: opacity var(--transition-base);
}

.transition-shadow {
  transition: box-shadow var(--transition-base);
}

.hover-scale {
  transition: transform var(--transition-fast);
}

.hover-scale:hover {
  transform: scale(1.05);
}

.hover-lift {
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.hover-glow {
  transition: box-shadow var(--transition-fast);
}

.hover-glow:hover {
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
}
'@

Create-File -Path "$stylesPath\animations\transitions.css" -Content $transitionsContent

# --- KEYFRAMES.CSS ---
$keyframesContent = @'
/* ============================================
   KEYFRAMES - ANIMATIONS
   ============================================ */

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideIn {
  from { transform: translateX(-20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes slideInRight {
  from { transform: translateX(20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes scaleIn {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
'@

Create-File -Path "$stylesPath\animations\keyframes.css" -Content $keyframesContent

# --- EFFECTS.CSS ---
$effectsContent = @'
/* ============================================
   EFFETS SPECIAUX
   ============================================ */

.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}

.animate-fade-in-down {
  animation: fadeInDown 0.3s ease-out;
}

.animate-fade-in-up {
  animation: fadeInUp 0.3s ease-out;
}

.animate-slide-in {
  animation: slideIn 0.3s ease-out;
}

.animate-slide-in-right {
  animation: slideInRight 0.3s ease-out;
}

.animate-scale-in {
  animation: scaleIn 0.3s ease-out;
}

.animate-pulse {
  animation: pulse 2s ease-in-out infinite;
}

.animate-spin {
  animation: spin 1s linear infinite;
}

.animate-bounce {
  animation: bounce 1s ease-in-out infinite;
}

.shimmer {
  background: linear-gradient(90deg, var(--bg-secondary) 25%, var(--bg-hover) 50%, var(--bg-secondary) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}

.glass-effect {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.dark .glass-effect {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.hover-glow {
  transition: box-shadow var(--transition-fast);
}

.hover-glow:hover {
  box-shadow: 0 0 30px rgba(59, 130, 246, 0.2);
}

.hover-scale {
  transition: transform var(--transition-fast);
}

.hover-scale:hover {
  transform: scale(1.02);
}

.hover-lift {
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.text-gradient {
  background: linear-gradient(135deg, var(--primary-600), var(--primary-800));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
'@

Create-File -Path "$stylesPath\animations\effects.css" -Content $effectsContent

# ============================================
# 6. MAIN.CSS
# ============================================

Write-Host "📄 Création du fichier MAIN.CSS..." -ForegroundColor Yellow

$mainContent = @'
/* ============================================
   MAIN CSS - POINT D'ENTREE
   ============================================ */

/* Base */
@import "./base/reset.css";
@import "./base/variables.css";
@import "./base/typography.css";
@import "./base/utilities.css";

/* Layouts */
@import "./layouts/container.css";
@import "./layouts/grid.css";
@import "./layouts/spacing.css";

/* Components */
@import "./components/buttons.css";
@import "./components/cards.css";
@import "./components/forms.css";
@import "./components/modals.css";
@import "./components/tables.css";

/* Themes */
@import "./themes/light.css";
@import "./themes/dark.css";

/* Animations */
@import "./animations/transitions.css";
@import "./animations/keyframes.css";
@import "./animations/effects.css";
'@

Create-File -Path "$stylesPath\main.css" -Content $mainContent

# ============================================
# 7. INDEX.CSS
# ============================================

Write-Host "📄 Mise a jour du fichier INDEX.CSS..." -ForegroundColor Yellow

$indexCssPath = "$projectRoot\src\index.css"
if (Test-Path $indexCssPath) {
    Copy-Item -Path $indexCssPath -Destination "$projectRoot\src\index.css.backup" -Force
    Write-Host "  💾 Sauvegarde de index.css dans index.css.backup" -ForegroundColor Cyan
}

$indexContent = @'
/* ============================================
   VEHICLEMANAGEMENT - STYLES PRINCIPAUX
   ============================================ */

/* 1. Importer les styles personnalises */
@import "./styles/main.css";

/* 2. Tailwind CSS */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* 3. Styles globaux */
body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: background-color 0.3s ease, color 0.3s ease;
}

/* 4. Container personnalise */
.container-custom {
  max-width: 1280px;
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--spacing-4);
  padding-right: var(--spacing-4);
}

@media (max-width: 640px) {
  .container-custom {
    padding-left: var(--spacing-3);
    padding-right: var(--spacing-3);
  }
}

/* 5. Animations globales */
.fade-enter {
  animation: fadeIn 0.3s ease-out;
}

.slide-enter {
  animation: slideIn 0.3s ease-out;
}

/* 6. Scrollbar personnalisee */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--scrollbar-track);
}

::-webkit-scrollbar-thumb {
  background: var(--scrollbar-thumb);
  border-radius: var(--radius-full);
}

::-webkit-scrollbar-thumb:hover {
  background: var(--primary-400);
}

/* 7. Selection */
::selection {
  background: var(--primary-600);
  color: white;
}
'@

Create-File -Path $indexCssPath -Content $indexContent

# ============================================
# RESUME FINAL
# ============================================

Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "✅ ARCHITECTURE CSS CREE AVEC SUCCES !" -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "📁 Structure creee dans :" -ForegroundColor Yellow
Write-Host "  src/styles/" -ForegroundColor White
Write-Host "  ├── main.css" -ForegroundColor Gray
Write-Host "  ├── base/" -ForegroundColor Gray
Write-Host "  │   ├── reset.css" -ForegroundColor Gray
Write-Host "  │   ├── variables.css" -ForegroundColor Gray
Write-Host "  │   ├── typography.css" -ForegroundColor Gray
Write-Host "  │   └── utilities.css" -ForegroundColor Gray
Write-Host "  ├── components/" -ForegroundColor Gray
Write-Host "  │   ├── buttons.css" -ForegroundColor Gray
Write-Host "  │   ├── cards.css" -ForegroundColor Gray
Write-Host "  │   ├── forms.css" -ForegroundColor Gray
Write-Host "  │   ├── modals.css" -ForegroundColor Gray
Write-Host "  │   └── tables.css" -ForegroundColor Gray
Write-Host "  ├── layouts/" -ForegroundColor Gray
Write-Host "  │   ├── container.css" -ForegroundColor Gray
Write-Host "  │   ├── grid.css" -ForegroundColor Gray
Write-Host "  │   └── spacing.css" -ForegroundColor Gray
Write-Host "  ├── themes/" -ForegroundColor Gray
Write-Host "  │   ├── light.css" -ForegroundColor Gray
Write-Host "  │   └── dark.css" -ForegroundColor Gray
Write-Host "  └── animations/" -ForegroundColor Gray
Write-Host "      ├── transitions.css" -ForegroundColor Gray
Write-Host "      ├── keyframes.css" -ForegroundColor Gray
Write-Host "      └── effects.css" -ForegroundColor Gray
Write-Host ""

Write-Host "📄 Fichier principal :" -ForegroundColor Yellow
Write-Host "  src/index.css (mis a jour)" -ForegroundColor White
Write-Host ""

Write-Host "🚀 Prochaines etapes :" -ForegroundColor Yellow
Write-Host "  1. Verifier que les imports sont corrects" -ForegroundColor White
Write-Host "  2. Redemarrer le serveur : npm run dev" -ForegroundColor White
Write-Host "  3. Tester les styles dans vos composants" -ForegroundColor White
Write-Host ""

Write-Host "✨ Fait ! Vous pouvez maintenant utiliser votre architecture CSS." -ForegroundColor Green
Write-Host ""

# Ouvrir le dossier dans l'explorateur
Start-Process explorer.exe $stylesPath