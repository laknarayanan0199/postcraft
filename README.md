# Postcraft - Next.js Blog Platform

A modern, responsive blog platform built with **Next.js 14** and powered by the **DummyJSON API**. Features dark mode, search, pagination, tag filtering, comments, and more.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## ✨ Features

- 🌐 **API Powered** - Fetches blog posts dynamically from DummyJSON API
- 🔍 **Search** - Real-time search with debouncing
- 📄 **Pagination** - Navigate through posts with page numbers
- 🏷️ **Tag Filtering** - Filter posts by tags with expandable tag lists
- 🌙 **Dark Mode** - Toggle between light/dark themes with system preference detection
- 💬 **Comments** - View comments on each blog post
- ⏱️ **Reading Time** - Estimated reading time for each post
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ⚡ **Static Generation (SSG)** - Pre-rendered pages for blazing-fast performance
- 🔝 **Scroll to Top** - Floating button for easy navigation
- 🎨 **SEO Optimized** - Dynamic metadata for each page

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/nextjs-blog-platform.git
   cd nextjs-blog-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles with dark mode support
│   ├── layout.js            # Root layout with navigation & footer
│   ├── page.js              # Home page
│   ├── blog/
│   │   ├── page.js          # Blog listing with search & pagination
│   │   ├── loading.js       # Loading skeleton
│   │   └── [slug]/
│   │       ├── page.js      # Individual blog post with comments
│   │       ├── loading.js   # Loading skeleton
│   │       ├── error.js     # Error boundary
│   │       └── not-found.js # 404 page
│   └── tags/
│       └── [tag]/
│           ├── page.js      # Posts filtered by tag
│           ├── loading.js   # Loading skeleton
│           ├── error.js     # Error boundary
│           └── not-found.js # 404 page
├── components/
│   ├── BlogCard.js          # Post card component
│   ├── BlogList.js          # Blog list wrapper
│   ├── Comments.js          # Comments section
│   ├── ErrorState.js        # Reusable error component
│   ├── NotFoundState.js     # Reusable 404 component
│   ├── Pagination.js        # Pagination navigation
│   ├── ReadingTime.js       # Reading time display
│   ├── ScrollToTop.js       # Scroll to top button
│   ├── SearchBar.js         # Search with debouncing
│   ├── Skeletons.js         # Loading skeleton components
│   ├── TagFilter.js         # Tag filter with expand/collapse
│   ├── TagList.js           # Tag display component
│   ├── ThemeProvider.js     # Dark mode context provider
│   └── ThemeToggle.js       # Dark mode toggle button
└── lib/
    └── posts.js             # API utilities for fetching posts
```

## 🔌 API Endpoints Used

This project uses the [DummyJSON API](https://dummyjson.com/):

| Endpoint | Description |
|----------|-------------|
| `GET /posts?limit=10&skip=0` | Paginated posts |
| `GET /posts/{id}` | Single post by ID |
| `GET /posts/search?q={query}` | Search posts |
| `GET /posts/tag/{tag}` | Posts by tag |
| `GET /posts/{id}/comments` | Comments for a post |

## 🎨 Customization

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
theme: {
  extend: {
    colors: {
      primary: '#2563eb',
      secondary: '#1f2937',
    },
  },
},
```

### Modifying Posts Per Page

Edit `src/lib/posts.js`:

```js
const POSTS_PER_PAGE = 10; // Change this value
```

## 🛠️ Built With

- [Next.js 14](https://nextjs.org/) - React framework with App Router
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [next-themes](https://github.com/pacocoursey/next-themes) - Dark mode support
- [DummyJSON](https://dummyjson.com/) - Fake REST API for testing

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## 🌟 Key Features Explained

### Dark Mode
- Toggles between light/dark themes
- Persists preference in localStorage
- Respects system preference by default
- Uses pure black background in dark mode

### Search
- Real-time search as you type
- 400ms debounce to reduce API calls
- URL-based queries for shareable search results
- Loading indicator while searching

### Pagination
- 10 posts per page
- Smart page number display with ellipsis
- First/last page shortcuts
- URL-based for bookmarkable pages

### Comments
- Fetched from DummyJSON API
- Shows first 3 comments with "Show all" option
- User avatars with initials
- Like counts per comment

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/nextjs-blog-platform/issues).

## 👤 Author

**Your Name**
- GitHub: [@laknarayanan0199](https://github.com/laknarayanan0199)

---

⭐ Star this repo if you find it helpful!
