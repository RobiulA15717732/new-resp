// App.jsx
// Single-file React + Tailwind YouTube-like clone. Drop into a Vite React project (or Next.js client component) and run.
// Instructions:
// 1) Create a Vite React app: `npm create vite@latest my-youtube-clone -- --template react` then `cd my-youtube-clone`
// 2) Install Tailwind CSS (https://tailwindcss.com/docs/guides/vite) and optionally shadcn/ui if desired.
// 3) Replace src/App.jsx with this file. Add the provided sample thumbnail and video URLs or adjust as needed.
// 4) Run: `npm install && npm run dev`

import React, { useState, useMemo } from "react";

const SAMPLE_VIDEOS = [
  {
    id: "bbb",
    title: "Big Buck Bunny — Sample Video",
    duration: "10:34",
    views: "1.2M",
    author: "Blender Foundation",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumb: "https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217",
    description:
      "Big Buck Bunny is a short computer-animated comedy film by the Blender Institute.",
  },
  {
    id: "sample2",
    title: "Surfing the Web: A Mini Guide",
    duration: "4:02",
    views: "540K",
    author: "Ocean Labs",
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm",
    thumb:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60",
    description: "Relaxing waves and tips for mindful browsing.",
  },
  {
    id: "sample3",
    title: "Intro to Web Dev — 2025 Edition",
    duration: "12:18",
    views: "210K",
    author: "Dev Notes",
    src: "https://www.w3schools.com/html/movie.mp4",
    thumb:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=60",
    description: "A concise crash course on modern frontend development.",
  },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(SAMPLE_VIDEOS[0]);
  const [autoplay, setAutoplay] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [liked, setLiked] = useState(() => new Set());

  const videos = useMemo(() => {
    if (!query.trim()) return SAMPLE_VIDEOS;
    const q = query.toLowerCase();
    return SAMPLE_VIDEOS.filter(
      (v) => v.title.toLowerCase().includes(q) || v.author.toLowerCase().includes(q)
    );
  }, [query]);

  function selectVideo(v) {
    setCurrent(v);
    setAutoplay(true);
  }

  function toggleLike(id) {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16">
            <div className="flex items-center gap-3">
              <div className="text-2xl font-bold text-sky-600">PolanaTube</div>
              <button
                onClick={() => setShowSidebar((s) => !s)}
                className="p-2 rounded-md hover:bg-neutral-100"
                aria-label="toggle sidebar"
              >
                ☰
              </button>
            </div>

            <div className="flex-1 max-w-xl">
              <label className="relative block">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-3 pr-10 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-sky-300"
                  placeholder="Search videos, authors, topics..."
                />
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-1 top-1/2 -translate-y-1/2 px-3 py-1 rounded"
                >
                  ✕
                </button>
              </label>
            </div>

            <div className="flex items-center gap-3">
              <button className="px-3 py-2 rounded bg-sky-600 text-white">Upload</button>
              <div className="w-9 h-9 rounded-full bg-neutral-200 flex items-center justify-center">U</div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-6">
        {/* Sidebar */}
        {showSidebar && (
          <aside className="w-64 hidden md:block">
            <div className="rounded-lg bg-white shadow p-4">
              <h3 className="font-semibold mb-3">Up next</h3>
              <div className="flex flex-col gap-3">
                {SAMPLE_VIDEOS.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => selectVideo(v)}
                    className={`flex items-center gap-3 p-2 rounded hover:bg-neutral-50 text-left w-full ${
                      current.id === v.id ? "bg-neutral-100" : ""
                    }`}
                  >
                    <img src={v.thumb} alt="thumb" className="w-14 h-10 object-cover rounded" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">{v.title}</div>
                      <div className="text-xs text-neutral-500">{v.author} • {v.views} views</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-white shadow p-4">
              <h4 className="font-semibold mb-2">Categories</h4>
              <ul className="flex flex-col gap-2 text-sm text-neutral-600">
                <li className="hover:text-neutral-800 cursor-pointer">Tech</li>
                <li className="hover:text-neutral-800 cursor-pointer">Gaming</li>
                <li className="hover:text-neutral-800 cursor-pointer">Music</li>
                <li className="hover:text-neutral-800 cursor-pointer">Education</li>
              </ul>
            </div>
          </aside>
        )}

        {/* Player / Content */}
        <section className="flex-1">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="relative bg-black aspect-video">
              <video
                key={current.id}
                src={current.src}
                controls
                autoPlay={autoplay}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">{current.title}</h2>
                  <div className="text-sm text-neutral-500">{current.author} • {current.views} views</div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleLike(current.id)}
                    className={`px-3 py-2 rounded-md border ${liked.has(current.id) ? "bg-sky-600 text-white border-sky-600" : "bg-white"}`}
                  >
                    {liked.has(current.id) ? "Liked" : "Like"}
                  </button>

                  <button className="px-3 py-2 rounded-md border">Share</button>
                </div>
              </div>

              <div className="mt-4 text-sm text-neutral-700">
                {current.description}
              </div>

              <div className="mt-4 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <div className="text-sm font-medium">Comments</div>
                  <div className="text-xs text-neutral-500">Showing latest</div>
                </div>

                <CommentBox />

                <div className="space-y-2">
                  <Comment name="Maya" text="Great breakdown — helped me a lot!" />
                  <Comment name="Dev" text="What editor did you use?" />
                </div>
              </div>
            </div>
          </div>

          {/* Related grid for mobile */}
          <div className="mt-6 grid grid-cols-2 md:hidden gap-3">
            {videos.map((v) => (
              <Thumb key={v.id} v={v} select={selectVideo} current={current} />
            ))}
          </div>
        </section>

        {/* Right column */}
        <aside className="w-80 hidden xl:block">
          <div className="rounded-lg bg-white shadow p-4">
            <h4 className="font-semibold mb-3">Up next</h4>
            <div className="flex flex-col gap-3">
              {videos.map((v) => (
                <div key={v.id} className="flex items-center gap-3">
                  <img src={v.thumb} alt="thumb" className="w-20 h-12 object-cover rounded" />
                  <div>
                    <div className="text-sm font-medium">{v.title}</div>
                    <div className="text-xs text-neutral-500">{v.author}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-white shadow p-4">
            <h4 className="font-semibold mb-3">About Creator</h4>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-neutral-200 flex items-center justify-center">B</div>
              <div>
                <div className="font-medium">Blender Foundation</div>
                <div className="text-xs text-neutral-500">Official channel • 1M subs</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-neutral-600">Short channel bio. Creates sample and educational videos about open media.</p>
          </div>
        </aside>
      </main>

      <footer className="text-center py-6 text-sm text-neutral-500">
        Built with ❤️ — Demo YouTube clone • Not for production
      </footer>
    </div>
  );
}

function Thumb({ v, select, current }) {
  return (
    <button
      onClick={() => select(v)}
      className={`flex flex-col items-start gap-2 text-left ${current.id === v.id ? "ring-2 ring-sky-200" : ""}`}
    >
      <img src={v.thumb} alt="thumb" className="w-full h-28 object-cover rounded" />
      <div className="text-sm font-medium">{v.title}</div>
      <div className="text-xs text-neutral-500">{v.author}</div>
    </button>
  );
}

function CommentBox() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);

  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setItems((s) => [{ id: Date.now(), name: "You", text: text.trim() }, ...s]);
    setText("");
  }

  return (
    <div>
      <form onSubmit={submit} className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a public comment..."
          className="flex-1 border px-3 py-2 rounded-md"
        />
        <button className="px-3 py-2 bg-sky-600 text-white rounded-md">Comment</button>
      </form>
      <div className="mt-3 space-y-2">
        {items.map((c) => (
          <Comment key={c.id} name={c.name} text={c.text} />
        ))}
      </div>
    </div>
  );
}

function Comment({ name, text }) {
  return (
    <div className="flex gap-3 items-start">
      <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center text-xs">{name[0]}</div>
      <div>
        <div className="text-sm font-medium">{name}</div>
        <div className="text-sm text-neutral-700">{text}</div>
      </div>
    </div>
  );
}
