# Aethelgard Archive

A high-end, sci-fi themed Astro blog template for "thought publishing nodes" and "research archives". Features a cyber-minimal aesthetic, long-form reading optimization, and dark-mode first design.

## 🎯 Design Philosophy

**Cyber-minimal / Sci-fi editorial** — This is not a traditional "personal blog." It's a research node, a repository for carefully considered ideas. The design reflects this:

- **Long-form reading first**: Typography and spacing optimized for sustained reading
- **Cyber-minimal aesthetic**: Deep dark backgrounds, cyan/purple accents, subtle grid patterns
- **Restrained animation**: Smooth transitions and micro-interactions that don't distract
- **Signal over noise**: No engagement metrics, no social sharing, no comments
- **Permanent URLs**: All content is designed for long-term reference and citation

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

```bash
# Clone or download this template
cd aethelgard-archive

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The site will be available at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── pages/
│   ├── index.astro           # Home page
│   ├── notes.astro           # Notes list with tag filtering
│   ├── notes/[slug].astro    # Individual article pages
│   ├── about.astro           # About page
│   ├── 404.astro             # 404 page
│   └── rss.xml.ts            # RSS feed
├── layouts/
│   ├── BaseLayout.astro      # Main layout with navigation
│   └── ArticleLayout.astro   # Article-specific layout with TOC
├── components/
│   └── TableOfContents.astro # Article table of contents
├── content/
│   └── notes/                # Markdown articles
│       ├── emergence-and-complexity.md
│       └── the-nature-of-attention.md
└── styles/
    └── global.css            # Global styles and animations

public/
└── images/                   # Static images

astro.config.mjs              # Astro configuration
tailwind.config.mjs           # Tailwind CSS configuration
```

## ✍️ Writing Articles

### Creating a New Article

1. Create a new `.md` file in `src/content/notes/`:

```bash
touch src/content/notes/my-article-slug.md
```

2. Add frontmatter at the top:

```markdown
---
title: "Your Article Title"
description: "A brief description that appears in lists and meta tags"
date: 2026-01-13
tags: ["tag1", "tag2", "tag3"]
draft: false
---

## Your article content

Write your article in Markdown. The design supports:
- Headers (h2-h6)
- Lists and nested lists
- Code blocks with syntax highlighting
- Blockquotes
- Tables
- Images

```

### Frontmatter Fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `title` | string | ✓ | Article title |
| `description` | string | ✓ | Brief summary for lists and meta tags |
| `date` | date | ✓ | Publication date (YYYY-MM-DD) |
| `tags` | array | ✗ | Array of tag strings |
| `draft` | boolean | ✗ | Set to `true` to hide from public (default: false) |

### Markdown Features

The template supports full Markdown syntax with enhanced styling:

```markdown
# Heading 1 (don't use in articles)
## Heading 2
### Heading 3

**Bold text** and *italic text*

- Bullet list
- Another item
  - Nested item

1. Numbered list
2. Another item

> Blockquote with emphasis

\`\`\`javascript
// Code block with syntax highlighting
const example = "code";
\`\`\`

| Column 1 | Column 2 |
|----------|----------|
| Cell 1   | Cell 2   |

![Alt text](image-url)
```

## 🎨 Customization

### Colors

Edit `tailwind.config.mjs` to customize the cyber-minimal color palette:

```javascript
colors: {
  'cyber-dark': '#0a0e27',
  'cyber-darker': '#050812',
  'cyber-blue': '#00d9ff',
  'cyber-purple': '#b366ff',
  'cyber-cyan': '#00f0ff',
  'cyber-accent': '#ff006e',
}
```

### Typography

Fonts are loaded via Google Fonts in `src/layouts/BaseLayout.astro`:

- **Display font**: Space Grotesk (headings)
- **Body font**: Inter (body text)

To change fonts, update the Google Fonts import URL and the `fontFamily` configuration in `tailwind.config.mjs`.

### Site Metadata

Edit `astro.config.mjs` to update:

```javascript
site: 'https://your-domain.com',
```

Update the site title and description in `src/layouts/BaseLayout.astro`:

```astro
<title>{title}</title>
<meta name="description" content={description} />
```

## 🔍 SEO

The template includes:

- ✓ Semantic HTML structure
- ✓ Open Graph meta tags
- ✓ Twitter Card support
- ✓ Canonical URLs
- ✓ RSS feed (`/rss.xml`)
- ✓ Sitemap generation
- ✓ Reading time estimates
- ✓ Structured article metadata

All articles automatically include:
- Publication date
- Description/excerpt
- Tags
- Reading time estimate

## 🚀 Deployment

### Vercel (Recommended)

1. Push your repository to GitHub
2. Connect to Vercel: https://vercel.com/new
3. Select your repository
4. Vercel will auto-detect Astro and configure the build
5. Deploy!

**Build Command**: `pnpm build`
**Output Directory**: `dist`

### Other Platforms

The template builds to static HTML, so it works with any static host:

- **Netlify**: Connect your GitHub repo, set build command to `pnpm build`
- **GitHub Pages**: Use GitHub Actions to build and deploy
- **Self-hosted**: Run `pnpm build` and upload the `dist/` folder

## 📊 Features

### ✓ Implemented

- [x] Astro SSG (Static Site Generation)
- [x] Content Collections for article management
- [x] Markdown support with frontmatter
- [x] Tag-based filtering on notes page
- [x] Table of contents for articles
- [x] Reading time estimates
- [x] RSS feed generation
- [x] Sitemap generation
- [x] Dark mode (default)
- [x] Responsive design
- [x] Cyber-minimal aesthetic
- [x] Smooth animations and transitions
- [x] SEO optimization
- [x] Code syntax highlighting
- [x] Mobile-friendly navigation

### 🎯 Design Highlights

- **Cyber-minimal aesthetic**: Deep dark backgrounds with cyan/purple accents
- **Grid background**: Subtle animated grid pattern
- **Glass morphism**: Semi-transparent cards with blur effects
- **Smooth animations**: Fade-in and slide-in effects on page load
- **Reading progress bar**: Visual indicator of scroll position
- **Responsive typography**: Scales beautifully from mobile to desktop
- **Optimized for long-form reading**: Generous line-height, comfortable measure, clear hierarchy

## 🔧 Development

### Available Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Type check
pnpm check

# Format code
pnpm format
```

### Adding Components

Create reusable components in `src/components/`:

```astro
---
// src/components/MyComponent.astro
interface Props {
  title: string;
}

const { title } = Astro.props;
---

<div class="my-component">
  <h3>{title}</h3>
  <slot />
</div>

<style>
  .my-component {
    /* styles */
  }
</style>
```

Then import and use in pages:

```astro
---
import MyComponent from '../components/MyComponent.astro';
---

<MyComponent title="Hello">
  Content goes here
</MyComponent>
```

## 📝 Example Articles

Two example articles are included:

1. **Emergence and Complexity** — On systems thinking and how order emerges from chaos
2. **The Nature of Attention** — On attention as a scarce resource in the digital age

These demonstrate the full capabilities of the template and can be used as reference for writing your own articles.

## 🎓 Learning Resources

- [Astro Documentation](https://docs.astro.build)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Markdown Guide](https://www.markdownguide.org)
- [Content Collections](https://docs.astro.build/en/guides/content-collections/)

## 📄 License

MIT License - feel free to use this template for personal or commercial projects.

## 🤝 Contributing

This is a template, but if you have suggestions for improvements, feel free to:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 💡 Tips for Best Results

### Writing

- **Aim for depth**: This template is designed for long-form, thoughtful content
- **Use clear hierarchy**: Structure your articles with descriptive headings
- **Link thoughtfully**: Link to other articles and external resources that add context
- **Optimize for scanning**: Use subheadings, lists, and blockquotes to break up text

### Design

- **Keep it minimal**: The cyber-minimal aesthetic works best with restrained use of color and decoration
- **Respect whitespace**: Don't cram too much into the page
- **Use images sparingly**: When you do use images, make them count
- **Test on mobile**: Always preview your site on mobile devices

### Performance

- **Optimize images**: Use tools like ImageOptim or TinyPNG to reduce file sizes
- **Minimize external scripts**: Keep JavaScript to a minimum
- **Use system fonts**: Prefer system fonts over web fonts when possible
- **Monitor build times**: Keep an eye on build performance as your site grows

## 🐛 Troubleshooting

### Articles not appearing

1. Check that the file is in `src/content/notes/`
2. Verify the frontmatter is valid YAML
3. Make sure `draft: false` (or omitted)
4. Run `pnpm dev` to rebuild

### Styling not applying

1. Clear the `.astro` cache: `rm -rf .astro`
2. Restart the dev server
3. Check that Tailwind classes are spelled correctly

### Build errors

1. Run `pnpm check` to check for TypeScript errors
2. Check the terminal output for specific error messages
3. Ensure all dependencies are installed: `pnpm install`

## 📞 Support

For issues or questions:

1. Check the [Astro documentation](https://docs.astro.build)
2. Review the example articles for reference
3. Check your terminal output for error messages

---

**Built with Astro, Tailwind CSS, and a passion for thoughtful design.**

*A research node for future-forward thinking.*
