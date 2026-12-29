# Jason Wang - Personal Website (Next.js)

A modern, professional personal website built with Next.js, featuring dynamic content sections with scrambling text animations.

## Features

- **Modern Stack**: Next.js 16 with App Router, TypeScript, and Tailwind CSS
- **Humanist Oceanic Tech Theme**: Warm oceanic colors with human-centered design
- **Organic Animations**: Subtle breathing effects and gentle glows inspired by Anthropic
- **Geometric Structure**: Clean squares and corner accents inspired by Physical Intelligence
- **Clean Typography**: Space Grotesk display font with Inter body text
- **Dynamic Content**: Three rotating sections that randomly display content from markdown files
- **Scrambling Animation**: Text animations using the `use-scramble` library
- **Responsive Design**: Mobile-friendly layout with 50% column width on desktop

## Project Structure

```
nextjs-site/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles with Monokai Pro colors
├── components/
│   └── ContentSection.tsx  # Reusable section component with scrambling effect
├── lib/
│   └── content.ts          # Content loading utilities
└── content/
    ├── projects/           # Project markdown files
    ├── specialities/       # Speciality markdown files
    ├── pieces/             # Full pieces, one page each at /writing/<slug>
    └── stream/             # Small thoughts, shown on /stream
```

## Content Sections

The landing page features three dynamic sections that randomly display content:

1. **A Thing I've Worked On** - Projects (CalderaJS, Cohere, AbbyCare, etc.)
2. **A Thing I Love Doing** - Specialities (U-Haul driving, hosting tea, jazz, etc.)
3. **A Piece I've Written** - A random hand of three cards, each opening a full piece

Content is stored as markdown files in the `content/` directory with frontmatter:

```markdown
---
title: Your Title Here
---

Your content here.
```

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The development server runs on [http://localhost:3000](http://localhost:3000).

## Deployment

This site is designed to be deployed on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

## Adding New Content

To add new content to any section, simply create a new markdown file in the appropriate directory:

```bash
# Add a new project
touch content/projects/my-new-project.md

# Add a new speciality
touch content/specialities/my-new-speciality.md

# Add a new piece
touch content/pieces/my-new-piece.md

# Add a small thought to the stream
touch content/stream/my-new-thought.md
```

Each file should include frontmatter with a title and the content body.

## Writing

The mental model is water. **Pieces** are things you dive into; **the stream** is small thoughts that float past. There is deliberately no index of everything written. You get from one piece to the next by chance or by connection:

- **Deal** (homepage): a random hand of cards that favors pieces the visitor hasn't read.
- **Drift** (end of a piece): one piece that shares a theme, one that shares as little as possible, and one small thought.
- **`/writing`** sends you to a random piece.

`lib/serendipity.ts` holds those rules. What a visitor has read stays in their own browser.

A piece looks like this:

```markdown
---
title: "My Piece"
date: 2026-12-29
hook: "One line from the piece, shown on its card."
currents: [travel, presence]
draft: true
---
```

`currents` are the themes that connect pieces and thoughts. `draft: true` hides a piece on the live site but shows it locally and on Vercel previews. A thought in the stream disappears once a piece with the same filename is visible, so thoughts can grow into pieces.

## Design System

**Colors (Humanist Oceanic Tech)**:

- Background: `#f7f9fc` with subtle gradient (warm ocean sky)
- Foreground: `#0a1628` (deep water navy)
- Accent: `#0088ff` (warm ocean blue)
- Secondary: `#00d4ff` (bright aqua cyan)
- Tertiary: `#ff8c6b` (warm coral - humanist touch)
- Muted: `#5a7088` (warm gray-blue)

**Typography**:

- Display/Headings: Space Grotesk (geometric, futuristic)
- Body: Inter (modern sans-serif)
- Code/Mono: IBM Plex Mono
- Base size: 15px

## Future Enhancements

- Implement actual routing for section links (`/projects`). Each specific item within my randomized lists should link to something longer form, because the truth is I view a lot of these randomized things as important parts of myself.
- Add individual content pages
- Implement content filtering and search
- Add transitions between random content selections
