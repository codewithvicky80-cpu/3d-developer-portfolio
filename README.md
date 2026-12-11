# Code With Vicky — Futuristic 3D Developer Portfolio

A complete, responsive, futuristic 3D developer portfolio built using **only HTML5, CSS3, and Vanilla JavaScript**—with zero frameworks, zero build tools, and full compatibility with **GitHub Pages**.

---

## ✨ Key Features

- **Interactive 3D Hero Stage**: Mouse-tracked 3D perspective IDE card, orbiting depth rings, floating satellite metric cards, and parallax programming icons.
- **Animated Particle Network**: Hardware-friendly HTML5 Canvas particle system with pointer reactivity and automatic pause on background tabs or reduced motion.
- **3D Tilt Cards**: Real-time CSS 3D `rotateX`/`rotateY` perspective tilt and dynamic specular spotlight glare on project, avatar, skill, resume, and social cards.
- **Single-File Customization (`config.js`)**: Update your name, bio, skills, projects, experience timeline, resume link, contact email, and social links in one place.
- **10 Complete Sections**:
  1. Glassmorphism Navigation Bar (with scroll-spy, theme toggle, reduced-motion toggle, and mobile drawer)
  2. Hero Section (animated developer intro, typewriter role switcher, stat counters, 3D IDE card)
  3. About Me (3D avatar card, story, engineering pillars)
  4. Technical Skills (animated gradient progress bars + ecosystem pills)
  5. Featured Projects (category filter tabs, 3D tilt cards, interactive Case Study modal)
  6. Experience Timeline (animated glowing scroll beam + career milestones)
  7. Resume Download (direct PDF download + interactive CV Preview & Print modal)
  8. Contact (validated form, one-click email copy, `mailto:` fallback, optional Formspree support)
  9. Social Media Links Hub (3D interactive social cards)
  10. Footer (quick navigation, social icons, back-to-top, dynamic copyright)
- **Dark & Light Theme Toggle**: Saved automatically in `localStorage`.
- **Accessibility & Reduced Motion**: Semantic HTML5, keyboard-accessible modals, ARIA attributes, `prefers-reduced-motion` detection, plus a manual **3D FX / Reduced** toggle in the navbar.

---

## 📁 Project Structure

```text
3D Port Folio/
├── index.html                      # Semantic HTML5 structure (all 10 sections + modals)
├── style.css                       # Futuristic 3D CSS, dark/light themes, responsive layouts
├── script.js                       # 3D tilt engine, particles, scroll reveals, modals, form logic
├── config.js                       # Single configuration file for personal & project data
├── assets/
│   ├── favicon.svg                 # Custom vector favicon
│   ├── avatar-vicky.svg            # Futuristic developer avatar graphic
│   ├── Code_With_Vicky_Resume.pdf  # Placeholder downloadable PDF resume
│   └── project-*.svg               # Custom vector preview thumbnails for sample projects
└── README.md                       # Setup, customization & GitHub Pages deployment guide
```

---

## 🚀 Quick Start (Local Preview)

1. Download or clone this repository.
2. Open the folder in VS Code (or any editor).
3. Double-click `index.html` **or** run a local static server:
   - **VS Code Live Server**: Right-click `index.html` → **Open with Live Server**.
   - **Python**:
     ```bash
     python -m http.server 8080
     ```
     Then open `http://localhost:8080` in your browser.

---

## 🛠️ How to Customize in 5 Minutes

### 1. Edit `config.js`
Open `config.js` and replace the `[PLACEHOLDER]` values with your own details:
- **`brand` & `personal`**: Your brand name, full name, role titles, location, email, and avatar path.
- **`hero`**: Headline text, call-to-action buttons, stats, and the 3D code snippet.
- **`about`**: Your story paragraphs and three highlight pillars.
- **`skills`**: Skill categories, proficiency percentages (`0–100`), and technology badges.
- **`projects`**: Project titles, categories (`Full-Stack`, `3D Web`, `AI / Tools`, `Open Source`), metrics, tech tags, live demo URLs, and GitHub repo URLs.
- **`experience`**: Career timeline roles, companies, dates, and achievements.
- **`resume`**: Update `fileUrl` and `fileName` if you replace the PDF in `assets/`.
- **`socials`**: Your GitHub, YouTube, LinkedIn, X/Twitter, and Instagram links.

### 2. Replace Your Avatar, Project Images & Resume PDF
- Drop your photo or custom artwork into `assets/` and update `personal.avatarUrl` or each project's `image` path in `config.js`.
- Replace `assets/Code_With_Vicky_Resume.pdf` with your actual resume PDF (keep the same filename or update `resume.fileUrl` in `config.js`).

### 3. Enable Real Contact Form Submissions (Optional)
By default, the contact form validates inputs and works in static demo mode with a `mailto:` fallback. To receive submissions directly in your inbox without a backend:
1. Create a free form at [Formspree](https://formspree.io).
2. Paste your endpoint URL into `contact.formspreeEndpoint` in `config.js`:
   ```js
   contact: {
     formspreeEndpoint: "https://formspree.io/f/your-form-id",
   }
   ```

---

## 🌐 Deploy to GitHub Pages (Free)

1. Push this project folder to a GitHub repository (e.g. `my-3d-portfolio`).
2. Go to **Repository → Settings → Pages**.
3. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` (and `/ (root)` folder)
4. Click **Save**. Within 1–2 minutes, your portfolio will be live at:
   `https://<your-username>.github.io/<repository-name>/`

---

## 📜 License

Free for personal portfolios, student showcases, and learning projects. Feel free to customize and showcase!
