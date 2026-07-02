# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

PILLAAI is a static website project for a cultural and urban regeneration initiative based in Oria, Italy. The site promotes creative energy and community projects, including events like "Tutta un'Altra Musica" and "Botteghe Aperte – Oria Pop Up Shops".

## Technology Stack

- **Frontend**: Static HTML/CSS/JavaScript website
- **CSS Framework**: Bootstrap 5 with custom SCSS styling
- **JavaScript Libraries**:
  - jQuery 3.7.1
  - Owl Carousel for image galleries and event carousels
  - Jarallax for parallax video backgrounds
  - ScrollCue for scroll animations
  - FSLightbox for image lightbox functionality
- **Backend**: PHP with PHPMailer for contact forms
- **Styling**: SASS/SCSS compiled to CSS
- **Languages**: Bilingual site (Italian primary, English secondary)

## File Structure

```
pillaai/
├── index.html          # Main Italian homepage
├── index-en.html       # English version
├── css/                # Compiled CSS and vendor styles
├── js/                 # JavaScript libraries and custom scripts
├── sass/               # SCSS source files
├── img/                # Images and media assets
├── phpmailer/          # PHP email handling
└── video/              # Video assets
```

## Development Commands

This is a static website project with no build system. Development involves:

- **SCSS Compilation**: Compile `sass/style.scss` to `css/style.css` manually or with a SASS watcher
- **File Serving**: Use a local web server (PHP built-in server, Live Server, etc.) to serve the files
- **PHP Testing**: For contact forms, ensure PHP environment is available

### Local Development

```bash
# Serve with PHP built-in server (for contact form functionality)
php -S localhost:8000 -t pillaai/

# Or use any static file server for frontend-only development
# Python: python -m http.server 8000
# Node: npx serve pillaai/
```

## Key Architecture Notes

### Content Structure
- **Multilingual**: Content duplicated between `index.html` (Italian) and `index-en.html` (English)
- **Single Page Application**: All content sections loaded on one page with smooth scrolling navigation
- **Event Management**: Past events displayed in carousel format, upcoming events in dedicated sections

### Styling Architecture
- **SCSS Structure**: Main styles in `sass/style.scss` with variables in `_variables.scss` and mixins in `_mixin.scss`
- **Bootstrap Integration**: Custom styles built on top of Bootstrap 5 framework
- **Responsive Design**: Mobile-first approach with custom responsive breakpoints

### Contact System
- **PHP Backend**: Contact forms processed through `phpmailer/contact.php`
- **Email Templates**: Separate templates for different form types (contact, reservations)
- **Validation**: Client-side validation with `phpmailer/validate.js`

### Media Management
- **Image Optimization**: Images stored in `img/` with specific subfolders for events, gallery, etc.
- **Video Integration**: Vimeo video backgrounds using Jarallax parallax library
- **Gallery System**: Owl Carousel for image slideshows with FSLightbox integration

## Important Configuration Files

- `sass/_variables.scss`: Color schemes, typography, and layout variables
- `phpmailer/contact.php`: Email configuration (update sender/recipient emails)
- `css/custom.css`: Project-specific style overrides