# Markdown Blog Editor 📝

A React markdown blog editor with live preview, post management, and localStorage persistence.

## Features
- Split-pane layout — markdown editor on left, live preview on right
- Live markdown rendering as you type (react-markdown)
- Save, edit, and delete blog posts
- Click any post to load it back into the editor
- Update existing posts without creating duplicates
- Word count displayed live below the editor
- Posts persist across page refreshes (localStorage)
- Empty state when no posts exist
- Responsive layout — stacks on mobile, side by side on desktop
- Dark theme UI

## Tech Stack
- React + Vite
- Tailwind CSS v3
- @tailwindcss/typography (for markdown styling)
- react-markdown (for rendering markdown as HTML)
- localStorage API

## How to run
1. Clone the repo
2. Run `npm install`
3. Run `npm run dev`

## Component Structure
```
App (posts, activePost, title, content state)
  ├── Navbar
  ├── PostList (sidebar — list of saved posts)
  │     └── PostCard (individual post — select + delete)
  ├── Editor (title input + markdown textarea + save button)
  └── Preview (react-markdown live renderer)
```

## Markdown Supported
```markdown
# Heading 1
## Heading 2
**bold text**
_italic text_
- list item
1. ordered list
`inline code`
> blockquote
```

## Key Concepts Used
- **react-markdown** — converts markdown string to formatted HTML
- **@tailwindcss/typography** — applies beautiful prose styles to rendered markdown
- **localStorage persistence** — posts saved as JSON, loaded on app start
- **Lazy useState initializer** — `useState(() => JSON.parse(localStorage.getItem("posts") || "[]"))`
- **Edit vs Create logic** — `savePost` checks `activePost` to decide update or create new
- **Live word count** — `content.trim().split(/\s+/).length`
- **Optional chaining** — `activePost?.id` protects against null activePost

## State Management
```js
const [posts, setPosts] = useState(...)      // all saved posts
const [activePost, setActivePost] = useState(null)  // currently editing
const [title, setTitle] = useState("")       // editor title field
const [content, setContent] = useState("")  // editor content field
```

## Reflection
**Project:** Markdown Blog Editor

**Date completed:** 17/05/2026

**What I built:** A markdown blog editor with live preview, post management, and localStorage persistence

**Main concepts learned:** react-markdown library, @tailwindcss/typography, live rendering, edit vs create logic, word count

**What was hardest:** The live preview section — rendering markdown simultaneously as you type

**What I'd do differently:** Add better design and styling

**Feature I added myself:** Live word count below the editor

**Time taken:** 4 days

## Live Demo
[GitHub Repo](https://github.com/Vishal-subudhi/markdown-blog)
