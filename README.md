# Ship Model Memorial Website 🚢

A minimal, serverless memorial website built with Eleventy.

## Features
- **Static & Fast**: Built with Eleventy (11ty).
- **Internationalization**: Full support for English (`/en/`) and Ukrainian (`/uk/`).
- **Responsive Gallery**: Custom lightbox and responsive grid.
- **Content Management**: Markdown-based content for easy editing.
- **Contact Form**: Integration with EmailJS.

## Project Structure
```
/src
  /_includes   # Templates (Nunjucks)
  /assets      # CSS, JS, Images
/content       # Markdown content (pages, models)
  /en          # English content
  /uk          # Ukrainian content
```

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm start
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Adding Content

### Adding a New Model
Create a new Markdown file in `content/en/models/` and `content/uk/models/`.

**Example Frontmatter:**
```yaml
---
layout: model.njk
title: "Model Name"
year: 2024
scale: "1:50"
locale: en  # or uk
tags: model
images:
  - "https://example.com/image1.jpg"
real_ship_images:
  - "https://example.com/real-ship.jpg"
---
```

### Changing Text
Edit `src/_data/i18n.js` for global strings (navigation, buttons) or individual Markdown files for page content.

## Deployment
This project is ready to be deployed to Netlify or Cloudflare Pages.
- **Build Command**: `npx @11ty/eleventy`
- **Publish Directory**: `_site`
