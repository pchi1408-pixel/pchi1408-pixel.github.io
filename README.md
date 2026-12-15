# Phạm Thị Mai Chi — HR Portfolio

A one-person static website: HR Executive working in C&B and HR Operations, turning manual HR work into rule-based, tested and automated processes.

- Plain HTML, CSS and JavaScript. No framework, no build step, no runtime CDN.
- Bilingual (EN / VI) with a language switch, light / dark mode.
- Hosted on GitHub Pages from the `main` branch, root folder.

## Run it locally

From this folder:

```
python -m http.server 8000
```

Then open <http://localhost:8000>. (Opening `index.html` directly in a browser also works.)

## Structure

```
index.html            Home
about.html            Experience, education, skills
work/*.html           Five case studies
assets/style.css      Shared styles
assets/main.js        Language + theme switch
assets/img/           Synthetic-data screenshots and SVG diagrams
assets/cv/            CV files (EN / VI)
demos/data/           Synthetic CSVs behind the example tables
demos/check_sensitive.js  Scan for phone numbers, IDs, emails, money amounts
```

## Data

All figures, tables and screenshots use **synthetic data** (codes such as `NS-001`, names such as "Nguyễn Văn A"). No company data, salaries, personal IDs or contact details are included.

Before publishing, run the scan (needs Node.js):

```
node demos/check_sensitive.js
```
